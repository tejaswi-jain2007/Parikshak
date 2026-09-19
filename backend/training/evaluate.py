from typing import List, Tuple, Dict, Any

def levenshtein_distance(seq1: List[Any], seq2: List[Any]) -> int:
    """Computes Levenshtein edit distance (insertions, deletions, substitutions)."""
    m, n = len(seq1), len(seq2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    
    for i in range(m + 1):
        dp[i][0] = i
    for j in range(n + 1):
        dp[0][j] = j
        
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if seq1[i - 1] == seq2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
            else:
                dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])
                
    return dp[m][n]


def calculate_cer(reference: str, hypothesis: str) -> float:
    """Calculates Character Error Rate (CER = distance / len(ref))."""
    ref_chars = list(reference.strip())
    hyp_chars = list(hypothesis.strip())
    if not ref_chars:
        return 0.0 if not hyp_chars else 1.0
    dist = levenshtein_distance(ref_chars, hyp_chars)
    return min(1.0, dist / len(ref_chars))


def calculate_wer(reference: str, hypothesis: str) -> float:
    """Calculates Word Error Rate (WER = distance / len(ref_words))."""
    ref_words = reference.strip().split()
    hyp_words = hypothesis.strip().split()
    if not ref_words:
        return 0.0 if not hyp_words else 1.0
    dist = levenshtein_distance(ref_words, hyp_words)
    return min(1.0, dist / len(ref_words))


def evaluate_model_on_split(
    predictions_with_gt: List[Tuple[str, str, str]]
) -> Dict[str, Any]:
    """
    Evaluates dataset predictions grouped by split (TRAIN, VAL, TEST):
    predictions_with_gt: List of (ground_truth, hypothesis, split_type)
    """
    split_metrics = {
        "TRAIN": {"cer": [], "wer": []},
        "VAL": {"cer": [], "wer": []},
        "TEST": {"cer": [], "wer": []},
    }
    
    for gt, hyp, split in predictions_with_gt:
        if split in split_metrics:
            cer = calculate_cer(gt, hyp)
            wer = calculate_wer(gt, hyp)
            split_metrics[split]["cer"].append(cer)
            split_metrics[split]["wer"].append(wer)
            
    summary = {}
    for split, data in split_metrics.items():
        avg_cer = sum(data["cer"]) / len(data["cer"]) if data["cer"] else 0.0
        avg_wer = sum(data["wer"]) / len(data["wer"]) if data["wer"] else 0.0
        summary[split] = {
            "sample_count": len(data["cer"]),
            "average_cer": round(avg_cer, 4),
            "average_wer": round(avg_wer, 4),
            "accuracy_pct": round((1.0 - avg_cer) * 100, 2)
        }
        
    return summary
