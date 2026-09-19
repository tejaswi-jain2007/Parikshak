import re
from typing import Dict, Any, List, Optional, Tuple

class ConceptGraphExtractor:
    """
    Parses Answer Key PDFs, extracts technical keywords, builds Concept Graphs,
    and performs semantic concept-graph verification against student answers.
    """

    STOPWORDS = {
        "the", "a", "an", "and", "or", "but", "in", "on", "at", "to", "for", "with",
        "by", "about", "against", "between", "into", "through", "during", "before",
        "after", "above", "below", "from", "up", "down", "of", "off", "over", "under",
        "again", "further", "then", "once", "here", "there", "when", "where", "why",
        "how", "all", "any", "both", "each", "few", "more", "most", "other", "some",
        "such", "no", "nor", "not", "only", "own", "same", "so", "than", "too", "very",
        "can", "will", "just", "should", "now", "is", "are", "was", "were", "be", "been",
        "being", "have", "has", "had", "having", "do", "does", "did", "doing", "would",
        "could", "shall", "let", "given", "find", "determine", "calculate", "prove", "hence",
        "that", "this", "these", "those", "states", "state", "equals", "equal", "gives", "using"
    }

    @classmethod
    def parse_answer_key_text(cls, raw_text: str, total_questions: int = 3) -> List[Dict[str, Any]]:
        """
        Splits Answer Key PDF text into individual question solutions and extracts
        keywords, formulas, concept graph nodes, and edges for each question.
        """
        if not raw_text or len(raw_text.strip()) == 0:
            return cls._generate_fallback_key(total_questions)

        lines = [l.strip() for l in raw_text.split("\n") if l.strip()]
        
        # Detect question headers like "Q1", "Ans 1", "Solution 1", "Question 1", "1.", "Part A"
        q_split_indices: List[Tuple[str, int]] = []
        pattern = re.compile(r'^(?:Q(?:uestion)?\.?\s*(\d+[a-z]?)|Ans(?:wer)?\.?\s*(\d+[a-z]?)|Solution\s*(\d+[a-z]?)|(\d+)\.)', re.IGNORECASE)
        
        for idx, line in enumerate(lines):
            match = pattern.match(line)
            if match:
                q_num_str = next(g for g in match.groups() if g is not None)
                q_split_indices.append((f"Q{q_num_str}", idx))

        parsed_sections: List[Dict[str, Any]] = []

        if len(q_split_indices) >= 2:
            for i in range(len(q_split_indices)):
                q_label, start_idx = q_split_indices[i]
                end_idx = q_split_indices[i+1][1] if i + 1 < len(q_split_indices) else len(lines)
                section_text = " ".join(lines[start_idx:end_idx])
                parsed_sections.append(cls._build_question_concept_profile(q_label, section_text))
        else:
            # If no clear headers, divide text evenly into expected number of questions
            chunk_size = max(1, len(lines) // max(1, total_questions))
            for i in range(total_questions):
                start_idx = i * chunk_size
                end_idx = (i + 1) * chunk_size if i + 1 < total_questions else len(lines)
                chunk_lines = lines[start_idx:end_idx]
                chunk_text = " ".join(chunk_lines) if chunk_lines else f"Model answer and solution steps for Question {i+1}."
                parsed_sections.append(cls._build_question_concept_profile(f"Q{i+1}", chunk_text))

        return parsed_sections

    @classmethod
    def _build_question_concept_profile(cls, q_label: str, model_solution_text: str) -> Dict[str, Any]:
        """
        Extracts keywords, formulas, and builds a directed Concept Graph for a single question.
        """
        # 1. Keyword extraction: Filter out stop words and keep domain nouns/terms
        words = re.findall(r'[a-zA-Z]{3,}|[a-zA-Z0-9_\^=/\*\+\-]+', model_solution_text)
        keywords_freq: Dict[str, int] = {}
        for w in words:
            w_lower = w.lower()
            if w_lower not in cls.STOPWORDS and len(w_lower) > 2 and not w_lower.isnumeric():
                keywords_freq[w_lower] = keywords_freq.get(w_lower, 0) + 1

        # Sort by frequency and importance
        sorted_keywords = sorted(keywords_freq.items(), key=lambda x: x[1], reverse=True)
        top_keywords = [k[0].capitalize() for k in sorted_keywords[:10]]

        # 2. Formula extraction: Identify mathematical symbols, equations, and steps
        formulas = re.findall(r'[a-zA-Z0-9_\(\)]+\s*[\=\+\-\*\/]\s*[a-zA-Z0-9_\(\)\^\*\+\-\/]+', model_solution_text)
        clean_formulas = list(set([f.strip() for f in formulas if len(f.strip()) > 3]))[:5]

        # 3. Concept Graph Nodes & Edges Generation
        concept_nodes = []
        concept_edges = []

        # Core Premise Node
        if top_keywords:
            c1_label = f"{top_keywords[0]} Definition / Principle"
            concept_nodes.append({
                "id": "c1",
                "label": c1_label,
                "category": "Core Principle",
                "weight": 0.35,
                "expected_terms": top_keywords[:3]
            })

        # Intermediate Derivation / Working Node
        c2_formulas = clean_formulas if clean_formulas else []
        c2_label = f"{clean_formulas[0]}" if clean_formulas else (f"{top_keywords[1] if len(top_keywords) > 1 else 'Step Derivation'}")
        concept_nodes.append({
            "id": "c2",
            "label": f"Mathematical Working / Proof ({c2_label})",
            "category": "Step-wise Derivation",
            "weight": 0.40,
            "expected_terms": (top_keywords[2:5] if len(top_keywords) > 4 else top_keywords) + c2_formulas
        })

        # Final Target / Accuracy Node
        c3_label = f"{top_keywords[-1]} Conclusion" if top_keywords else "Accurate Result & Units"
        concept_nodes.append({
            "id": "c3",
            "label": f"Final Solution & Interpretation ({c3_label})",
            "category": "Conclusion & Accuracy",
            "weight": 0.25,
            "expected_terms": top_keywords[5:] if len(top_keywords) > 5 else ["Accuracy", "Units", "Calculation"]
        })

        # Concept Relational Edges (c1 -> c2 -> c3)
        concept_edges.append({
            "source": "c1",
            "target": "c2",
            "relationship": "Derives / Leads To",
            "description": "Fundamental principle establishes the mathematical formulation"
        })
        concept_edges.append({
            "source": "c2",
            "target": "c3",
            "relationship": "Evaluates To",
            "description": "Step-wise intermediate derivation yields final exact result and physical meaning"
        })

        return {
            "question_id": q_label,
            "model_solution_text": model_solution_text,
            "extracted_keywords": top_keywords if top_keywords else ["Core Theory", "Derivation", "Final Value"],
            "formulas_identified": clean_formulas,
            "concept_graph": {
                "nodes": concept_nodes,
                "edges": concept_edges,
                "total_nodes": len(concept_nodes)
            }
        }

    @classmethod
    def evaluate_against_concept_graph(
        cls,
        student_text: str,
        question_concept_profile: Dict[str, Any],
        max_marks: float = 10.0
    ) -> Dict[str, Any]:
        """
        Evaluates a student's answer text specifically against the Question's Concept Graph & Keywords
        extracted from the uploaded Answer Key PDF.
        """
        student_lower = student_text.lower()
        extracted_keywords = question_concept_profile.get("extracted_keywords", [])
        concept_graph = question_concept_profile.get("concept_graph", {})
        nodes = concept_graph.get("nodes", [])

        # 1. Keyword Checking
        matched_keywords = []
        missing_keywords = []

        for kw in extracted_keywords:
            kw_clean = kw.lower()
            if kw_clean in student_lower or any(part in student_lower for part in re.findall(r'[a-zA-Z0-9_\^]+', kw_clean) if len(part) > 2):
                matched_keywords.append(kw)
            else:
                missing_keywords.append(kw)

        keyword_ratio = len(matched_keywords) / max(1, len(extracted_keywords))

        # 2. Concept Graph Node Verification
        node_scores = []
        covered_nodes = []
        missing_nodes = []
        deductions = []

        for node in nodes:
            node_id = node.get("id")
            node_label = node.get("label")
            node_weight = node.get("weight", 0.33)
            expected_terms = node.get("expected_terms", [])
            node_max_marks = round(max_marks * node_weight, 1)

            # Check if any expected term for this node is present in student text
            matched_node_terms = [
                t for t in expected_terms
                if t.lower() in student_lower or any(part in student_lower for part in re.findall(r'[a-zA-Z0-9_\^]+', t.lower()) if len(part) > 1)
            ]
            node_term_ratio = len(matched_node_terms) / max(1, len(expected_terms))

            if node_term_ratio >= 0.25 or len(matched_node_terms) >= 1:
                awarded = node_max_marks
                covered_nodes.append(node_label)
            elif node_term_ratio > 0:
                awarded = round(node_max_marks * 0.7, 1)
                covered_nodes.append(f"{node_label} (Partial)")
                deductions.append({
                    "marks_lost": round(node_max_marks - awarded, 1),
                    "reason": f"Partial conceptual explanation for '{node_label}'. Expected concepts from Answer Key: {', '.join(expected_terms)}.",
                    "criterion": node.get("category", "Concept Node")
                })
            else:
                awarded = 0.0
                missing_nodes.append(node_label)
                deductions.append({
                    "marks_lost": node_max_marks,
                    "reason": f"Omitted concept node '{node_label}' required by Answer Key marking scheme.",
                    "criterion": node.get("category", "Concept Node")
                })

            node_scores.append(awarded)

        awarded_total = min(max_marks, sum(node_scores))
        if len(missing_keywords) > len(extracted_keywords) * 0.6 and len(deductions) == 0:
            penalty = round(max_marks * 0.2, 1)
            awarded_total = max(0.0, awarded_total - penalty)
            deductions.append({
                "marks_lost": penalty,
                "reason": f"Missing critical technical keywords from Answer Key: {', '.join(missing_keywords[:4])}.",
                "criterion": "Keyword Completeness"
            })

        awarded_total = round(awarded_total, 1)

        strengths = []
        if matched_keywords:
            strengths.append(f"Successfully incorporated Answer Key keywords: {', '.join(matched_keywords[:4])}")
        if covered_nodes:
            strengths.append(f"Verified concept graph coverage: {len(covered_nodes)}/{len(nodes)} core nodes")

        return {
            "awarded_marks": awarded_total,
            "max_marks": max_marks,
            "keyword_match_percentage": round(keyword_ratio * 100, 1),
            "matched_keywords": matched_keywords,
            "missing_keywords": missing_keywords,
            "concept_graph_coverage_percentage": round((len(covered_nodes) / max(1, len(nodes))) * 100, 1),
            "covered_concept_nodes": covered_nodes,
            "missing_concept_nodes": missing_nodes,
            "deductions": deductions,
            "strengths": strengths
        }

    @classmethod
    def _generate_fallback_key(cls, total_questions: int) -> List[Dict[str, Any]]:
        """Fallback when raw text cannot be parsed."""
        results = []
        for i in range(1, total_questions + 1):
            results.append(cls._build_question_concept_profile(f"Q{i}", f"Standard derivation and concept model answer for Question {i}."))
        return results
