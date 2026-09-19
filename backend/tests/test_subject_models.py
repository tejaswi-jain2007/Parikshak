import pytest
from ai.agents.subject_models import (
    SubjectModelRouter,
    MathEvaluationModel,
    ScienceEvaluationModel,
    SocialScienceEvaluationModel,
    EnglishEvaluationModel,
    HindiEvaluationModel,
    ComputerScienceModel
)

def test_math_model():
    text = "Find derivative: f(x) = x^2 + 5x. f'(x) = 2x + 5. Substitution gives at x=2, result is 9."
    rubric = [
        {"name": "Formula", "marks": 2.0},
        {"name": "Calculation", "marks": 2.0},
        {"name": "Final Result", "marks": 1.0}
    ]
    res = MathEvaluationModel.evaluate(text, rubric, academic_level="Class 12")
    assert res["model_type"] == "MATHEMATICS_AI_MODEL"
    assert res["recommended_marks"] > 3.0
    assert len(res["evidence"]) == 3

def test_math_long_proof():
    long_text = """
    Theorem: Prove that the derivative of f(x) = x^3 - 3x^2 + 2x is 3x^2 - 6x + 2.
    Proof:
    Let f(x) = x^3 - 3x^2 + 2x.
    Applying power rule of differentiation d/dx(x^n) = n*x^(n-1):
    f'(x) = d/dx(x^3) - 3*d/dx(x^2) + 2*d/dx(x)
    => f'(x) = 3x^2 - 3(2x) + 2(1)
    => f'(x) = 3x^2 - 6x + 2.
    Substituting critical point x = 1:
    f'(1) = 3(1)^2 - 6(1) + 2 = 3 - 6 + 2 = -1.
    Therefore, the derivative is verified. Hence proved.
    """
    rubric = [
        {"name": "Base Formula & Premise", "marks": 2.0},
        {"name": "Step-wise Derivation / Working", "marks": 4.0},
        {"name": "Proof Verification", "marks": 2.0},
        {"name": "Final Accuracy", "marks": 2.0}
    ]
    res = MathEvaluationModel.evaluate(long_text, rubric, academic_level="Class 12")
    assert res["recommended_marks"] >= 8.0
    assert res["domain_insights"]["answer_type"] == "LONG_ANSWER"
    assert res["domain_insights"]["steps_detected"] >= 3

def test_science_model():
    text = "Kinetic energy formula KE = 1/2 * m * v^2. For m = 10 kg, v = 4 m/s, KE = 80 Joules (J)."
    rubric = [
        {"name": "Formula", "marks": 2.0},
        {"name": "Calculation", "marks": 2.0},
        {"name": "SI Unit", "marks": 1.0}
    ]
    res = ScienceEvaluationModel.evaluate(text, rubric, academic_level="B.Sc Physics")
    assert res["model_type"] == "SCIENCE_AI_MODEL"
    assert res["recommended_marks"] == 5.0
    assert "J" in res["domain_insights"]["detected_units"] or "Joules" in text

def test_science_long_answer():
    long_text = """
    Principle of Conservation of Mechanical Energy in a Simple Pendulum:
    
    When a pendulum bob of mass m is released from maximum displacement, the total mechanical energy is conserved in the absence of air resistance.
    
    At extreme position A (height h):
    Potential energy PE = m * g * h.
    Kinetic energy KE = 0.
    Total Energy E_total = m * g * h.
    
    At mean equilibrium position B (h = 0):
    PE = 0.
    Velocity v = sqrt(2*g*h).
    KE = 1/2 * m * v^2 = 1/2 * m * (2*g*h) = m * g * h Joules (J).
    Total Energy E_total = m * g * h.
    
    Conclusion:
    Energy continuously transforms between kinetic and potential forms while total energy remains constant (Joules).
    """
    rubric = [
        {"name": "Core Scientific Law", "marks": 3.0},
        {"name": "Step-wise Mathematical Formula", "marks": 3.0},
        {"name": "Quantitative Substitution & Mechanism", "marks": 3.0},
        {"name": "SI Units & Dimensional Accuracy", "marks": 1.0}
    ]
    res = ScienceEvaluationModel.evaluate(long_text, rubric, academic_level="Class 12")
    assert res["recommended_marks"] >= 8.5
    assert res["domain_insights"]["answer_type"] == "LONG_ANSWER"

def test_social_science_model():
    text = "The French Revolution of 1789 began due to economic inequality and taxation on the Third Estate. Consequently, the feudal system was abolished."
    rubric = [
        {"name": "Background", "marks": 2.0},
        {"name": "Chronology / Facts", "marks": 2.0},
        {"name": "Socio-Economic Impact", "marks": 1.0}
    ]
    res = SocialScienceEvaluationModel.evaluate(text, rubric, academic_level="Class 10")
    assert res["model_type"] == "SOCIAL_SCIENCE_AI_MODEL"
    assert res["recommended_marks"] >= 4.0

def test_social_science_long_essay():
    essay = """
    Title: The Socio-Economic Causes and Consequences of the Non-Cooperation Movement (1920-1922).
    
    1. Background and Causes:
    The movement was launched in 1920 under Mahatma Gandhi following the oppressive Rowlatt Act of 1919 and the Jallianwala Bagh massacre. Economic distress after World War I further triggered widespread discontent across peasant communities.
    
    2. Chronological Spread and Dimensions:
    - Surrender of colonial titles and honors.
    - Boycott of foreign cloth, courts, and government schools.
    - Promotion of Swadeshi handloom khadi and national education institutions.
    
    3. Socio-Economic Consequences:
    Import of foreign cloth halved between 1920 and 1921. Indian textile mills and handlooms boomed, creating a unified national identity.
    
    4. Conclusion:
    Although suspended after the Chauri Chaura incident in 1922, the movement laid the institutional foundation for mass mobilization and ultimate constitutional democracy.
    """
    rubric = [
        {"name": "Historical Background & Causes", "marks": 3.0},
        {"name": "Chronological Timeline & Key Events", "marks": 3.0},
        {"name": "Socio-Economic Impact & Analysis", "marks": 3.0},
        {"name": "Conclusion & Synthesis", "marks": 1.0}
    ]
    res = SocialScienceEvaluationModel.evaluate(essay, rubric, academic_level="Class 12")
    assert res["recommended_marks"] >= 8.5
    assert res["domain_insights"]["argument_structure"] == "Structured & Multi-point"

def test_english_model():
    text = "The poet explores the transient nature of human existence through profound metaphorical imagery and sophisticated lexical contrasts."
    rubric = [
        {"name": "Grammar & Syntax", "marks": 2.0},
        {"name": "Lexical Vocabulary", "marks": 2.0},
        {"name": "Thematic Content", "marks": 1.0}
    ]
    res = EnglishEvaluationModel.evaluate(text, rubric, academic_level="Class 12")
    assert res["model_type"] == "ENGLISH_LITERATURE_AI_MODEL"
    assert res["recommended_marks"] >= 4.0

def test_english_long_essay():
    essay = """
    Critical Analysis of Robert Frost's 'Stopping by Woods on a Snowy Evening':
    
    In this celebrated lyric, the speaker pauses by a secluded woodland on the darkest evening of the year. The serene stillness of falling snow creates a mesmerizing contemplative atmosphere, juxtaposing natural tranquility against the burdens of human civilization.
    
    The imagery operates on multiple symbolic layers. The woods represent solace and contemplative retreat, while the dark frozen lake mirrors existential solitude. The little horse shaking his harness bells acts as a poignant reality check, grounding the speaker in temporal reality.
    
    The famous concluding quatrain—'The woods are lovely, dark and deep, / But I have promises to keep, / And miles to go before I sleep'—resolves the internal conflict between aesthetic retreat and moral responsibility. The repetition of the final line underscores the inexorable journey of life, duty, and mortality.
    """
    rubric = [
        {"name": "Grammar, Syntax & Concord", "marks": 2.0},
        {"name": "Lexical Diversity & Literary Tone", "marks": 3.0},
        {"name": "Thematic Depth & Textual Analysis", "marks": 3.0},
        {"name": "Paragraph Coherence & Structure", "marks": 2.0}
    ]
    res = EnglishEvaluationModel.evaluate(essay, rubric, academic_level="Class 12")
    assert res["recommended_marks"] >= 8.5
    assert res["domain_insights"]["answer_type"] == "LONG_ANSWER"
    assert res["domain_insights"]["paragraphs_detected"] >= 3

def test_hindi_model():
    text = "कवि कबीरदास जी ने अपने दोहे में बाह्य आडंबरों का विरोध करते हुए अंतःकरण की शुद्धि और ईश्वर के प्रति सच्चे प्रेम का संदेश दिया है।"
    rubric = [
        {"name": "भावार्थ एवं केंद्रीय भाव", "marks": 2.0},
        {"name": "व्याकरण एवं शुद्ध वर्तनी", "marks": 2.0},
        {"name": "शिल्प सौंदर्य", "marks": 1.0}
    ]
    res = HindiEvaluationModel.evaluate(text, rubric, academic_level="Class 12")
    assert res["model_type"] == "HINDI_LANGUAGE_AI_MODEL"
    assert res["recommended_marks"] >= 4.0

def test_hindi_long_nibandh():
    nibandh = """
    निबंध: पर्यावरण संरक्षण और हमारा दायित्व
    
    प्रस्तावना:
    प्रकृति और मानव का संबंध आदिकाल से अत्यंत घनिष्ठ रहा है। किंतु आधुनिक युग में अनियंत्रित औद्योगिकीकरण और वृक्षों के निरंतर कटान से हमारा पर्यावरण गंभीर संकट में आ गया है।
    
    मुख्य समस्याएँ एवं प्रभाव:
    वायु, जल और मृदा प्रदूषण के कारण वैश्विक तापमान (ग्लोबल वॉर्मिंग) में अभूतपूर्व वृद्धि हो रही है। समय पर वर्षा न होना, ग्लेशियरों का पिघलना और नवीन बीमारियों का प्रसार इसी असंतुलन का परिणाम है।
    
    संरक्षण के उपाय:
    हमें 'वृक्षारोपण' को जन-आंदोलन बनाना होगा। प्लास्टिक का उपयोग समाप्त कर नवीकरणीय सौर ऊर्जा को अपनाना अत्यंत आवश्यक है।
    
    उपसंहार:
    यदि हम आज सचेत नहीं हुए तो आने वाली पीढ़ियों के लिए पृथ्वी रहने योग्य नहीं बचेगी। अतः प्रकृति का संरक्षण ही जीवन का संरक्षण है।
    """
    rubric = [
        {"name": "भावार्थ एवं विचार", "marks": 3.0},
        {"name": "व्याकरण एवं शुद्ध वर्तनी", "marks": 3.0},
        {"name": "भाषा-शैली एवं शब्दावली", "marks": 2.0},
        {"name": "निबंध प्रारूप एवं संरचना", "marks": 2.0}
    ]
    res = HindiEvaluationModel.evaluate(nibandh, rubric, academic_level="Class 12")
    assert res["recommended_marks"] >= 8.5
    assert res["domain_insights"]["answer_type"] == "LONG_ANSWER"

def test_router_dispatch():
    evaluator = SubjectModelRouter.get_evaluator("Computer Science")
    assert evaluator == ComputerScienceModel

    evaluator_hindi = SubjectModelRouter.get_evaluator("Hindi")
    assert evaluator_hindi == HindiEvaluationModel

    evaluator_math = SubjectModelRouter.get_evaluator("Mathematics")
    assert evaluator_math == MathEvaluationModel

    name = SubjectModelRouter.get_model_display_name("English Core")
    assert "English" in name

def test_concept_graph_extractor():
    from ai.nlp.concept_graph_extractor import ConceptGraphExtractor
    raw_key = """
    Q1. Newton's Second Law of Motion states that force equals rate of change of momentum.
    Formula: F = dp/dt = m*a. Hence acceleration a = F/m with SI unit N (Newtons).

    Q2. Damped Harmonic Oscillator differential equation:
    m*(d^2x/dt^2) + b*(dx/dt) + k*x = 0.
    """
    sections = ConceptGraphExtractor.parse_answer_key_text(raw_key, total_questions=2)
    assert len(sections) >= 2
    assert "Newton" in sections[0]["extracted_keywords"] or "Force" in sections[0]["extracted_keywords"]
    assert len(sections[0]["concept_graph"]["nodes"]) >= 2

    # Test student evaluation against concept graph
    student_text = "According to Newton's Second Law, Force is rate of change of momentum F = m*a. For mass 10kg and force 50N, a = 5 m/s^2 (N)."
    eval_out = ConceptGraphExtractor.evaluate_against_concept_graph(
        student_text=student_text,
        question_concept_profile=sections[0],
        max_marks=10.0
    )
    assert eval_out["awarded_marks"] >= 8.0
    assert eval_out["keyword_match_percentage"] > 40.0
    assert len(eval_out["covered_concept_nodes"]) >= 2
    
    eval_cs = SubjectModelRouter.get_evaluator("Computer Science & Data Structures")
    assert eval_cs == ComputerScienceModel


def test_grammar_and_spelling_engine():
    from ai.verification.grammar_spelling_engine import GrammarAndSpellingEngine
    
    # 1. Test Spelling Error Detection
    bad_spelling_text = "The poet definately explores the enviroment and recieved an oppurtunity to write grammer."
    res = GrammarAndSpellingEngine.analyze_text(bad_spelling_text, subject="English")
    assert res["spelling_error_count"] >= 3
    misspelled_words = [e["misspelled"].lower() for e in res["spelling_errors"]]
    assert "definately" in misspelled_words
    assert "enviroment" in misspelled_words
    assert "grammer" in misspelled_words
    assert res["spelling_penalty"] > 0.0

    # 2. Test Grammar & Concord Error Detection
    bad_grammar_text = "They is very happy and the student have wrote a honest review. He does not works properly."
    res_g = GrammarAndSpellingEngine.analyze_text(bad_grammar_text, subject="English")
    assert res_g["grammar_error_count"] >= 2
    assert res_g["grammar_penalty"] > 0.0

    # 3. Test Wrong Answer / Contradiction Detection
    contradiction_text = "In Newton's Second Law of Motion, force is always zero and mass is not related."
    acc = GrammarAndSpellingEngine.verify_answer_accuracy(contradiction_text, "State Newton's Second Law of Motion", max_marks=5.0)
    assert acc["is_correct"] is False
    assert acc["verdict"] == "INCORRECT_CONTRADICTORY"
    assert acc["awarded_marks"] < 3.0

    # 4. Test English Evaluation Model with errors
    flawed_text = "The speaker are looking at the dark woods. He definately think that grammer is not good."
    rubric = [
        {"name": "Grammar & Syntax", "marks": 2.0},
        {"name": "Vocabulary & Spelling", "marks": 2.0},
        {"name": "Content & Theme", "marks": 1.0}
    ]
    model_eval = EnglishEvaluationModel.evaluate(flawed_text, rubric, academic_level="Class 12")
    # Marks should be deducted for grammar and spelling
    assert model_eval["recommended_marks"] < 5.0
    assert len(model_eval["domain_insights"]["spelling_errors"]) > 0
    assert len(model_eval["domain_insights"]["grammar_errors"]) > 0

    # 5. Test Common Indian/CBSE Student Misspellings
    cbse_student_text = "The studant has writen an answear with poor grammer and becoz he lacks knowlege the techer gave less marks."
    res_cbse = GrammarAndSpellingEngine.analyze_text(cbse_student_text, subject="English")
    cbse_misspelled = [e["misspelled"].lower() for e in res_cbse["spelling_errors"]]
    assert "studant" in cbse_misspelled
    assert "writen" in cbse_misspelled
    assert "answear" in cbse_misspelled
    assert "becoz" in cbse_misspelled
    assert "techer" in cbse_misspelled
    assert "knowlege" in cbse_misspelled
    assert res_cbse["spelling_penalty"] == 3.0
