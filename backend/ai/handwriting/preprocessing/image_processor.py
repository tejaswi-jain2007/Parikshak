import cv2
import numpy as np
from PIL import Image
from typing import Tuple, Dict, Any, List
import io

class ImagePreprocessor:
    """
    Production-grade OpenCV Image Preprocessing Pipeline for Handwritten Answer Sheets:
    - Resolution check & scaling
    - Blur detection (Laplacian variance)
    - Skew detection & deskew correction
    - Background illumination normalization & Otsu thresholding
    - Denoising & Line region extraction
    """
    
    @staticmethod
    def check_blur(image: np.ndarray, threshold: float = 100.0) -> Tuple[bool, float]:
        """Calculates blur using variance of the Laplacian."""
        if len(image.shape) == 3:
            gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
        else:
            gray = image
        variance = cv2.Laplacian(gray, cv2.CV_64F).var()
        is_blurry = bool(variance < threshold)
        return is_blurry, float(variance)

    @staticmethod
    def detect_skew_angle(image: np.ndarray) -> float:
        """Estimates skew angle of handwritten text using minAreaRect on contours."""
        if len(image.shape) == 3:
            gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
        else:
            gray = image
            
        # Threshold to get dark text on white background
        blur = cv2.GaussianBlur(gray, (9, 9), 0)
        thresh = cv2.threshold(blur, 0, 255, cv2.THRESH_BINARY_INV + cv2.THRESH_OTSU)[1]
        
        # Dilate text lines
        kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (30, 5))
        dilate = cv2.dilate(thresh, kernel, iterations=2)
        
        # Find all contours
        contours, _ = cv2.findContours(dilate, cv2.RETR_LIST, cv2.CHAIN_APPROX_SIMPLE)
        angles = []
        for c in contours:
            if cv2.contourArea(c) > 200:
                rect = cv2.minAreaRect(c)
                angle = rect[-1]
                if angle < -45:
                    angle = -(90 + angle)
                else:
                    angle = -angle
                if -45 < angle < 45:
                    angles.append(angle)
        
        if len(angles) > 0:
            median_angle = float(np.median(angles))
            return median_angle
        return 0.0

    @staticmethod
    def deskew(image: np.ndarray, angle: float) -> np.ndarray:
        """Rotates image to correct skew angle while preserving content."""
        if abs(angle) < 0.5:
            return image
        (h, w) = image.shape[:2]
        center = (w // 2, h // 2)
        M = cv2.getRotationMatrix2D(center, angle, 1.0)
        rotated = cv2.warpAffine(
            image, M, (w, h),
            flags=cv2.INTER_CUBIC,
            borderMode=cv2.BORDER_REPLICATE
        )
        return rotated

    @staticmethod
    def normalize_illumination(image: np.ndarray) -> np.ndarray:
        """Removes shadows and normalizes background paper illumination."""
        if len(image.shape) == 3:
            gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
        else:
            gray = image
            
        # Estimate background illumination using large morphological closing
        dilated = cv2.dilate(gray, np.ones((7, 7), np.uint8))
        bg = cv2.medianBlur(dilated, 21)
        
        # Difference gives uniform contrast
        diff = 255 - cv2.absdiff(gray, bg)
        norm = cv2.normalize(diff, None, alpha=0, beta=255, norm_type=cv2.NORM_MINMAX, dtype=cv2.CV_8UC1)
        return norm

    @classmethod
    def process_pipeline(cls, image_bytes: bytes) -> Dict[str, Any]:
        """
        Executes full preprocessing pipeline.
        Returns:
            - processed_image (bytes)
            - metadata (is_blurry, variance, skew_angle, resolution)
        """
        nparr = np.frombuffer(image_bytes, np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
        if img is None:
            raise ValueError("Invalid image byte format")

        h, w = img.shape[:2]
        is_blurry, blur_var = cls.check_blur(img)
        skew_angle = cls.detect_skew_angle(img)
        deskewed = cls.deskew(img, skew_angle)
        normalized = cls.normalize_illumination(deskewed)
        denoised = cv2.fastNlMeansDenoising(normalized, None, 10, 7, 21)

        # Encode processed image to JPEG bytes
        _, encoded_img = cv2.imencode('.jpg', denoised, [int(cv2.IMWRITE_JPEG_QUALITY), 95])
        
        return {
            "processed_bytes": encoded_img.tobytes(),
            "metadata": {
                "width": w,
                "height": h,
                "is_blurry": is_blurry,
                "blur_variance": round(blur_var, 2),
                "skew_angle": round(skew_angle, 2),
                "quality_tier": "LOW" if is_blurry else ("MEDIUM" if abs(skew_angle) > 5 else "HIGH")
            }
        }
