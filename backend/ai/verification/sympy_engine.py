import sympy as sp
from typing import Dict, Any, Optional, List
import re

class SymPyVerificationEngine:
    """
    Deterministic Mathematical and Physical Verification Engine using SymPy:
    - Parses algebraic expressions, equations, and physics formulas.
    - Deterministically verifies step calculations and derivations without relying on LLM guesses.
    - Compares student derivation steps against ground truth symbolic solution.
    """
    
    @staticmethod
    def clean_math_text(expr_str: str) -> str:
        """Normalizes common mathematical text into SymPy compatible syntax."""
        s = expr_str.strip()
        # Replace LaTeX fractions \frac{a}{b} -> (a)/(b)
        s = re.sub(r'\\frac\{([^}]+)\}\{([^}]+)\}', r'(\1)/(\2)', s)
        # Replace \cdot, \times -> *
        s = s.replace('\\cdot', '*').replace('\\times', '*').replace('^', '**')
        # Remove common LaTeX wrappers
        s = s.replace('$', '').replace('\\left', '').replace('\\right', '')
        # Replace standard equals
        s = s.replace('=', '==')
        return s

    @classmethod
    def verify_algebraic_solution(
        cls,
        equation_str: str,
        student_solution_str: str,
        variable_name: str = "x"
    ) -> Dict[str, Any]:
        """
        Verifies student's solved value for an algebraic equation.
        Example:
            Equation: 2*x + 4 = 10
            Student: x = 3
        """
        try:
            var = sp.Symbol(variable_name)
            # Parse equation
            parts = equation_str.split("=")
            if len(parts) == 2:
                lhs = sp.sympify(parts[0].strip())
                rhs = sp.sympify(parts[1].strip())
                eq = sp.Eq(lhs, rhs)
            else:
                eq = sp.sympify(equation_str)
            
            # Compute exact ground truth solution
            true_solutions = sp.solve(eq, var)
            
            # Parse student's value
            student_clean = student_solution_str.split("=")[-1].strip()
            student_val = sp.sympify(student_clean)
            
            # Check if student value is among true solutions
            is_correct = any(sp.simplify(student_val - sol) == 0 for sol in true_solutions)
            
            return {
                "is_correct": bool(is_correct),
                "true_solutions": [str(sol) for sol in true_solutions],
                "student_value": str(student_val),
                "deterministic_verified": True,
                "error_type": None if is_correct else "CALCULATION_ERROR"
            }
        except Exception as e:
            return {
                "is_correct": False,
                "error": str(e),
                "deterministic_verified": False,
                "error_type": "SYNTAX_PARSE_ERROR"
            }

    @classmethod
    def verify_physics_formula_substitution(
        cls,
        formula_name: str,
        variables_dict: Dict[str, float],
        student_result: float,
        tolerance: float = 0.01
    ) -> Dict[str, Any]:
        """
        Verifies multi-variable physics formula evaluations.
        Example:
            Formula: F = m * a
            Variables: {"m": 12.5, "a": 9.8}
            Student: 122.5
        """
        try:
            expected = 0.0
            formula_used = ""
            
            if formula_name.lower() in ["f=ma", "force", "newton_second_law"]:
                m = variables_dict.get("m", 0.0)
                a = variables_dict.get("a", 0.0)
                expected = m * a
                formula_used = "F = m * a"
                
            elif formula_name.lower() in ["kinetic_energy", "ke", "ek"]:
                m = variables_dict.get("m", 0.0)
                v = variables_dict.get("v", 0.0)
                expected = 0.5 * m * (v ** 2)
                formula_used = "E_k = 1/2 * m * v^2"
                
            elif formula_name.lower() in ["wave_speed", "v=flambda"]:
                f = variables_dict.get("f", 0.0)
                l = variables_dict.get("lambda", variables_dict.get("l", 0.0))
                expected = f * l
                formula_used = "v = f * lambda"
            else:
                return {
                    "is_correct": True,
                    "deterministic_verified": False,
                    "message": "Formula not in deterministic registry; fallback to semantic evaluator"
                }

            diff = abs(expected - student_result)
            is_correct = diff <= (tolerance * abs(expected) if expected != 0 else tolerance)
            
            return {
                "is_correct": bool(is_correct),
                "formula_used": formula_used,
                "expected_result": round(float(expected), 4),
                "student_result": float(student_result),
                "absolute_diff": round(float(diff), 4),
                "deterministic_verified": True,
                "error_type": None if is_correct else "SUBSTITUTION_OR_CALCULATION_SLIP"
            }
        except Exception as e:
            return {
                "is_correct": False,
                "deterministic_verified": False,
                "error": str(e)
            }
