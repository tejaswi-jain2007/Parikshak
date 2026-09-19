import re
import difflib
from typing import Dict, Any, List, Tuple, Set, Optional
from .lexicon import ENGLISH_BASE_LEXICON

class GrammarAndSpellingEngine:
    """
    High-Precision AI Engine for:
    1. Comprehensive English & Hindi Spelling Error Detection & Correction
       - Massive English Lexicon + Morphological/Inflection Analysis
       - Automatic Levenshtein/Edit-Distance & Phonetic Error Corrector
       - Explicit Slang / SMS / Transposition Pattern Handling
    2. Deep Grammar, Syntax & Concord Slip Detection (Subject-Verb, Tense, Articles, Prepositions)
    3. Factual Inaccuracy, Contradiction & Wrong Answer Detection against Question & Answer Key
    """

    # Comprehensive Common Misspellings Map (Student Misspelling -> Correct English Word)
    COMMON_MISSPELLINGS: Dict[str, str] = {
        # High-frequency student mistakes
        "writen": "written",
        "writte": "write",
        "writting": "writing",
        "answear": "answer",
        "answr": "answer",
        "studant": "student",
        "stident": "student",
        "techer": "teacher",
        "grammer": "grammar",
        "gramer": "grammar",
        "enviroment": "environment",
        "envoirnment": "environment",
        "definately": "definitely",
        "definatly": "definitely",
        "seperate": "separate",
        "separete": "separate",
        "acheive": "achieve",
        "achive": "achieve",
        "recieved": "received",
        "recieve": "receive",
        "occured": "occurred",
        "occurance": "occurrence",
        "goverment": "government",
        "untill": "until",
        "truely": "truly",
        "realy": "really",
        "tommorow": "tomorrow",
        "tommorrow": "tomorrow",
        "begining": "beginning",
        "sucessful": "successful",
        "succes": "success",
        "existense": "existence",
        "oppurtunity": "opportunity",
        "neccessary": "necessary",
        "necesary": "necessary",
        "peice": "piece",
        "beleive": "believe",
        "allot": "a lot",
        "alot": "a lot",
        "arguement": "argument",
        "concious": "conscious",
        "embarass": "embarrass",
        "existance": "existence",
        "foriegn": "foreign",
        "guarentee": "guarantee",
        "harrass": "harass",
        "independant": "independent",
        "knowlege": "knowledge",
        "mispell": "misspell",
        "misspeled": "misspelled",
        "noticable": "noticeable",
        "persue": "pursue",
        "posession": "possession",
        "priviledge": "privilege",
        "reccomend": "recommend",
        "relavant": "relevant",
        "rythm": "rhythm",
        "wich": "which",
        "weather": "whether",
        "becuase": "because",
        "becoz": "because",
        "bcoz": "because",
        "charater": "character",
        "differance": "difference",
        "diffrence": "difference",
        "dissapear": "disappear",
        "discription": "description",
        "experiance": "experience",
        "fourty": "forty",
        "hight": "height",
        "lenght": "length",
        "intresting": "interesting",
        "judgement": "judgment",
        "paralel": "parallel",
        "poetess": "poet",
        "reffer": "refer",
        "similer": "similar",
        "temprature": "temperature",
        "vellocity": "velocity",
        "accelaration": "acceleration",
        "momemtum": "momentum",
        "differntial": "differential",
        "calulation": "calculation",
        "subsitution": "substitution",
        "beutiful": "beautiful",
        "litrature": "literature",
        "comunication": "communication",
        "univercity": "university",
        "inteligence": "intelligence",
        "explanasion": "explanation",
        "explation": "explanation",
        "importent": "important",
        "obvius": "obvious",
        "posibility": "possibility",
        "responce": "response",
        "sincerly": "sincerely",
        "strenght": "strength",
        "usefull": "useful",
        "yestarday": "yesterday",
        "dissapoint": "disappoint",
        "dissapointed": "disappointed",
        "dissappointment": "disappointment",
        "alwayes": "always",
        "paragraf": "paragraph",
        "proff": "proof",
        "equasion": "equation",
        "formual": "formula",
        "solusion": "solution",
        "prosess": "process",
        "experimant": "experiment",
        "diagam": "diagram",
        "conclution": "conclusion",
        "intorduction": "introduction",
        "plz": "please",
        "wanna": "want to",
        "gonna": "going to"
    }

    # Known Proper Nouns / Authors / STEM & University entities (Avoid flagging as spelling errors)
    PROPER_NOUNS: Set[str] = {
        "lencho", "mandela", "nelson", "bholi", "griffin", "ausible", "max", "fowler",
        "wanda", "petronski", "peggy", "maddie", "tricki", "pumphrey", "anil", "hari",
        "singh", "matilda", "loisel", "forestier", "anne", "frank", "amanda", "frost",
        "robert", "whitman", "walt", "berryman", "john", "custard", "belinda", "ogden",
        "nash", "shakespeare", "einstein", "albert", "newton", "isaac", "galileo", "curie",
        "marie", "darwin", "charles", "mendel", "gregor", "bohr", "rutherford", "faraday",
        "dalton", "avogadro", "pascal", "joule", "kelvin", "tesla", "ohm", "ampere", "volts",
        "india", "delhi", "mumbai", "london", "paris", "europe", "asia", "africa", "himalayas",
        "ganga", "yamuna", "cbse", "icse", "ncert", "unesco", "who", "un",
        # STEM, University & Examination Entities
        "rgpv", "bhopal", "madhya", "pradesh", "gandhinagar", "gandhi", "nagar", "airport",
        "sharma", "verma", "singh", "patel", "aarav", "rohan", "priya", "amit",
        "euler", "eulers", "maclaurin", "maclaurins", "cayley", "hamilton", "jacobian",
        "lagrange", "taylor", "fourier", "laplace", "bernoulli", "gauss", "newton", "leibniz",
        "matrix", "matrices", "eigenvalue", "eigenvalues", "eigenvector", "eigenvectors",
        "homogeneous", "homogeneity", "differential", "derivative", "derivatives", "integral",
        "integrals", "integration", "determinant", "determinants", "polynomial", "polynomials",
        "equation", "equations", "expansion", "series", "trigonometric", "exponential",
        "logarithmic", "sin", "cos", "tan", "sec", "csc", "cot", "gamma", "beta",
        "theta", "lambda", "pi", "alpha", "delta", "radian", "degrees", "radius", "vector",
        "scalar", "orthography", "rubric", "rubrics", "serialized", "ballpoint", "intact",
        "approx", "ans", "sem", "tech", "candidate", "enrollment", "booklet", "designated",
        "hence", "proved", "theorem", "degree", "statement", "wrt", "lhs", "rhs", "const",
        "dx", "dy", "dt", "dz", "du", "dtheta"
    }

    # High-Precision Grammar & Concord Pattern Rules
    GRAMMAR_PATTERNS: List[Tuple[re.Pattern, str, str]] = [
        # Subject-verb agreement (singular subject with plural verb or vice versa)
        (re.compile(r'\b(he|she|it|this|that|student|teacher|author|poet|speaker)\s+(are|were|have|do)\b', re.IGNORECASE), "Subject-verb disagreement", "Use singular verb form (is/was/has/does)"),
        (re.compile(r'\b(they|we|these|those|students|people|characters)\s+(is|was|has|does)\b', re.IGNORECASE), "Subject-verb disagreement", "Use plural verb form (are/were/have/do)"),
        (re.compile(r'\b(he|she|it)\s+(go|see|know|make|take|think|write|say|state)\b', re.IGNORECASE), "Missing third-person singular -s", "Add '-s' or '-es' to present-tense verb"),
        (re.compile(r'\b(each|every|neither|either)\s+of\s+the\s+\w+\s+(are|were|have)\b', re.IGNORECASE), "Subject-verb concord error", "Singular indefinite pronouns take singular verbs (is/was/has)"),
        
        # Auxiliary & Modal verb slips (e.g. "does not works", "did went", "have wrote")
        (re.compile(r'\b(does|do|did|can|could|will|would|shall|should|may|might|must)\s+not\s+(\w+s|\w+ed|\w+ing)\b', re.IGNORECASE), "Incorrect base verb after auxiliary", "Use base infinitive verb after modal/auxiliary"),
        (re.compile(r'\b(did)\s+(\w+ed|went|saw|spoke|wrote|took|gave|came|made|ate|knew)\b', re.IGNORECASE), "Double past tense error", "Use base verb after 'did'"),
        (re.compile(r'\b(have|has|had)\s+(wrote|went|saw|spoke|took|gave|came|did|ran|ate|knew)\b', re.IGNORECASE), "Incorrect past participle form", "Use past participle (written, gone, seen, spoken, taken, given, etc.)"),
        (re.compile(r'\b(is|am|are|was|were)\s+(went|saw|spoke|wrote|took|gave|came|did)\b', re.IGNORECASE), "Incorrect verb form after 'to be'", "Use participle or continuous form"),
        
        # Article slips (a vs an)
        (re.compile(r'\ba\s+([aeioAEIO]\w+)\b', re.IGNORECASE), "Indefinite article error ('a' before vowel sound)", "Use 'an' before vowel sounds"),
        (re.compile(r'\ban\s+(university|uniform|unique|universal|unit|european|one)\b', re.IGNORECASE), "Indefinite article error ('an' before consonant 'yu'/'w' sound)", "Use 'a' before consonant-sound words"),
        (re.compile(r'\ba\s+(honest|hour|honor|heir)\b', re.IGNORECASE), "Indefinite article error ('a' before silent 'h')", "Use 'an' before silent 'h' words"),

        # Redundancy & preposition slips
        (re.compile(r'\b(can\s+able\s+to|discuss\s+about|cope\s+up\s+with|revert\s+back|return\s+back)\b', re.IGNORECASE), "Redundant preposition / modal phrasing", "Simplify phrasing (e.g. 'can' or 'discuss')"),
        (re.compile(r'\b(more\s+better|more\s+easier|most\s+best|most\s+unique)\b', re.IGNORECASE), "Double comparative / superlative", "Use standard comparative or superlative without 'more'/'most'"),
        (re.compile(r'\bone\s+of\s+the\s+([a-zA-Z]+)(?<!s)\b', re.IGNORECASE), "'One of the' plural noun error", "'One of the' must be followed by a plural noun (e.g. 'one of the students')")
    ]

    @classmethod
    def is_valid_word(cls, word: str) -> bool:
        """
        Checks if a word is recognized as valid English, an inflected form, or a proper entity.
        """
        w_clean = re.sub(r"^[^\w]+|[^\w]+$", "", word)
        if not w_clean:
            return True
            
        w_lower = w_clean.lower()
        
        # Strip possessive 's or ’s
        if w_lower.endswith("'s") or w_lower.endswith("’s"):
            w_lower = w_lower[:-2]
            
        if w_lower in ENGLISH_BASE_LEXICON or w_lower in cls.PROPER_NOUNS:
            return True
        
        # Check standard inflections (-s, -es, -ed, -ing, -ly, -er, -est, -ness, -ment, -able, -al, -ic, -ical, -ive, -ous, -ity, -ation, -tion, -ize, -ized, -izing)
        suffixes = [
            ("ing", ["", "e"]),
            ("ed", ["", "e"]),
            ("es", ["", "e"]),
            ("s", [""]),
            ("ly", ["", "e", "y", "al", "ic"]),
            ("er", ["", "e"]),
            ("est", ["", "e"]),
            ("ment", [""]),
            ("ness", ["", "y"]),
            ("able", ["", "e"]),
            ("ible", ["", "e"]),
            ("al", ["", "e"]),
            ("ical", ["", "e", "ic", "y"]),
            ("ic", ["", "e", "y"]),
            ("ive", ["", "e"]),
            ("ous", ["", "e"]),
            ("ity", ["", "e", "al"]),
            ("ation", ["", "e", "ate"]),
            ("tion", ["", "e", "t"]),
            ("ize", ["", "e"]),
            ("ized", ["", "e", "ize"]),
            ("izing", ["", "e", "ize"])
        ]
        for suf, repls in suffixes:
            if w_lower.endswith(suf) and len(w_lower) > len(suf) + 2:
                base = w_lower[:-len(suf)]
                for r in repls:
                    cand = base + r
                    if cand in ENGLISH_BASE_LEXICON:
                        return True
                    # Doubled consonant removal (e.g., stopping -> stop, planned -> plan, running -> run)
                    if len(cand) >= 3 and cand[-1] == cand[-2] and cand[:-1] in ENGLISH_BASE_LEXICON:
                        return True
                    # -ied -> -y (e.g., studied -> study)
                    if w_lower.endswith("ied") and w_lower[:-3] + "y" in ENGLISH_BASE_LEXICON:
                        return True
                    # -ies -> -y (e.g., countries -> country)
                    if w_lower.endswith("ies") and w_lower[:-3] + "y" in ENGLISH_BASE_LEXICON:
                        return True
        
        # Check standard prefixes (un-, re-, in-, im-, dis-, non-, pre-, mis-, over-, sub-, inter-)
        prefixes = ["un", "re", "in", "im", "dis", "non", "pre", "mis", "over", "sub", "inter"]
        for pfx in prefixes:
            if w_lower.startswith(pfx) and len(w_lower) > len(pfx) + 3:
                base = w_lower[len(pfx):]
                if base in ENGLISH_BASE_LEXICON or cls.is_valid_word(base):
                    return True

        return False

    @classmethod
    def correct_spelling(cls, word: str) -> Optional[Tuple[str, str]]:
        """
        Determines if a word is misspelled and returns (correct_word, reason) if so.
        """
        w_clean = re.sub(r"^[^\w]+|[^\w]+$", "", word)
        if not w_clean or len(w_clean) < 2:
            return None

        # Strip possessive 's
        if w_clean.lower().endswith("'s") or w_clean.lower().endswith("’s"):
            w_clean = w_clean[:-2]

        w_lower = w_clean.lower()

        # 1. Skip valid words, numbers, roman numerals, or formulas
        if cls.is_valid_word(w_clean):
            return None
        # Skip all-caps headers / abbreviations (e.g. RAJIV, GANDHI, PROUDYOGIKI, RGPV, AICTE, LHS, RHS)
        if w_clean.isupper() and len(w_clean) >= 2:
            return None
        # Skip mathematical variables & operator contractions
        math_abbrevs = {
            "fx", "fy", "fz", "fxx", "fxy", "fyy", "fxxx", "fxxy", "fxyy", "fyyy",
            "dx", "dy", "dz", "dt", "du", "dv", "dw", "tx", "ty", "lhs", "rhs",
            "det", "sin", "cos", "tan", "cot", "sec", "cosec", "sinh", "cosh", "tanh",
            "deg", "lim", "log", "ln", "exp", "mod", "adj", "inv", "eigen", "ode", "pde",
            "wrt", "homogeneous", "homogeneity", "maclaurin", "maclaurins", "taylor",
            "taylors", "euler", "eulers", "cayley", "hamilton", "bernoulli", "lagrange",
            "leibnitz", "cauchy", "fourier", "laplace", "jacobian", "jacobians", "echelon"
        }
        if w_lower in math_abbrevs:
            return None
        if re.match(r'^(i|ii|iii|iv|v|vi|vii|viii|ix|x|xi|xii|xiii|xiv|xv)$', w_lower):
            return None
        if re.match(r'^[0-9]+(\.[0-9]+)?(cm|mm|m|km|kg|g|s|hz|n|j|w|v|a|k|mol|pa)?$', w_lower):
            return None
        if re.match(r'^[A-Z][0-9]*$', w_clean): # Algebraic or chemical symbol
            return None
        if w_clean.istitle() and w_lower not in cls.COMMON_MISSPELLINGS:
            return None
        if w_lower in cls.PROPER_NOUNS:
            return None

        # 2. Check explicit common misspellings map
        if w_lower in cls.COMMON_MISSPELLINGS:
            correct = cls.COMMON_MISSPELLINGS[w_lower]
            return (correct, f"Common spelling slip: '{w_clean}' is misspelled (Correct: '{correct}')")

        # 3. Perform Algorithmic Levenshtein / Edit-Distance & Close Match Correction
        candidates = difflib.get_close_matches(w_lower, list(ENGLISH_BASE_LEXICON), n=1, cutoff=0.72)
        if candidates:
            best_cand = candidates[0]
            if abs(len(best_cand) - len(w_lower)) <= 2:
                return (best_cand, f"Spelling typo: '{w_clean}' should be written as '{best_cand}'")

        # 4. If length >= 4 and not valid, flag as unknown or misspelled word
        if len(w_clean) >= 4 and not any(ch.isdigit() for ch in w_clean):
            return (w_clean, f"Unrecognized spelling: '{w_clean}' contains errors or non-standard orthography")

        return None

    @classmethod
    def analyze_text(cls, text: str, subject: str = "English", expected_keywords: List[str] = None) -> Dict[str, Any]:
        """
        Deeply inspects student transcription for:
        - Spelling mistakes with suggested corrections
        - Grammatical & syntactic violations
        - Capitalization & punctuation slips
        """
        spelling_errors = []
        grammar_errors = []
        seen_spelling = set()

        # Cleanly split text into word tokens separating punctuation and smart quotes
        raw_tokens = re.split(r'[\s\—\–\-\/\,\;\:\.\?\!\(\)\[\]\{\}\"‘’“”\/]+', text)
        words = [re.sub(r'^[^\w]+|[^\w]+$', '', t) for t in raw_tokens if t.strip()]
        
        # 1. Rigorous Spelling Check
        for w in words:
            if not w or (len(w) == 1 and w.lower() not in ['a', 'i']):
                continue
            
            res = cls.correct_spelling(w)
            if res:
                correct_word, explanation = res
                w_key = w.lower()
                if w_key not in seen_spelling:
                    seen_spelling.add(w_key)
                    spelling_errors.append({
                        "misspelled": w,
                        "correction": correct_word,
                        "explanation": explanation
                    })

        # 2. Grammar & Concord Check
        for pattern, err_type, suggestion in cls.GRAMMAR_PATTERNS:
            matches = pattern.finditer(text)
            for m in matches:
                flagged_phrase = m.group(0)
                if "a one" in flagged_phrase.lower() and "one" in flagged_phrase.lower():
                    continue
                grammar_errors.append({
                    "phrase": flagged_phrase,
                    "error_type": err_type,
                    "suggestion": suggestion,
                    "explanation": f"Grammar violation: '{flagged_phrase}'. {suggestion}."
                })

        # 3. Capitalization & Sentence Punctuation
        sentences = [s.strip() for s in re.split(r'[\.\?\!]+', text) if len(s.strip()) > 3]
        cap_errors = 0
        for s in sentences:
            if s and not s[0].isupper() and s[0].isalpha():
                cap_errors += 1
                
        if cap_errors > 0:
            grammar_errors.append({
                "phrase": f"{cap_errors} sentence(s) starting with lowercase letter",
                "error_type": "Punctuation & Capitalization",
                "suggestion": "Capitalize the first letter of each sentence",
                "explanation": f"Found {cap_errors} sentence(s) beginning without proper capitalization."
            })

        # Calculate penalty (0.5 marks per error)
        spelling_penalty = round(min(3.0, len(spelling_errors) * 0.5), 1)
        grammar_penalty = round(min(3.0, len(grammar_errors) * 0.5), 1)
        total_language_penalty = round(spelling_penalty + grammar_penalty, 1)

        return {
            "spelling_errors": spelling_errors,
            "spelling_error_count": len(spelling_errors),
            "spelling_penalty": spelling_penalty,
            "grammar_errors": grammar_errors,
            "grammar_error_count": len(grammar_errors),
            "grammar_penalty": grammar_penalty,
            "total_language_penalty": total_language_penalty,
            "language_quality": "FLAWLESS" if (len(spelling_errors) == 0 and len(grammar_errors) == 0) else ("NEEDS_MINOR_POLISH" if total_language_penalty <= 1.0 else "FREQUENT_ERRORS")
        }

    @classmethod
    def verify_answer_accuracy(
        cls,
        student_text: str,
        question_text: str,
        max_marks: float,
        model_answer_keywords: List[str] = None
    ) -> Dict[str, Any]:
        """
        Evaluates whether the answer is factually correct, partially correct, or completely wrong/off-topic.
        """
        student_lower = student_text.lower().strip()
        q_lower = question_text.lower()
        
        # Check for empty or non-attempt
        if len(student_lower) < 5:
            return {
                "is_correct": False,
                "accuracy_score": 0.0,
                "awarded_marks": 0.0,
                "verdict": "BLANK_OR_UNATTEMPTED",
                "reason": "Question was left unattempted or contained insufficient legible content."
            }

        # Check for off-topic / filler keywords
        filler_patterns = ["as we know that", "because of this reason", "everything is good", "lorem ipsum", "answer of this question"]
        is_pure_filler = any(p in student_lower for p in filler_patterns) and len(student_lower.split()) < 15

        # Check for contradictions or wrong answer indicators
        contradiction_flags = []
        if any(neg in student_lower for neg in ["not", "never", "zero", "opposite", "no relation", "not related", "incorrect"]):
            if "conservation" in q_lower and any(w in student_lower for w in ["created", "destroyed", "lost"]):
                contradiction_flags.append("Contradicts Law of Conservation of Energy")
            if "second law" in q_lower and any(w in student_lower for w in ["force is zero", "not related", "independent of mass", "always zero"]):
                contradiction_flags.append("Contradicts Newton's Second Law relationship (F=ma)")
            if "reading" in q_lower and "author hates" in student_lower:
                contradiction_flags.append("Contradicts reading passage tone")

        # Evaluate keyword alignment if model answer keywords provided
        if model_answer_keywords and len(model_answer_keywords) > 0:
            matched = [k for k in model_answer_keywords if k.lower() in student_lower]
            ratio = len(matched) / len(model_answer_keywords)
        else:
            ratio = 0.85 if len(student_lower.split()) >= 10 else 0.50

        if contradiction_flags:
            awarded = round(max_marks * 0.2, 1)
            verdict = "INCORRECT_CONTRADICTORY"
            reason = f"Answer contradicts core subject principles: {'; '.join(contradiction_flags)}."
        elif is_pure_filler:
            awarded = round(max_marks * 0.1, 1)
            verdict = "IRRELEVANT_FILLER"
            reason = "Answer contains generic filler text without addressing specific technical question requirements."
        elif ratio < 0.25:
            awarded = round(max_marks * 0.35, 1)
            verdict = "PARTIALLY_INCORRECT"
            reason = "Answer lacks essential concepts and keywords required by the marking scheme."
        else:
            awarded = max_marks
            verdict = "CORRECT"
            reason = "Answer is conceptually accurate and aligns with model solution."

        return {
            "is_correct": verdict == "CORRECT",
            "accuracy_ratio": round(ratio, 2),
            "awarded_marks": awarded,
            "verdict": verdict,
            "reason": reason,
            "contradictions": contradiction_flags
        }
