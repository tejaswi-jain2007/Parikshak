// ============================================================
// Parikshak — Type Definitions
// ============================================================

export interface AnswerSheet {
  id: string;
  studentId: string;
  studentName: string;
  examId: string;
  fileName: string;
  fileType: 'jpg' | 'png' | 'pdf';
  uploadedAt: string;
  pageCount: number;
  questionsDetected: number;
  imageQuality: number;
  ocrConfidence: number;
  status: 'uploaded' | 'processing' | 'ai-ready' | 'evaluating' | 'evaluated' | 'review-required';
  thumbnailUrl?: string;
}

export interface Examination {
  id: string;
  code: string;
  name: string;
  subject: string;
  totalSheets: number;
  evaluatedSheets: number;
  totalMarks: number;
  averageScore: number;
  status: 'draft' | 'setup' | 'ready' | 'in-progress' | 'completed' | 'locked';
  createdAt: string;
  examType: string;
}

export interface RubricCriterion {
  id: string;
  questionNumber: string;
  criterion: string;
  maxMarks: number;
  description: string;
  expectedConcepts: string[];
  requiredSteps: string[];
  partialMarks: { marks: number; condition: string }[];
  acceptedAlternatives: string[];
  criticalErrors: string[];
  unitFormat: string;
}

export interface Rubric {
  id: string;
  examId: string;
  status: 'generating' | 'ready' | 'approved' | 'modified';
  criteria: RubricCriterion[];
  generatedAt: string;
  approvedAt?: string;
  approvedBy?: string;
}

export interface QuestionEvaluation {
  questionNumber: string;
  totalMarks: number;
  aiRecommendedMarks: number;
  confidence: number;
  interpretation: string;
  concepts: { name: string; status: 'correct' | 'incorrect' | 'partial' }[];
  reasoning: { step: string; status: 'correct' | 'incorrect' | 'partial'; detail: string }[];
  rubricBreakdown: { criterion: string; awarded: number; max: number }[];
  verification: {
    mathematical: boolean;
    rubricCompliance: boolean;
    agentAgreement: boolean;
  };
  explanations: string[];
  status: 'auto-evaluated' | 'review-required' | 'accepted' | 'modified' | 'rejected';
}

export interface EvaluationResult {
  id: string;
  answerSheetId: string;
  studentName: string;
  totalMarks: number;
  maxMarks: number;
  overallConfidence: number;
  questions: QuestionEvaluation[];
  status: 'evaluated' | 'review-required' | 'approved' | 'modified';
  evaluatedAt: string;
  confidenceBreakdown: {
    ocr: number;
    concept: number;
    reasoning: number;
    rubric: number;
    verifier: number;
  };
}

export interface PipelineStage {
  id: string;
  name: string;
  status: 'completed' | 'active' | 'pending' | 'error';
  progress?: number;
  detail?: string;
}

export interface Anomaly {
  id: string;
  type: 'evaluation' | 'integrity';
  examiner: string;
  question?: string;
  metric: string;
  actual: string;
  expected: string;
  risk: 'low' | 'medium' | 'high' | 'critical';
  confidence: number;
  explanation: string;
  status: 'detected' | 'investigating' | 'resolved' | 'dismissed';
  detectedAt: string;
}

export interface ModerationCase {
  id: string;
  caseNumber: string;
  examiner: string;
  question: string;
  issue: string;
  risk: 'low' | 'medium' | 'high' | 'critical';
  aiConfidence: number;
  status: 'pending' | 'in-review' | 'approved' | 'escalated' | 'dismissed';
  studentAnswer?: string;
  aiEvaluation?: string;
  examinerScore?: number;
  benchmarkRange?: string;
  aiExplanation?: string;
  createdAt: string;
}

export interface QualityAlert {
  id: string;
  severity: 'info' | 'warning' | 'critical';
  question: string;
  examiner?: string;
  confidence: number;
  reason: string;
  type: 'unchecked' | 'missing-marks' | 'mapping-issue' | 'anomaly';
}

export interface ExaminerAnalytics {
  scriptsEvaluated: number;
  avgEvaluationTime: string;
  aiAcceptanceRate: number;
  manualModificationRate: number;
  reEvaluationChangeRate: number;
  insights: string[];
}

export interface ExamInsight {
  totalEvaluated: number;
  commonErrors: { error: string; percentage: number }[];
  questionPerformance: { question: string; score: number }[];
  aiInsight: string;
  learningGaps: string[];
}

export interface ReEvaluation {
  id: string;
  answerSheetId: string;
  studentName: string;
  question: string;
  originalScore: number;
  maxMarks: number;
  studentAppeal: string;
  aiRecommendation: number;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  versions: { version: string; score: number; date: string }[];
}

export interface MemoryEntry {
  id: string;
  questionType: string;
  alternativeMethod: string;
  approvedBy: string;
  usedIn: number;
  status: 'active' | 'disabled';
  createdAt: string;
}

export type NavigationItem = {
  id: string;
  label: string;
  icon: string;
  href: string;
  badge?: number;
};

export type ConfidenceLevel = 'high' | 'medium' | 'low' | 'critical';

export function getConfidenceLevel(confidence: number): ConfidenceLevel {
  if (confidence >= 85) return 'high';
  if (confidence >= 70) return 'medium';
  if (confidence >= 50) return 'low';
  return 'critical';
}
