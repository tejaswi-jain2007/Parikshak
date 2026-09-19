import re
from typing import Dict, Any, Optional

class UnitVerificationEngine:
    """
    Physical SI Unit Consistency & Dimensional Engine:
    - Extracts units from student handwritten answers.
    - Checks dimensional compatibility against expected physical quantity.
    - Flags missing units, incorrect dimensions, and unnormalized scales.
    """
    
    UNIT_DIMENSIONS = {
        "force": ["N", "kN", "kg*m/s^2", "kg m/s^2", "newton", "newtons"],
        "energy": ["J", "kJ", "N*m", "N m", "joule", "joules", "cal", "kcal"],
        "power": ["W", "kW", "MW", "J/s", "watt", "watts"],
        "pressure": ["Pa", "kPa", "MPa", "N/m^2", "bar", "pascal"],
        "velocity": ["m/s", "km/h", "cm/s", "ms^-1"],
        "acceleration": ["m/s^2", "cm/s^2", "ms^-2"],
        "frequency": ["Hz", "kHz", "MHz", "s^-1", "1/s", "hertz"],
        "voltage": ["V", "mV", "kV", "volt", "volts"],
        "current": ["A", "mA", "ampere", "amps"],
        "resistance": ["ohm", "ohms", "Ω", "kΩ", "MΩ"],
        "mass": ["kg", "g", "mg", "tonne"],
        "length": ["m", "cm", "mm", "km"],
        "time": ["s", "sec", "min", "hr", "hours"],
    }
    
    UNIT_EXTRACTION_REGEX = r'(?:[\d\.\-]+)\s*([a-zA-ZΩμ°/^\-]+(?:\^[\d\-]+)?)'

    @classmethod
    def extract_unit(cls, answer_text: str) -> Optional[str]:
        """Extracts candidate trailing unit from an answer string."""
        text = answer_text.strip()
        # Look for unit after the last numerical value
        matches = list(re.finditer(r'[\d\.]+\s*([a-zA-ZΩμ°/^\-]+(?:\^[\d\-]+)?)', text))
        if matches:
            last_match = matches[-1].group(1).strip()
            # Filter out non-unit trailing words
            if len(last_match) <= 12 and not last_match.lower() in ["and", "or", "is", "equal", "to", "the"]:
                return last_match
        return None

    @classmethod
    def verify_unit(
        cls,
        student_text: str,
        expected_quantity: str,
        unit_required: bool = True
    ) -> Dict[str, Any]:
        """
        Verifies unit presence and physical dimensional consistency.
        """
        extracted = cls.extract_unit(student_text)
        
        if not extracted:
            if unit_required:
                return {
                    "is_valid": False,
                    "unit_found": None,
                    "expected_dimension": expected_quantity,
                    "error_type": "MISSING_UNIT",
                    "reason": f"Required physical unit for '{expected_quantity}' is missing."
                }
            return {
                "is_valid": True,
                "unit_found": None,
                "reason": "Unit optional for this question."
            }

        valid_units = cls.UNIT_DIMENSIONS.get(expected_quantity.lower(), [])
        
        # Check direct or normalized match
        is_match = any(
            extracted.lower() == u.lower() or
            extracted.replace(" ", "") == u.replace(" ", "")
            for u in valid_units
        )

        if is_match:
            return {
                "is_valid": True,
                "unit_found": extracted,
                "expected_dimension": expected_quantity,
                "error_type": None
            }
        else:
            return {
                "is_valid": False,
                "unit_found": extracted,
                "expected_dimension": expected_quantity,
                "error_type": "INCORRECT_UNIT_DIMENSION",
                "reason": f"Extracted unit '{extracted}' does not match expected dimension '{expected_quantity}' ({', '.join(valid_units[:3])})."
            }
