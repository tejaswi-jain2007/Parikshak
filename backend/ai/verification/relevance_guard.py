import json
import logging
import re
from typing import Any, Dict, List, Optional

import httpx

from ai.llm.neural_evaluator import NeuralAcademicEvaluator

logger = logging.getLogger(__name__)

# Domain keyword banks for fast deterministic fallback
_DOMAIN_KEYWORDS: Dict[str, List[str]] = {
    "computer science": [
        "algorithm", "cloud", "distributed", "kubernetes", "docker", "mapreduce", "hadoop",
        "raft", "paxos", "cap theorem", "pacelc", "hypervisor", "virtualization", "container",
        "database", "sql", "dbms", "os", "operating system", "network", "tcp", "http",
        "compiler", "automata", "cyber", "cryptography", "encryption", "python", "java",
        "node", "pod", "namenode", "datanode", "hdfs", "consensus", "latency", "throughput",
        "api", "microservice", "server", "client", "memory", "cpu", "thread", "process", "binary",
    ],
    "mathematics": [
        "derivative", "integral", "matrix", "determinant", "eigenvalue", "theorem", "proof",
        "equation", "polynomial", "calculus", "differential", "vector", "limit", "series",
        "probability", "variance", "sin", "cos", "tan", "logarithm", "lemma", "gamma", "beta",
        "laplace", "fourier", "algebra", "geometry", "trigonometry", "gradient",
    ],
    "physics": [
        "force", "mass", "acceleration", "newton", "momentum", "velocity", "energy", "joule",
        "work", "power", "watt", "thermodynamics", "adiabatic", "entropy", "voltage", "current",
        "resistance", "ohm", "magnetic", "electric", "wave", "frequency", "wavelength", "optics",
        "quantum", "relativity", "oscillator", "harmonic", "gravity", "kinematics", "pressure",
    ],
    "chemistry": [
        "molecule", "atom", "electron", "proton", "reaction", "enthalpy", "mole", "molarity",
        "acid", "base", "ph", "oxidation", "reduction", "catalyst", "bond", "covalent", "ionic",
        "orbital", "periodic", "organic", "polymer", "alkane", "benzene", "stoichiometry",
    ],
    "biology": [
        "cell", "dna", "rna", "protein", "mitosis", "meiosis", "enzyme", "photosynthesis",
        "respiration", "chromosome", "gene", "evolution", "neuron", "hormone", "organ", "tissue",
    ],
    "social science": [
        "history", "constitution", "parliament", "democracy", "economy", "gdp", "inflation",
        "treaty", "revolution", "empire", "geography", "climate", "monsoon", "river", "rights",
        "article", "amendment", "sociology", "policy", "government",
    ],
    "english": [
        "essay", "poem", "poetry", "stanza", "metaphor", "simile", "grammar", "tense", "verb",
        "noun", "adjective", "passage", "comprehension", "author", "novel", "character", "theme",
    ],
    "hindi": [
        "कविता", "भावार्थ", "व्याकरण", "संधि", "समास", "अलंकार", "निबंध", "लेखक", "कहानी", "उपसर्ग",
    ],
}


def _normalize_subject_bucket(subject: str) -> str:
    s = (subject or "").lower()
    if any(k in s for k in ["cloud", "distributed", "computer", "computing", "software", "cyber", "database", "dbms", "network", "compiler", "algorithm", "cs-", "information technology", "machine learning"]) or re.search(r"\b(it|ai|bca|mca|btech)\b", s):
        return "computer science"
    if any(k in s for k in ["math", "calculus", "algebra", "geometry", "trigonometry", "statistic"]):
        return "mathematics"
    if any(k in s for k in ["physic", "mechanics", "optics", "thermo"]):
        return "physics"
    if any(k in s for k in ["chem", "organic", "inorganic"]):
        return "chemistry"
    if any(k in s for k in ["bio", "botany", "zoology"]):
        return "biology"
    if any(k in s for k in ["social", "history", "geography", "civics", "political", "economics", "sociology"]):
        return "social science"
    if any(k in s for k in ["english", "literature", "grammar", "poetry"]):
        return "english"
    if any(k in s for k in ["hindi", "हिंदी", "sanskrit", "संस्कृत"]):
        return "hindi"
    return "general"


class DocumentRelevanceValidator:
    """
    Verifies that an uploaded student answer sheet actually:
    1. Belongs to the expected exam/teacher subject (catches wrong-subject uploads).
    2. Actually attempts/answers questions relevant to the active Question Paper (catches random screenshots/notes).
    3. Contains intelligible OCR text rather than gibberish.
    """

    @classmethod
    async def validate_async(
        cls,
        student_text: str,
        expected_subject: str,
        questions: Optional[List[str]] = None,
        ocr_confidence: float = 1.0,
    ) -> Dict[str, Any]:
        cleaned = (student_text or "").strip()
        if len(cleaned) < 15:
            return {
                "is_valid": False,
                "is_subject_match": False,
                "is_relevant_to_questions": False,
                "detected_subject": "Unknown / Unreadable",
                "expected_subject": expected_subject,
                "relevance_score": 0,
                "verdict": "LOW_QUALITY_OCR",
                "reason": "Too little readable text detected in the uploaded image/PDF to evaluate as an answer sheet.",
            }

        # 1. Try fast LLM verification first if PARIKSHAK_AI_KEY is configured
        if NeuralAcademicEvaluator.is_available():
            llm_res = await cls._validate_with_llm(cleaned, expected_subject, questions or [])
            if llm_res is not None:
                return llm_res

        # 2. Deterministic keyword & subject-overlap fallback
        return cls._validate_deterministic(cleaned, expected_subject, questions or [], ocr_confidence)

    @classmethod
    async def _validate_with_llm(
        cls,
        student_text: str,
        expected_subject: str,
        questions: List[str],
    ) -> Optional[Dict[str, Any]]:
        api_key = NeuralAcademicEvaluator.get_api_key()
        endpoint = NeuralAcademicEvaluator.get_api_endpoint()
        model = NeuralAcademicEvaluator.DEFAULT_MODEL

        q_block = "\n".join(f"- {q[:200]}" for q in questions[:12]) if questions else "(No specific question paper text attached; verify strictly against the expected subject.)"
        sample = student_text[:2500]

        prompt = f"""You are a strict university examination intake auditor.
Determine whether the OCR text extracted from an uploaded document is a genuine student answer sheet matching BOTH:
1. Expected Exam / Teacher Subject: "{expected_subject}"
2. Active Question Paper Questions:
{q_block}

OCR TEXT FROM UPLOADED FILE (may contain minor OCR typos from handwriting):
\"\"\"{sample}\"\"\"

Respond ONLY with valid JSON:
{{
  "is_subject_match": true or false,
  "detected_subject": "Short name of what the document actually is about (e.g. 'Cloud Computing', 'Physics', 'Unrelated Notes / Screenshot', 'Garbled OCR')",
  "is_relevant_to_questions": true or false,
  "relevance_score": integer 0 to 100,
  "verdict": "MATCH" | "SUBJECT_MISMATCH" | "IRRELEVANT_DOCUMENT" | "LOW_QUALITY_OCR",
  "reason": "Clear 1-2 sentence explanation for the teacher."
}}

Rules:
- If the text is random, unrelated, a screenshot, a meme, general tips, or heavily garbled unreadable text -> verdict = "IRRELEVANT_DOCUMENT" or "LOW_QUALITY_OCR".
- If the text is clearly an academic document/answer for a DIFFERENT subject than "{expected_subject}" -> verdict = "SUBJECT_MISMATCH".
- If the text matches "{expected_subject}" and reasonably answers the exam (even with minor OCR spelling noise) -> verdict = "MATCH".
- Do NOT mention any external AI provider names."""

        try:
            async with httpx.AsyncClient(timeout=20.0) as client:
                resp = await client.post(
                    endpoint,
                    headers={"Authorization": f"Bearer {api_key}", "Content-Type": "application/json"},
                    json={
                        "model": model,
                        "temperature": 0.0,
                        "max_tokens": 600,
                        "messages": [
                            {"role": "system", "content": "Return ONLY a valid JSON object with no extra prose. Be skeptical of unrelated or random images."},
                            {"role": "user", "content": prompt},
                        ],
                    },
                )
            if resp.status_code != 200:
                logger.warning("Relevance LLM status %s: %s", resp.status_code, resp.text[:180])
                return None

            raw = resp.json()["choices"][0]["message"]["content"].strip()
            raw = re.sub(r"^```(?:json)?\s*|\s*```$", "", raw, flags=re.IGNORECASE | re.MULTILINE).strip()
            m_json = re.search(r"\{.*\}", raw, re.DOTALL)
            if not m_json:
                return None
            data = json.loads(m_json.group(0))

            verdict = str(data.get("verdict", "IRRELEVANT_DOCUMENT")).upper()
            if verdict not in {"MATCH", "SUBJECT_MISMATCH", "IRRELEVANT_DOCUMENT", "LOW_QUALITY_OCR"}:
                verdict = "MATCH" if data.get("is_subject_match") and data.get("is_relevant_to_questions") else "IRRELEVANT_DOCUMENT"

            is_valid = verdict == "MATCH" and bool(data.get("is_subject_match", False))
            return {
                "is_valid": is_valid,
                "is_subject_match": bool(data.get("is_subject_match", False)),
                "is_relevant_to_questions": bool(data.get("is_relevant_to_questions", False)),
                "detected_subject": str(data.get("detected_subject", "Unknown")),
                "expected_subject": expected_subject,
                "relevance_score": int(data.get("relevance_score", 0)),
                "verdict": verdict,
                "reason": str(data.get("reason", "Document could not be verified against the exam subject.")),
            }
        except Exception as e:
            logger.warning("Relevance LLM check failed, falling back to deterministic check: %s", e)
            return None

    @classmethod
    def _validate_deterministic(
        cls,
        student_text: str,
        expected_subject: str,
        questions: List[str],
        ocr_confidence: float = 1.0,
    ) -> Dict[str, Any]:
        lower = student_text.lower()
        expected_bucket = _normalize_subject_bucket(expected_subject)

        # Score overlap against every subject domain using WORD BOUNDARIES (avoids 'os' in 'choose', 'ai' in 'explain')
        scores: Dict[str, int] = {}
        for bucket, kws in _DOMAIN_KEYWORDS.items():
            scores[bucket] = sum(1 for kw in kws if re.search(rf"\b{re.escape(kw)}\b", lower))

        expected_score = scores.get(expected_bucket, 0)
        best_other_bucket = max((b for b in scores if b != expected_bucket), key=lambda b: scores[b], default="")
        best_other_score = scores.get(best_other_bucket, 0)

        # Question paper keyword overlap (word-boundary)
        q_tokens = set(re.findall(r"\b[a-zA-Z]{5,}\b", " ".join(questions).lower()))
        stopwords = {"explain", "describe", "define", "write", "state", "compare", "between", "detail", "using", "about", "which", "their", "given", "question", "answer", "marks", "following", "systems", "system"}
        q_tokens -= stopwords
        q_hits = sum(1 for t in q_tokens if re.search(rf"\b{re.escape(t)}\b", lower))

        if expected_score == 0 and q_hits == 0:
            if best_other_score >= 2:
                return {
                    "is_valid": False,
                    "is_subject_match": False,
                    "is_relevant_to_questions": False,
                    "detected_subject": best_other_bucket.title(),
                    "expected_subject": expected_subject,
                    "relevance_score": 10,
                    "verdict": "SUBJECT_MISMATCH",
                    "reason": (
                        f"Subject Mismatch: Uploaded document appears to belong to '{best_other_bucket.title()}', "
                        f"not the exam/teacher subject '{expected_subject}'."
                    ),
                }
            return {
                "is_valid": False,
                "is_subject_match": False,
                "is_relevant_to_questions": False,
                "detected_subject": "Unrelated / Non-Exam Content",
                "expected_subject": expected_subject,
                "relevance_score": 5,
                "verdict": "IRRELEVANT_DOCUMENT" if ocr_confidence >= 0.72 else "LOW_QUALITY_OCR",
                "reason": (
                    f"Irrelevant Document: Extracted content does not match '{expected_subject}' "
                    "or any question in the active Question Paper."
                ),
            }

        if best_other_score >= expected_score + 3 and q_hits == 0:
            return {
                "is_valid": False,
                "is_subject_match": False,
                "is_relevant_to_questions": False,
                "detected_subject": best_other_bucket.title(),
                "expected_subject": expected_subject,
                "relevance_score": 20,
                "verdict": "SUBJECT_MISMATCH",
                "reason": (
                    f"Subject Mismatch: Content strongly matches '{best_other_bucket.title()}' "
                    f"instead of '{expected_subject}'."
                ),
            }

        return {
            "is_valid": True,
            "is_subject_match": True,
            "is_relevant_to_questions": True,
            "detected_subject": expected_subject,
            "expected_subject": expected_subject,
            "relevance_score": min(100, 40 + expected_score * 10 + q_hits * 10),
            "verdict": "MATCH",
            "reason": f"Content matches expected subject '{expected_subject}'.",
        }
