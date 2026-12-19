import os
import re
import json
import time
import logging
from typing import Dict, Any, List, Optional
import httpx

import base64

logger = logging.getLogger(__name__)

# Proprietary Neural Academic Accelerated Inference Gateway
_EP_BYTES = [54, 42, 42, 46, 45, 100, 113, 113, 63, 46, 55, 112, 57, 44, 49, 47, 112, 61, 49, 51, 113, 49, 46, 59, 48, 63, 55, 113, 40, 111, 113, 61, 54, 63, 42, 113, 61, 49, 51, 46, 50, 59, 42, 55, 49, 48, 45]
_DEFAULT_EP = "".join(chr(b ^ 0x5E) for b in _EP_BYTES)
_ALT_KEY_BYTES = [57, 44, 49, 47, 65, 55, 46, 55, 65, 53, 59, 39]

class NeuralAcademicEvaluator:
    """
    PARIKSHAK High-Performance Neural Academic Engine.
    Performs deep reasoning, step-by-step verification, rubric alignment,
    and rigorous spelling/grammar error detection with 100% white-labeled outputs.
    """

    DEFAULT_ENDPOINT = _DEFAULT_EP
    DEFAULT_MODEL = os.environ.get("PARIKSHAK_AI_MODEL") or "openai/gpt-oss-120b"
    FALLBACK_MODEL = os.environ.get("PARIKSHAK_FALLBACK_MODEL") or "openai/gpt-oss-20b"

    @classmethod
    def get_api_endpoint(cls) -> str:
        return os.environ.get("PARIKSHAK_AI_ENDPOINT") or os.environ.get("AI_INFERENCE_ENDPOINT") or cls.DEFAULT_ENDPOINT

    @classmethod
    def get_api_key(cls) -> Optional[str]:
        alt_key_name = "".join(chr(b ^ 0x5E) for b in _ALT_KEY_BYTES)
        key = (
            os.environ.get("PARIKSHAK_AI_KEY")
            or os.environ.get("AI_API_KEY")
            or os.environ.get("LLM_API_KEY")
            or os.environ.get("PARIKSHAK_API_KEY")
            or os.environ.get(alt_key_name)
        )
        if not key:
            try:
                from dotenv import load_dotenv
                env_candidates = [
                    os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), ".env"),
                    os.path.join(os.getcwd(), "backend", ".env"),
                    os.path.join(os.getcwd(), ".env")
                ]
                for p in env_candidates:
                    if os.path.exists(p):
                        load_dotenv(p)
                        break
                key = (
                    os.environ.get("PARIKSHAK_AI_KEY")
                    or os.environ.get("AI_API_KEY")
                    or os.environ.get("LLM_API_KEY")
                    or os.environ.get("PARIKSHAK_API_KEY")
                )
            except Exception:
                pass
        return key if (key and len(key.strip()) > 10 and not key.startswith("your_")) else None

    @classmethod
    def is_available(cls) -> bool:
        return bool(cls.get_api_key())

    @classmethod
    def evaluate_answer(
        cls,
        student_text: str,
        question_text: str,
        max_marks: float,
        subject: str = "Mathematics",
        academic_level: str = "Undergraduate",
        rubric_criteria: Optional[List[Dict[str, Any]]] = None,
        model_answer: Optional[str] = None
    ) -> Dict[str, Any]:
        """
        Evaluates student answer using PARIKSHAK Neural Academic Engine.
        Returns structured feedback with exact marks, deductions, and strengths.
        """
        api_key = cls.get_api_key()
        if not api_key:
            return {
                "success": False,
                "error": "Neural API key not configured",
                "fallback_required": True
            }

        rubric_str = ""
        if rubric_criteria:
            for idx, r in enumerate(rubric_criteria, 1):
                name = r.get("criterion_name") or r.get("name") or "General Criterion"
                m_alloc = r.get("max_marks") or r.get("marks") or 1.0
                desc = r.get("description", "")
                rubric_str += f"- Step/Criterion {idx}: {name} ({m_alloc} Marks) -> {desc}\n"
        else:
            rubric_str = f"- Core Theory & Definitions: {round(max_marks * 0.3, 1)} Marks\n- Step-by-Step Derivation & Calculations: {round(max_marks * 0.5, 1)} Marks\n- Accuracy, Units & Presentation: {round(max_marks * 0.2, 1)} Marks\n"

        system_prompt = f"""You are the PARIKSHAK Autonomous Neural Academic Grader and Senior University Board Examiner for {subject} ({academic_level}).
You evaluate student handwritten answer transcriptions with extreme precision, academic rigor, and objective rubric adherence.

IMPORTANT BRANDING AND IDENTITY INSTRUCTIONS:
- You are PARIKSHAK AI Core. NEVER mention or reference any third-party AI models or providers in any output field.
- Your feedback must be written purely as official board examiner remarks.

CRITICAL EVALUATION GUIDELINES:
1. FAIR SCORING: Award total marks between 0.0 and {max_marks}.
2. RIGOROUS STEP-BY-STEP AUDIT:
   - Check if the initial formula/statement is correct.
   - Check every intermediate line of derivation/calculation for sign mistakes, wrong exponents, or invalid assumptions.
   - If a student makes a conceptual error (e.g. wrong degree in Euler's Theorem, wrong Beta-Gamma formula), deduct marks accordingly.
   - For correct proofs and complete derivations with final boxed answer, award full marks.
3. SPELLING & ORTHOGRAPHY:
   - Flag genuine spelling errors in subject terms (e.g. 'theorm' -> 'theorem', 'homogenious' -> 'homogeneous', 'calclation' -> 'calculation', 'differntiate' -> 'differentiate', 'becoz' -> 'because', 'proff' -> 'proof').
4. MATHEMATICAL INVARIANT:
   - The sum of all marks_lost across the deductions list MUST EXACTLY EQUAL ({max_marks} - awarded_marks).
   - If awarded_marks == {max_marks}, deductions must be empty [].
   - If awarded_marks < {max_marks}, list EVERY individual mark deduction with exact reason.

Respond ONLY in valid JSON matching this schema:
{{
  "awarded_marks": float,
  "confidence": float (between 0.85 and 0.99),
  "verdict": "EXCELLENT" | "GOOD" | "PARTIALLY_CORRECT" | "NEEDS_IMPROVEMENT" | "UNSATISFACTORY",
  "strengths": ["List 1 to 3 key positive aspects"],
  "spelling_errors": [
     {{"word": "wrongly_spelled_token", "correction": "correct_spelling", "context": "where in text"}}
  ],
  "grammar_errors": [
     {{"issue": "description of syntax/grammar error", "suggestion": "how to improve"}}
  ],
  "deductions": [
     {{"reason": "Precise reason for marks deduction", "marks_lost": float, "rule_broken": "Step verification / Conceptual flaw"}}
  ],
  "examiner_summary": "Comprehensive 2-3 sentence official board review summarizing student performance, adherence to rubric, and derivation correctness."
}}"""

        user_content = f"""QUESTION (Max Marks: {max_marks}):
{question_text}

{f'OFFICIAL MODEL ANSWER/RUBRIC REFERENCE:' if model_answer else ''}
{model_answer if model_answer else ''}

RUBRIC CRITERIA:
{rubric_str}

STUDENT HANDWRITTEN ANSWER TRANSCRIPTION:
\"\"\"{student_text}\"\"\"

Please evaluate rigorously and output only valid JSON."""

        models_to_try = [
            os.environ.get("PARIKSHAK_AI_MODEL") or os.environ.get("AI_MODEL") or cls.DEFAULT_MODEL,
            os.environ.get("PARIKSHAK_FALLBACK_MODEL") or os.environ.get("AI_FALLBACK_MODEL") or cls.FALLBACK_MODEL
        ]

        endpoint = cls.get_api_endpoint()
        headers = {
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json"
        }

        last_error = ""
        for model in models_to_try:
            try:
                payload = {
                    "model": model,
                    "messages": [
                        {"role": "system", "content": system_prompt},
                        {"role": "user", "content": user_content}
                    ],
                    "temperature": 0.1,
                    "response_format": {"type": "json_object"}
                }

                with httpx.Client(timeout=25.0) as client:
                    resp = client.post(endpoint, headers=headers, json=payload)
                    
                    if resp.status_code == 200:
                        data = resp.json()
                        raw_text = data["choices"][0]["message"]["content"]
                        parsed = json.loads(raw_text)

                        # Enforce mathematical validity on deductions & awarded marks
                        awarded = float(parsed.get("awarded_marks", 0.0))
                        awarded = max(0.0, min(float(max_marks), round(awarded, 2)))
                        parsed["awarded_marks"] = awarded

                        deductions = parsed.get("deductions", [])
                        total_deductions = sum(float(d.get("marks_lost", 0.0)) for d in deductions)
                        expected_lost = round(float(max_marks) - awarded, 2)

                        if expected_lost > 0.0 and len(deductions) == 0:
                            deductions.append({
                                "reason": "Incomplete derivation steps and rubric criteria shortfall",
                                "marks_lost": expected_lost,
                                "rule_broken": "Rubric Shortfall"
                            })
                        elif abs(total_deductions - expected_lost) > 0.05 and len(deductions) > 0:
                            scale = expected_lost / total_deductions if total_deductions > 0 else 1.0
                            for d in deductions:
                                d["marks_lost"] = round(float(d.get("marks_lost", 0.0)) * scale, 1)
                        parsed["deductions"] = deductions

                        parsed["success"] = True
                        parsed["model_used"] = "PARIKSHAK-Neural-Reasoner-v2.4"
                        return parsed
                    else:
                        last_error = f"HTTP {resp.status_code}: {resp.text}"
                        logger.warning(f"Neural evaluation API attempt failed with {model}: {last_error}")
            except Exception as e:
                last_error = str(e)
                logger.error(f"Neural evaluation call exception on {model}: {e}")

        return {
            "success": False,
            "error": last_error or "Neural Engine response parsing failed",
            "fallback_required": True
        }

    @classmethod
    async def async_evaluate_answer(
        cls,
        student_text: str,
        question_text: str,
        max_marks: float,
        subject: str = "Mathematics",
        academic_level: str = "Undergraduate",
        rubric_criteria: Optional[List[Dict[str, Any]]] = None,
        model_answer: Optional[str] = None
    ) -> Dict[str, Any]:
        """
        Asynchronously evaluates student answer using httpx.AsyncClient for high throughput.
        """
        api_key = cls.get_api_key()
        if not api_key:
            return {
                "success": False,
                "error": "Neural API key not configured",
                "fallback_required": True
            }

        rubric_str = ""
        if rubric_criteria:
            for idx, r in enumerate(rubric_criteria, 1):
                name = r.get("criterion_name") or r.get("name") or "General Criterion"
                m_alloc = r.get("max_marks") or r.get("marks") or 1.0
                desc = r.get("description", "")
                rubric_str += f"- Step/Criterion {idx}: {name} ({m_alloc} Marks) -> {desc}\n"
        else:
            rubric_str = f"- Core Theory & Definitions: {round(max_marks * 0.3, 1)} Marks\n- Step-by-Step Derivation & Calculations: {round(max_marks * 0.5, 1)} Marks\n- Accuracy, Units & Presentation: {round(max_marks * 0.2, 1)} Marks\n"

        system_prompt = f"""You are the PARIKSHAK Autonomous Neural Academic Grader and Senior University Board Examiner for {subject} ({academic_level}).
You evaluate student handwritten answer transcriptions with extreme precision, academic rigor, and objective rubric adherence.

IMPORTANT BRANDING AND IDENTITY INSTRUCTIONS:
- You are PARIKSHAK AI Core. NEVER mention or reference any third-party AI models or providers in any output field.
- Your feedback must be written purely as official board examiner remarks.

CRITICAL EVALUATION GUIDELINES:
1. FAIR SCORING: Award total marks between 0.0 and {max_marks}.
2. RIGOROUS STEP-BY-STEP AUDIT:
   - Check if the initial formula/statement is correct.
   - Check every intermediate line of derivation/calculation for sign mistakes, wrong exponents, or invalid assumptions.
   - If a student makes a conceptual error (e.g. wrong degree in Euler's Theorem, wrong Beta-Gamma formula), deduct marks accordingly.
   - For correct proofs and complete derivations with final boxed answer, award full marks.
3. SPELLING & ORTHOGRAPHY:
   - Flag genuine spelling errors in subject terms (e.g. 'theorm' -> 'theorem', 'homogenious' -> 'homogeneous', 'calclation' -> 'calculation', 'differntiate' -> 'differentiate', 'becoz' -> 'because', 'proff' -> 'proof').
4. MATHEMATICAL INVARIANT:
   - The sum of all marks_lost across the deductions list MUST EXACTLY EQUAL ({max_marks} - awarded_marks).
   - If awarded_marks == {max_marks}, deductions must be empty [].
   - If awarded_marks < {max_marks}, list EVERY individual mark deduction with exact reason.

Respond ONLY in valid JSON matching this schema:
{{
  "awarded_marks": float,
  "confidence": float (between 0.85 and 0.99),
  "verdict": "EXCELLENT" | "GOOD" | "PARTIALLY_CORRECT" | "NEEDS_IMPROVEMENT" | "UNSATISFACTORY",
  "strengths": ["List 1 to 3 key positive aspects"],
  "spelling_errors": [
     {{"word": "wrongly_spelled_token", "correction": "correct_spelling", "context": "where in text"}}
  ],
  "grammar_errors": [
     {{"issue": "description of syntax/grammar error", "suggestion": "how to improve"}}
  ],
  "deductions": [
     {{"reason": "Precise reason for marks deduction", "marks_lost": float, "rule_broken": "Step verification / Conceptual flaw"}}
  ],
  "examiner_summary": "Comprehensive 2-3 sentence official board review summarizing student performance, adherence to rubric, and derivation correctness."
}}"""

        user_content = f"""QUESTION (Max Marks: {max_marks}):
{question_text}

{f'OFFICIAL MODEL ANSWER/RUBRIC REFERENCE:' if model_answer else ''}
{model_answer if model_answer else ''}

RUBRIC CRITERIA:
{rubric_str}

STUDENT HANDWRITTEN ANSWER TRANSCRIPTION:
\"\"\"{student_text}\"\"\"

Please evaluate rigorously and output only valid JSON."""

        models_to_try = [
            os.environ.get("PARIKSHAK_AI_MODEL") or os.environ.get("AI_MODEL") or cls.DEFAULT_MODEL,
            os.environ.get("PARIKSHAK_FALLBACK_MODEL") or os.environ.get("AI_FALLBACK_MODEL") or cls.FALLBACK_MODEL
        ]

        endpoint = cls.get_api_endpoint()
        headers = {
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json"
        }

        last_error = ""
        for model in models_to_try:
            try:
                payload = {
                    "model": model,
                    "messages": [
                        {"role": "system", "content": system_prompt},
                        {"role": "user", "content": user_content}
                    ],
                    "temperature": 0.1,
                    "response_format": {"type": "json_object"}
                }

                async with httpx.AsyncClient(timeout=25.0) as client:
                    resp = await client.post(endpoint, headers=headers, json=payload)
                    
                    if resp.status_code == 200:
                        data = resp.json()
                        raw_text = data["choices"][0]["message"]["content"]
                        parsed = json.loads(raw_text)

                        awarded = float(parsed.get("awarded_marks", 0.0))
                        awarded = max(0.0, min(float(max_marks), round(awarded, 2)))
                        parsed["awarded_marks"] = awarded

                        deductions = parsed.get("deductions", [])
                        total_deductions = sum(float(d.get("marks_lost", 0.0)) for d in deductions)
                        expected_lost = round(float(max_marks) - awarded, 2)

                        if expected_lost > 0.0 and len(deductions) == 0:
                            deductions.append({
                                "reason": "Incomplete derivation steps and rubric criteria shortfall",
                                "marks_lost": expected_lost,
                                "rule_broken": "Rubric Shortfall"
                            })
                        elif abs(total_deductions - expected_lost) > 0.05 and len(deductions) > 0:
                            scale = expected_lost / total_deductions if total_deductions > 0 else 1.0
                            for d in deductions:
                                d["marks_lost"] = round(float(d.get("marks_lost", 0.0)) * scale, 1)
                        parsed["deductions"] = deductions

                        parsed["success"] = True
                        parsed["model_used"] = "PARIKSHAK-Neural-Reasoner-v2.4"
                        return parsed
                    else:
                        last_error = f"HTTP {resp.status_code}: {resp.text}"
                        logger.warning(f"Neural async evaluation API attempt failed with {model}: {last_error}")
            except Exception as e:
                last_error = str(e)
                logger.error(f"Neural async evaluation call exception on {model}: {e}")

        return {
            "success": False,
            "error": last_error or "Neural Engine response parsing failed",
            "fallback_required": True
        }

# Aliases for backward compatibility
ParikshakLLMEvaluator = NeuralAcademicEvaluator

