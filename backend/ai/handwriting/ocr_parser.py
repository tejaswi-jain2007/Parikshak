import base64
import io
import logging
import os
import threading
from typing import Dict, Any, List, Optional, Tuple
import cv2
import httpx
import numpy as np

logger = logging.getLogger(__name__)

# Lazy singleton for local ONNX OCR engine
_rapid_ocr_instance = None
_rapid_ocr_lock = threading.Lock()


def _get_rapid_ocr():
    """Returns a cached RapidOCR (ONNX) instance, loading it once on first use."""
    global _rapid_ocr_instance
    if _rapid_ocr_instance is not None:
        return _rapid_ocr_instance
    with _rapid_ocr_lock:
        if _rapid_ocr_instance is None:
            try:
                from rapidocr_onnxruntime import RapidOCR
                _rapid_ocr_instance = RapidOCR()
                logger.info("RapidOCR ONNX engine initialized successfully.")
            except Exception as e:
                logger.warning("RapidOCR not available: %s", e)
                return None
    return _rapid_ocr_instance


class DocumentTextExtractor:
    """
    Real Handwriting & Document OCR Pipeline for Answer Sheets:
    1. Digital PDFs: fast text extraction via pypdf.
    2. Scanned / Handwritten PDFs: renders text-empty pages via pypdfium2 and runs OCR.
    3. Handwritten Photos / Scans (JPG/PNG/WEBP):
       - Optional Vision LLM OCR if GEMINI_API_KEY / OPENAI_API_KEY is configured.
       - Built-in local RapidOCR (ONNX) with OpenCV contrast/upscale preprocessing (zero API key needed).
    """

    OCR_PROMPT = (
        "Transcribe ALL handwritten and printed text, mathematical equations, numbers, "
        "and units visible in this student answer sheet image verbatim. "
        "Preserve question numbers (e.g., Q1, Q2, (a), (b)) and line breaks. "
        "Do NOT solve, correct, or grade the answer — only transcribe exactly what is written."
    )

    @classmethod
    def _preprocess_for_ocr(cls, img: np.ndarray) -> np.ndarray:
        """Enhances faint ink / low-contrast handwriting images for sharper OCR accuracy."""
        h, w = img.shape[:2]
        # Upscale small images for better stroke clarity
        if max(h, w) < 1200:
            scale = 1200.0 / max(h, w)
            img = cv2.resize(img, None, fx=scale, fy=scale, interpolation=cv2.INTER_CUBIC)
        # Downscale very large photos to keep OCR fast & avoid OOM
        elif max(h, w) > 2200:
            scale = 2200.0 / max(h, w)
            img = cv2.resize(img, None, fx=scale, fy=scale, interpolation=cv2.INTER_AREA)

        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
        clahe = cv2.createCLAHE(clipLimit=2.2, tileGridSize=(8, 8))
        enhanced = clahe.apply(gray)
        return cv2.cvtColor(enhanced, cv2.COLOR_GRAY2BGR)

    @classmethod
    def _run_rapid_ocr(cls, img: np.ndarray) -> Tuple[str, float, List[Dict[str, Any]]]:
        """Runs local RapidOCR on an OpenCV BGR image and returns (text, avg_confidence, boxes)."""
        ocr = _get_rapid_ocr()
        if ocr is None:
            return "", 0.0, []

        try:
            result, _ = ocr(img)
        except Exception as e:
            logger.warning("RapidOCR inference failed: %s", e)
            return "", 0.0, []

        if not result:
            return "", 0.0, []

        # Each item is [box_points, text, confidence]
        lines = []
        confidences = []
        boxes = []
        for item in result:
            if not item or len(item) < 3:
                continue
            pts, text, conf = item[0], str(item[1]).strip(), float(item[2])
            if not text:
                continue
            try:
                xs = [p[0] for p in pts]
                ys = [p[1] for p in pts]
                x, y = int(min(xs)), int(min(ys))
                w, h = int(max(xs) - x), int(max(ys) - y)
            except Exception:
                x, y, w, h = 0, len(lines) * 20, 100, 18
            lines.append((y, x, text, conf))
            confidences.append(conf)
            boxes.append({
                "x": x,
                "y": y,
                "width": w,
                "height": h,
                "text": text,
                "confidence": round(conf, 3),
            })

        # Sort top-to-bottom (grouping close y coordinates on the same line), then left-to-right
        lines.sort(key=lambda t: (round(t[0] / 16), t[1]))
        full_text = "\n".join(t[2] for t in lines)
        avg_conf = round(sum(confidences) / len(confidences), 3) if confidences else 0.0
        return full_text, avg_conf, boxes

    @classmethod
    def _try_vision_llm_ocr(cls, image_bytes: bytes, mime_type: str = "image/jpeg") -> Tuple[str, str]:
        """
        Optional Vision LLM transcription when GEMINI_API_KEY or OPENAI_API_KEY is configured.
        Returns (transcribed_text, engine_name) or ("", "").
        """
        b64 = base64.b64encode(image_bytes).decode("ascii")

        # 1. Google Gemini Vision (best for cursive handwriting + math + Hindi/English)
        gemini_key = os.environ.get("GEMINI_API_KEY") or os.environ.get("GOOGLE_API_KEY")
        if gemini_key and len(gemini_key.strip()) > 10:
            model = os.environ.get("PARIKSHAK_VISION_MODEL", "gemini-2.5-flash")
            url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={gemini_key.strip()}"
            payload = {
                "contents": [{
                    "parts": [
                        {"text": cls.OCR_PROMPT},
                        {"inline_data": {"mime_type": mime_type, "data": b64}},
                    ]
                }],
                "generationConfig": {"temperature": 0.0, "maxOutputTokens": 4096},
            }
            try:
                resp = httpx.post(url, json=payload, timeout=45.0)
                if resp.status_code == 200:
                    data = resp.json()
                    parts = data.get("candidates", [{}])[0].get("content", {}).get("parts", [])
                    text = "\n".join(p.get("text", "") for p in parts if p.get("text")).strip()
                    if text:
                        return text, f"vision_{model}"
            except Exception as e:
                logger.warning("Gemini Vision OCR error: %s", e)

        # 2. OpenAI / OpenAI-compatible Vision endpoint
        openai_key = os.environ.get("OPENAI_API_KEY") or os.environ.get("PARIKSHAK_VISION_API_KEY")
        if openai_key and len(openai_key.strip()) > 10:
            endpoint = os.environ.get("PARIKSHAK_VISION_ENDPOINT", "https://api.openai.com/v1/chat/completions")
            model = os.environ.get("PARIKSHAK_VISION_MODEL", "gpt-4o-mini")
            headers = {"Authorization": f"Bearer {openai_key.strip()}", "Content-Type": "application/json"}
            payload = {
                "model": model,
                "temperature": 0.0,
                "max_tokens": 4096,
                "messages": [{
                    "role": "user",
                    "content": [
                        {"type": "text", "text": cls.OCR_PROMPT},
                        {"type": "image_url", "image_url": {"url": f"data:{mime_type};base64,{b64}"}},
                    ],
                }],
            }
            try:
                resp = httpx.post(endpoint, headers=headers, json=payload, timeout=45.0)
                if resp.status_code == 200:
                    text = resp.json()["choices"][0]["message"]["content"].strip()
                    if text:
                        return text, f"vision_{model}"
            except Exception as e:
                logger.warning("OpenAI-compatible Vision OCR error: %s", e)

        return "", ""

    @staticmethod
    def _detect_mime(image_bytes: bytes) -> str:
        if image_bytes[:8] == b"\x89PNG\r\n\x1a\n":
            return "image/png"
        if image_bytes[:4] == b"RIFF" and image_bytes[8:12] == b"WEBP":
            return "image/webp"
        return "image/jpeg"

    @classmethod
    def extract_from_pdf(cls, file_bytes: bytes, max_ocr_pages: int = 15) -> Dict[str, Any]:
        """
        Extracts text from every page of a PDF.
        - Uses fast pypdf text layer first.
        - Automatically renders scanned/handwritten pages (empty text layer) with pypdfium2
          and runs real OCR on them!
        """
        try:
            from pypdf import PdfReader
            reader = PdfReader(io.BytesIO(file_bytes))
            total_pages = len(reader.pages)
            pages_text: List[Dict[str, Any]] = []
            scanned_page_indices: List[int] = []

            for i, page in enumerate(reader.pages):
                txt = (page.extract_text() or "").strip()
                pages_text.append({
                    "page_number": i + 1,
                    "text": txt,
                    "source": "pdf_text" if len(txt) >= 20 else "pending_ocr",
                })
                if len(txt) < 20 and len(scanned_page_indices) < max_ocr_pages:
                    scanned_page_indices.append(i)

            ocr_used = False
            ocr_engine = "pypdf_text"
            ocr_confs: List[float] = []

            # Render & OCR any scanned / handwritten pages
            if scanned_page_indices:
                try:
                    import pypdfium2 as pdfium
                    pdf_doc = pdfium.PdfDocument(file_bytes)
                    for idx in scanned_page_indices:
                        if idx >= len(pdf_doc):
                            continue
                        pil_img = pdf_doc[idx].render(scale=2.0).to_pil().convert("RGB")
                        buf = io.BytesIO()
                        pil_img.save(buf, format="PNG")
                        img_res = cls.extract_from_image(buf.getvalue())
                        ocr_txt = (img_res.get("extracted_text") or "").strip()
                        if ocr_txt:
                            ocr_used = True
                            ocr_engine = img_res.get("ocr_engine", "rapidocr_onnx")
                            if img_res.get("avg_ocr_confidence"):
                                ocr_confs.append(float(img_res["avg_ocr_confidence"]))
                            pages_text[idx]["text"] = ocr_txt
                            pages_text[idx]["source"] = ocr_engine
                        else:
                            pages_text[idx]["source"] = "empty"
                except Exception as e:
                    logger.warning("Scanned PDF OCR rendering failed: %s", e)

            full_text = "\n\n".join(
                f"--- Page {p['page_number']} ---\n{p['text']}" if total_pages > 1 else p["text"]
                for p in pages_text
                if p["text"]
            ).strip()

            avg_conf = round(sum(ocr_confs) / len(ocr_confs), 3) if ocr_confs else (0.98 if full_text else 0.0)

            return {
                "page_count": total_pages,
                "pages_count": total_pages,  # kept for backward compatibility
                "pages": pages_text,
                "full_text": full_text,
                "ocr_used": ocr_used,
                "ocr_engine": ocr_engine if ocr_used else ("pypdf_text" if full_text else "none"),
                "avg_ocr_confidence": avg_conf,
                "file_type": "PDF",
            }
        except Exception as e:
            logger.warning("PDF extraction error: %s", e)
            return {
                "page_count": 1,
                "pages_count": 1,
                "pages": [{"page_number": 1, "text": "", "source": "error"}],
                "full_text": "",
                "ocr_used": False,
                "ocr_engine": "none",
                "avg_ocr_confidence": 0.0,
                "file_type": "PDF_FALLBACK",
                "error": str(e),
            }

    @classmethod
    def extract_from_image(cls, image_bytes: bytes) -> Dict[str, Any]:
        """
        Preprocesses a real handwritten/scanned image and extracts text using:
        1. Vision LLM OCR (if GEMINI_API_KEY / OPENAI_API_KEY is configured).
        2. Local RapidOCR (ONNX) with OpenCV CLAHE contrast enhancement.
        """
        try:
            nparr = np.frombuffer(image_bytes, np.uint8)
            img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
            if img is None:
                raise ValueError("Could not decode image bytes")

            height, width = img.shape[:2]
            gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

            # Blur variance check
            variance = float(cv2.Laplacian(gray, cv2.CV_64F).var())
            is_blurry = variance < 100.0

            # 1. Try optional Vision LLM OCR first (highest accuracy on cursive/math)
            mime_type = cls._detect_mime(image_bytes)
            vision_text, vision_engine = cls._try_vision_llm_ocr(image_bytes, mime_type=mime_type)
            if vision_text:
                lines = [ln for ln in vision_text.splitlines() if ln.strip()]
                return {
                    "image_width": width,
                    "image_height": height,
                    "is_blurry": is_blurry,
                    "blur_variance": round(variance, 2),
                    "line_count": max(len(lines), 1),
                    "bounding_boxes": [],
                    "extracted_text": vision_text,
                    "ocr_engine": vision_engine,
                    "avg_ocr_confidence": 0.94,
                    "file_type": "IMAGE",
                }

            # 2. Local RapidOCR (ONNX) — try enhanced first, compare with raw if sparse
            enhanced = cls._preprocess_for_ocr(img)
            text_enh, conf_enh, boxes_enh = cls._run_rapid_ocr(enhanced)

            if len(text_enh.strip()) < 20:
                text_raw, conf_raw, boxes_raw = cls._run_rapid_ocr(img)
                if len(text_raw.strip()) > len(text_enh.strip()):
                    best_text, best_conf, best_boxes = text_raw, conf_raw, boxes_raw
                else:
                    best_text, best_conf, best_boxes = text_enh, conf_enh, boxes_enh
            else:
                best_text, best_conf, best_boxes = text_enh, conf_enh, boxes_enh

            return {
                "image_width": width,
                "image_height": height,
                "is_blurry": is_blurry,
                "blur_variance": round(variance, 2),
                "line_count": max(len(best_boxes), 1),
                "bounding_boxes": best_boxes[:50],
                "extracted_text": best_text,
                "ocr_engine": "rapidocr_onnx" if best_text else "none",
                "avg_ocr_confidence": best_conf,
                "file_type": "IMAGE",
            }
        except Exception as e:
            logger.warning("Image OCR error: %s", e)
            return {
                "image_width": 800,
                "image_height": 1100,
                "is_blurry": False,
                "blur_variance": 0.0,
                "line_count": 0,
                "bounding_boxes": [],
                "extracted_text": "",
                "ocr_engine": "none",
                "avg_ocr_confidence": 0.0,
                "file_type": "IMAGE_FALLBACK",
                "error": str(e),
            }
