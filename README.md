# 🎓 PARIKSHAK — AI-First Examination Evaluation & Board Governance Engine

> **Autonomous Neural Academic Grader, Handwritten OCR Engine, Step-by-Step Mathematical Verifier & Cryptographically Secured Student Governance Platform.**

[![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688.svg?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![Next.js](https://img.shields.io/badge/Frontend-Next.js%2016-black.svg?logo=next.js&logoColor=white)](https://nextjs.org/)
[![SymPy](https://img.shields.io/badge/Verification-SymPy%20Deterministic-3B5526.svg)](https://www.sympy.org/)
[![Architecture](https://img.shields.io/badge/Architecture-Clean%20%26%20Modular-blue.svg)](#architecture)

---

## 🌟 Overview

**PARIKSHAK** transforms high-stakes academic examinations from a tedious, error-prone manual grading process into an automated, transparent, and strictly verified digital pipeline. Built for universities, examination boards (CBSE, State Boards, RGPV), and competitive testing authorities, PARIKSHAK harmonizes multimodal handwriting OCR, mathematical theorem provers, and neural academic evaluation to deliver objective, transparent, and dispute-free grading.

---

## 🚀 Key Modules & Capabilities

### 1. ✍️ Multimodal Handwritten OCR & Preprocessing
- **TrOCR & Indic OCR Ensemble**: Optimized vision models for deciphering cursive, varied ink density, and multilingual handwriting.
- **Adaptive Image Conditioning**: Bilateral filtering, automated deskewing, contrast normalization, and contrast adaptive thresholding.
- **Line & Step Segmentation**: Correlates handwritten zones directly with specific question sub-sections.

### 2. 🧠 PARIKSHAK Neural Academic Reasoning Engine
- **Step-by-Step Derivation Audit**: Evaluates step-level intermediate expressions for sign errors, exponent mismatches, and conceptual flaws.
- **Strict Rubric Alignment**: Awards granular marks per criterion (core definitions, derivations, units & presentation).
- **Orthographic & Grammar Scrutiny**: Identifies subject-specific spelling and grammatical mistakes with recommended corrections.
- **Mathematical Invariant Rule**: Enforces $\sum \text{Deductions} = \text{Max Marks} - \text{Awarded Marks}$ to ensure mathematically airtight report generation.

### 3. 📐 Deterministic Mathematical & Unit Verification
- **SymPy Symbolic Engine**: Verifies algebraic simplifications, calculus steps, and numerical solutions deterministically.
- **Dimensional & Unit Analysis**: Validates physical units (e.g., $m/s^2$, $N$, $Joules$) independent of handwriting variations.

### 4. 🏛️ Board Administrative Governance & Anomaly Detection
- **Moderation Intelligence**: Flags outlier scoring, grade clustering anomalies, and examiner bias across evaluation centers.
- **Audit Trails**: Immutable logs for every mark awarded, deduction made, and rubric change.

### 5. 🔁 Student Challenge & Blind Re-Evaluation Workflow
- **Student Transparency Portal**: Enables students to review annotated answer sheets with line-by-line feedback and step deductions.
- **Blind Independent Re-Evaluation**: Board admins can assign challenged answer sheets to secondary evaluators without revealing previous scores.
- **Cryptographic Verification**: Tamper-proof QR verification for marksheets and official transcripts.

---

## 🏗️ System Architecture

```text
       ┌────────────────────────┐
       │   Student Answer Sheet │ (Scanned PDF / TIFF)
       └───────────┬────────────┘
                   │
         [ Image Preprocessing ] -> Deskew, Bilateral Filter, Binarization
                   │
         [ Handwritten OCR ]     -> TrOCR / Indic OCR Hybrid Segmentation
                   │
         ┌─────────┴─────────┐
         ▼                   ▼
┌──────────────────┐ ┌───────────────────────────┐
│ SymPy Engine     │ │ PARIKSHAK Neural Reasoner │
│ (Deterministic)  │ │ (Step & Rubric Grading)   │
└────────┬─────────┘ └─────────────┬─────────────┘
         │                         │
         └────────────┬────────────┘
                      ▼
        ┌───────────────────────────┐
        │ Granular Feedback Report  │
        │ - Awarded Marks & Penalty │
        │ - Identified Strengths    │
        │ - Line-by-Line Citations  │
        └─────────────┬─────────────┘
                      ▼
        ┌───────────────────────────┐
        │  Board Governance Portal  │
        │  & Student Verification   │
        └───────────────────────────┘
```

---

## 🛠️ Tech Stack

- **Frontend**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, Lucide Icons, Recharts.
- **Backend API**: FastAPI, Pydantic v2, SQLAlchemy, Uvicorn, Python-Jose (JWT Authentication).
- **Inference & AI**: PARIKSHAK Neural Academic Engine, SymPy Symbolic Mathematics, OpenCV, Pillow.
- **Storage & Database**: SQLite / PostgreSQL with ACID transactional safety.

---

## ⚡ Quickstart Guide

### Prerequisites
- Node.js (v18+) & npm
- Python (v3.10+)

### 1. Clone & Set Up Backend
```bash
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Configure environment variables
cp .env.example .env

# Run backend development server
python -m uvicorn app.main:app --reload --port 8000
```

### 2. Set Up Frontend
```bash
# In the root directory
npm install

# Run frontend development server
npm run dev
```

Visit **`http://localhost:3000`** in your browser to access the Parikshak portal.

---

## 📄 Environment Configuration

Create a `.env` file in `backend/`:

```env
# PARIKSHAK Neural Engine Key
PARIKSHAK_AI_KEY=your_inference_api_key_here

# Security
SECRET_KEY=parikshak-production-jwt-key-secret-2026
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=1440

# OCR Engine Configuration
OCR_ENGINE_MODE=ensemble
PRIMARY_TROCR_MODEL=microsoft/trocr-base-handwritten
```

---

## 🧪 Running Tests

```bash
# Run backend validation tests
cd backend
python tests/test_neural_evaluator.py
python -m pytest tests/test_all_engines.py
```

---

## 📜 License & Governance

Distributed under the MIT License. Developed for transparent academic governance and objective evaluation.
