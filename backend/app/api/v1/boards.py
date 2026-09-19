import os
import uuid
from typing import List, Optional, Dict, Any
from datetime import datetime
from fastapi import APIRouter, HTTPException, Query, Body

router = APIRouter(prefix="/boards", tags=["Board Super Admin & Student Portal"])

# ── RGPV OFFICIAL DATA STORE (ENGINEERING SUBJECTS & PROGRESS MATRIX) ──

BOARDS_STORE: List[Dict[str, Any]] = [
    {
        "id": "RGPV",
        "name": "Rajiv Gandhi Proudyogiki Vishwavidyalaya",
        "short_name": "RGPV",
        "state": "Madhya Pradesh",
        "logo_text": "राजीव गांधी प्रौद्योगिकी विश्वविद्यालय, भोपाल (State Technological University of MP)",
        "type": "State Technological University",
        "website": "https://www.rgpv.ac.in"
    }
]

# 4 RGPV Engineering Courses (with 1-2 subjects in progress as requested)
EXAM_SESSIONS_STORE: List[Dict[str, Any]] = [
    {
        "id": "RGPV-BTECH-CSE-7-2026",
        "board_id": "RGPV",
        "title": "B.Tech VII Semester (Computer Science & Engineering) Dec-Jan 2026",
        "academic_year": "2025-2026",
        "class_or_level": "B.Tech CSE - Sem 7",
        "status": "EVALUATION_IN_PROGRESS",
        "published_at": None,
        "total_candidates": 800,
        "subjects": [
            {
                "code": "CS-701",
                "name": "Artificial Intelligence & Machine Learning",
                "theory_max": 70,
                "practical_max": 30,
                "total_max": 100,
                "assigned_examiner": "Dr. S. K. Jain (Chief Evaluator)",
                "total_scripts": 800,
                "evaluated_scripts": 800,
                "status": "100% CHECKED"
            },
            {
                "code": "CS-702",
                "name": "Cloud Computing & Distributed Systems",
                "theory_max": 70,
                "practical_max": 30,
                "total_max": 100,
                "assigned_examiner": "Prof. Alok Tiwari (Senior Evaluator)",
                "total_scripts": 800,
                "evaluated_scripts": 620,
                "status": "77.5% IN PROGRESS"  # PENDING SUBJECT!
            },
            {
                "code": "CS-703",
                "name": "Compiler Design & Automata",
                "theory_max": 70,
                "practical_max": 30,
                "total_max": 100,
                "assigned_examiner": "Prof. Deepa Shrivastava",
                "total_scripts": 800,
                "evaluated_scripts": 800,
                "status": "100% CHECKED"
            },
            {
                "code": "CS-704",
                "name": "Cyber Security & Cryptography",
                "theory_max": 70,
                "practical_max": 30,
                "total_max": 100,
                "assigned_examiner": "Dr. Rohit Saxena",
                "total_scripts": 800,
                "evaluated_scripts": 800,
                "status": "100% CHECKED"
            },
            {
                "code": "CS-705",
                "name": "Data Science & Big Data Analytics",
                "theory_max": 70,
                "practical_max": 30,
                "total_max": 100,
                "assigned_examiner": "Prof. N. K. Tiwari",
                "total_scripts": 800,
                "evaluated_scripts": 540,
                "status": "67.5% IN PROGRESS"  # PENDING SUBJECT!
            }
        ]
    },
    {
        "id": "RGPV-BTECH-IT-7-2026",
        "board_id": "RGPV",
        "title": "B.Tech VII Semester (Information Technology) Dec-Jan 2026",
        "academic_year": "2025-2026",
        "class_or_level": "B.Tech IT - Sem 7",
        "status": "EVALUATION_IN_PROGRESS",
        "published_at": None,
        "total_candidates": 650,
        "subjects": [
            {
                "code": "IT-701",
                "name": "Internet of Things & Embedded Systems",
                "theory_max": 70,
                "practical_max": 30,
                "total_max": 100,
                "assigned_examiner": "Dr. Rajesh Sharma",
                "total_scripts": 650,
                "evaluated_scripts": 650,
                "status": "100% CHECKED"
            },
            {
                "code": "IT-702",
                "name": "Distributed Systems & Cloud Architecture",
                "theory_max": 70,
                "practical_max": 30,
                "total_max": 100,
                "assigned_examiner": "Prof. Alok Tiwari",
                "total_scripts": 650,
                "evaluated_scripts": 520,
                "status": "80.0% IN PROGRESS"  # PENDING!
            },
            {
                "code": "IT-703",
                "name": "Web Mining & Semantic Web",
                "theory_max": 70,
                "practical_max": 30,
                "total_max": 100,
                "assigned_examiner": "Prof. Manisha Gaur",
                "total_scripts": 650,
                "evaluated_scripts": 650,
                "status": "100% CHECKED"
            },
            {
                "code": "IT-704",
                "name": "Information Security Management",
                "theory_max": 70,
                "practical_max": 30,
                "total_max": 100,
                "assigned_examiner": "Dr. S. K. Jain",
                "total_scripts": 650,
                "evaluated_scripts": 650,
                "status": "100% CHECKED"
            }
        ]
    },
    {
        "id": "RGPV-BTECH-ECE-7-2026",
        "board_id": "RGPV",
        "title": "B.Tech VII Semester (Electronics & Communication Engineering) Dec-Jan 2026",
        "academic_year": "2025-2026",
        "class_or_level": "B.Tech ECE - Sem 7",
        "status": "EVALUATION_IN_PROGRESS",
        "published_at": None,
        "total_candidates": 720,
        "subjects": [
            {
                "code": "EC-701",
                "name": "VLSI Design & Microelectronics",
                "theory_max": 70,
                "practical_max": 30,
                "total_max": 100,
                "assigned_examiner": "Dr. Amit Agrawal",
                "total_scripts": 720,
                "evaluated_scripts": 504,
                "status": "70.0% IN PROGRESS"  # PENDING!
            },
            {
                "code": "EC-702",
                "name": "Wireless & Mobile Communication",
                "theory_max": 70,
                "practical_max": 30,
                "total_max": 100,
                "assigned_examiner": "Prof. Vandana Saxena",
                "total_scripts": 720,
                "evaluated_scripts": 720,
                "status": "100% CHECKED"
            },
            {
                "code": "EC-703",
                "name": "Microwave & Radar Engineering",
                "theory_max": 70,
                "practical_max": 30,
                "total_max": 100,
                "assigned_examiner": "Prof. P. K. Singhal",
                "total_scripts": 720,
                "evaluated_scripts": 720,
                "status": "100% CHECKED"
            },
            {
                "code": "EC-704",
                "name": "Optical Fiber Communications",
                "theory_max": 70,
                "practical_max": 30,
                "total_max": 100,
                "assigned_examiner": "Dr. S. C. Gupta",
                "total_scripts": 720,
                "evaluated_scripts": 720,
                "status": "100% CHECKED"
            }
        ]
    },
    {
        "id": "RGPV-BTECH-CSE-8-2025",
        "board_id": "RGPV",
        "title": "B.Tech VIII Semester (Computer Science & Engineering) May-June 2025",
        "academic_year": "2024-2025",
        "class_or_level": "B.Tech CSE - Sem 8",
        "status": "PUBLISHED",
        "published_at": "2025-06-15T12:00:00Z",
        "total_candidates": 820,
        "subjects": [
            {
                "code": "CS-801",
                "name": "Soft Computing & Neural Networks",
                "theory_max": 70,
                "practical_max": 30,
                "total_max": 100,
                "assigned_examiner": "Dr. S. K. Jain",
                "total_scripts": 820,
                "evaluated_scripts": 820,
                "status": "100% CHECKED"
            },
            {
                "code": "CS-802",
                "name": "Cloud Security & Privacy",
                "theory_max": 70,
                "practical_max": 30,
                "total_max": 100,
                "assigned_examiner": "Prof. Alok Tiwari",
                "total_scripts": 820,
                "evaluated_scripts": 820,
                "status": "100% CHECKED"
            },
            {
                "code": "CS-803",
                "name": "Social Network Analysis",
                "theory_max": 70,
                "practical_max": 30,
                "total_max": 100,
                "assigned_examiner": "Prof. Deepa Shrivastava",
                "total_scripts": 820,
                "evaluated_scripts": 820,
                "status": "100% CHECKED"
            },
            {
                "code": "CS-804",
                "name": "Major Project & Comprehensive Viva",
                "theory_max": 70,
                "practical_max": 30,
                "total_max": 100,
                "assigned_examiner": "External Board Committee",
                "total_scripts": 820,
                "evaluated_scripts": 820,
                "status": "100% CHECKED"
            }
        ]
    }
]

# Registered RGPV Engineering Faculty / Examiners
BOARD_TEACHERS_STORE: List[Dict[str, Any]] = [
    {
        "id": "TCH-RGPV-001",
        "employee_code": "EMP-RGPV-7702",
        "board_id": "RGPV",
        "name": "Prof. Alok Tiwari",
        "designation": "Associate Professor & Senior Evaluator",
        "department": "Computer Science & Engineering",
        "assigned_course": "B.Tech CSE - Sem 7",
        "assigned_subject": "Cloud Computing & Distributed Systems (CS-702)",
        "assigned_session_id": "RGPV-BTECH-CSE-7-2026",
        "allocated_scripts": 800,
        "evaluated_scripts": 620,
        "status": "IN_PROGRESS",
        "accuracy_rate": "99.8%",
        "email": "alok.tiwari@rgpv.ac.in"
    },
    {
        "id": "TCH-RGPV-002",
        "employee_code": "EMP-RGPV-7701",
        "board_id": "RGPV",
        "name": "Dr. S. K. Jain",
        "designation": "Professor & Head",
        "department": "Computer Science & Engineering",
        "assigned_course": "B.Tech CSE - Sem 7",
        "assigned_subject": "Artificial Intelligence & ML (CS-701)",
        "assigned_session_id": "RGPV-BTECH-CSE-7-2026",
        "allocated_scripts": 800,
        "evaluated_scripts": 800,
        "status": "COMPLETED",
        "accuracy_rate": "99.9%",
        "email": "skjain@uitrgpv.ac.in"
    },
    {
        "id": "TCH-RGPV-003",
        "employee_code": "EMP-RGPV-7703",
        "board_id": "RGPV",
        "name": "Prof. Deepa Shrivastava",
        "designation": "Assistant Professor",
        "department": "Computer Science & Engineering",
        "assigned_course": "B.Tech CSE - Sem 7",
        "assigned_subject": "Compiler Design & Automata (CS-703)",
        "assigned_session_id": "RGPV-BTECH-CSE-7-2026",
        "allocated_scripts": 800,
        "evaluated_scripts": 800,
        "status": "COMPLETED",
        "accuracy_rate": "99.4%",
        "email": "deepa.shrivastava@rgpv.ac.in"
    }
]

# 5 Registered RGPV B.Tech Students with full Statement of Marks
STUDENT_RESULTS_LEDGER: List[Dict[str, Any]] = [
    {
        "id": "STU-RGPV-001",
        "board_id": "RGPV",
        "session_id": "RGPV-BTECH-CSE-7-2026",
        "roll_number": "0101CS211045",
        "enrollment_number": "0101CS211045",
        "student_name": "Priya Patel",
        "mother_name": "Rekha Patel",
        "father_name": "Sanjay Patel",
        "school_code": "0101",
        "school_name": "University Institute of Technology (UIT-RGPV), Bhopal",
        "center_code": "UIT-BHOPAL",
        "course_class": "Bachelor of Technology (B.Tech - CSE, Semester VII)",
        "exam_year": 2026,
        "academic_session": "2025-2026",
        "subject_scores": [
            {
                "sub_code": "CS-701",
                "sub_name": "Artificial Intelligence & ML",
                "theory_max": 70,
                "theory_obtained": 64.0,
                "practical_max": 30,
                "practical_obtained": 28.0,
                "total_max": 100,
                "total_obtained": 92.0,
                "grade": "A+",
                "status": "PASS"
            },
            {
                "sub_code": "CS-702",
                "sub_name": "Cloud Computing & Distributed Systems",
                "theory_max": 70,
                "theory_obtained": 62.0,
                "practical_max": 30,
                "practical_obtained": 29.0,
                "total_max": 100,
                "total_obtained": 91.0,
                "grade": "A+",
                "status": "PASS"
            },
            {
                "sub_code": "CS-703",
                "sub_name": "Compiler Design & Automata",
                "theory_max": 70,
                "theory_obtained": 60.0,
                "practical_max": 30,
                "practical_obtained": 28.0,
                "total_max": 100,
                "total_obtained": 88.0,
                "grade": "A",
                "status": "PASS"
            },
            {
                "sub_code": "CS-704",
                "sub_name": "Cyber Security & Cryptography",
                "theory_max": 70,
                "theory_obtained": 65.0,
                "practical_max": 30,
                "practical_obtained": 29.0,
                "total_max": 100,
                "total_obtained": 94.0,
                "grade": "A+",
                "status": "PASS"
            },
            {
                "sub_code": "CS-705",
                "sub_name": "Data Science & Big Data",
                "theory_max": 70,
                "theory_obtained": 63.0,
                "practical_max": 30,
                "practical_obtained": 28.0,
                "total_max": 100,
                "total_obtained": 91.0,
                "grade": "A+",
                "status": "PASS"
            }
        ],
        "grand_total_obtained": 456.0,
        "grand_total_max": 500.0,
        "percentage": 91.2,
        "cgpa": 9.12,
        "result_status": "PASS",
        "division": "FIRST DIVISION WITH HONOURS",
        "digital_verification_hash": "SHA256:7c981a44e5d012rgpv",
        "remarks": "Passed all subjects with Honours in first attempt."
    },
    {
        "id": "STU-RGPV-002",
        "board_id": "RGPV",
        "session_id": "RGPV-BTECH-CSE-7-2026",
        "roll_number": "0101CS211046",
        "enrollment_number": "0101CS211046",
        "student_name": "Rohan Sharma",
        "mother_name": "Sunita Sharma",
        "father_name": "Manoj Sharma",
        "school_code": "0101",
        "school_name": "University Institute of Technology (UIT-RGPV), Bhopal",
        "center_code": "UIT-BHOPAL",
        "course_class": "Bachelor of Technology (B.Tech - CSE, Semester VII)",
        "exam_year": 2026,
        "academic_session": "2025-2026",
        "subject_scores": [
            {
                "sub_code": "CS-701",
                "sub_name": "Artificial Intelligence & ML",
                "theory_max": 70,
                "theory_obtained": 58.0,
                "practical_max": 30,
                "practical_obtained": 27.0,
                "total_max": 100,
                "total_obtained": 85.0,
                "grade": "A",
                "status": "PASS"
            },
            {
                "sub_code": "CS-702",
                "sub_name": "Cloud Computing & Distributed Systems",
                "theory_max": 70,
                "theory_obtained": 58.0,
                "practical_max": 30,
                "practical_obtained": 28.0,
                "total_max": 100,
                "total_obtained": 86.0,
                "grade": "A",
                "status": "PASS"
            },
            {
                "sub_code": "CS-703",
                "sub_name": "Compiler Design & Automata",
                "theory_max": 70,
                "theory_obtained": 57.0,
                "practical_max": 30,
                "practical_obtained": 27.0,
                "total_max": 100,
                "total_obtained": 84.0,
                "grade": "A",
                "status": "PASS"
            },
            {
                "sub_code": "CS-704",
                "sub_name": "Cyber Security & Cryptography",
                "theory_max": 70,
                "theory_obtained": 62.0,
                "practical_max": 30,
                "practical_obtained": 28.0,
                "total_max": 100,
                "total_obtained": 90.0,
                "grade": "A+",
                "status": "PASS"
            },
            {
                "sub_code": "CS-705",
                "sub_name": "Data Science & Big Data",
                "theory_max": 70,
                "theory_obtained": 60.0,
                "practical_max": 30,
                "practical_obtained": 27.0,
                "total_max": 100,
                "total_obtained": 87.0,
                "grade": "A",
                "status": "PASS"
            }
        ],
        "grand_total_obtained": 432.0,
        "grand_total_max": 500.0,
        "percentage": 86.4,
        "cgpa": 8.64,
        "result_status": "PASS",
        "division": "FIRST DIVISION",
        "digital_verification_hash": "SHA256:8d120fbc33910argpv",
        "remarks": "Passed all subjects with distinction."
    },
    {
        "id": "STU-RGPV-003",
        "board_id": "RGPV",
        "session_id": "RGPV-BTECH-CSE-7-2026",
        "roll_number": "0101CS211047",
        "enrollment_number": "0101CS211047",
        "student_name": "Sneha Mishra",
        "mother_name": "Dr. Pratibha Mishra",
        "father_name": "Alok Mishra",
        "school_code": "0101",
        "school_name": "University Institute of Technology (UIT-RGPV), Bhopal",
        "center_code": "UIT-BHOPAL",
        "course_class": "Bachelor of Technology (B.Tech - CSE, Semester VII)",
        "exam_year": 2026,
        "academic_session": "2025-2026",
        "subject_scores": [
            {
                "sub_code": "CS-701",
                "sub_name": "Artificial Intelligence & ML",
                "theory_max": 70,
                "theory_obtained": 68.0,
                "practical_max": 30,
                "practical_obtained": 30.0,
                "total_max": 100,
                "total_obtained": 98.0,
                "grade": "A+",
                "status": "PASS"
            },
            {
                "sub_code": "CS-702",
                "sub_name": "Cloud Computing & Distributed Systems",
                "theory_max": 70,
                "theory_obtained": 66.0,
                "practical_max": 30,
                "practical_obtained": 30.0,
                "total_max": 100,
                "total_obtained": 96.0,
                "grade": "A+",
                "status": "PASS"
            },
            {
                "sub_code": "CS-703",
                "sub_name": "Compiler Design & Automata",
                "theory_max": 70,
                "theory_obtained": 65.0,
                "practical_max": 30,
                "practical_obtained": 29.0,
                "total_max": 100,
                "total_obtained": 94.0,
                "grade": "A+",
                "status": "PASS"
            },
            {
                "sub_code": "CS-704",
                "sub_name": "Cyber Security & Cryptography",
                "theory_max": 70,
                "theory_obtained": 67.0,
                "practical_max": 30,
                "practical_obtained": 30.0,
                "total_max": 100,
                "total_obtained": 97.0,
                "grade": "A+",
                "status": "PASS"
            },
            {
                "sub_code": "CS-705",
                "sub_name": "Data Science & Big Data",
                "theory_max": 70,
                "theory_obtained": 67.0,
                "practical_max": 30,
                "practical_obtained": 30.0,
                "total_max": 100,
                "total_obtained": 97.0,
                "grade": "A+",
                "status": "PASS"
            }
        ],
        "grand_total_obtained": 472.0,
        "grand_total_max": 500.0,
        "percentage": 94.4,
        "cgpa": 9.44,
        "result_status": "PASS",
        "division": "FIRST DIVISION WITH HONOURS (BRANCH TOPPER)",
        "digital_verification_hash": "SHA256:9a41f6e2b8109drgpv",
        "remarks": "University Department Gold Medal Rank Candidate."
    },
    {
        "id": "STU-RGPV-004",
        "board_id": "RGPV",
        "session_id": "RGPV-BTECH-CSE-7-2026",
        "roll_number": "0101CS211048",
        "enrollment_number": "0101CS211048",
        "student_name": "Aditya Verma",
        "mother_name": "Pooja Verma",
        "father_name": "Rakesh Verma",
        "school_code": "0101",
        "school_name": "University Institute of Technology (UIT-RGPV), Bhopal",
        "center_code": "UIT-BHOPAL",
        "course_class": "Bachelor of Technology (B.Tech - CSE, Semester VII)",
        "exam_year": 2026,
        "academic_session": "2025-2026",
        "subject_scores": [
            {
                "sub_code": "CS-701",
                "sub_name": "Artificial Intelligence & ML",
                "theory_max": 70,
                "theory_obtained": 56.0,
                "practical_max": 30,
                "practical_obtained": 26.0,
                "total_max": 100,
                "total_obtained": 82.0,
                "grade": "A",
                "status": "PASS"
            },
            {
                "sub_code": "CS-702",
                "sub_name": "Cloud Computing & Distributed Systems",
                "theory_max": 70,
                "theory_obtained": 54.0,
                "practical_max": 30,
                "practical_obtained": 27.0,
                "total_max": 100,
                "total_obtained": 81.0,
                "grade": "A",
                "status": "PASS"
            },
            {
                "sub_code": "CS-703",
                "sub_name": "Compiler Design & Automata",
                "theory_max": 70,
                "theory_obtained": 55.0,
                "practical_max": 30,
                "practical_obtained": 26.0,
                "total_max": 100,
                "total_obtained": 81.0,
                "grade": "A",
                "status": "PASS"
            },
            {
                "sub_code": "CS-704",
                "sub_name": "Cyber Security & Cryptography",
                "theory_max": 70,
                "theory_obtained": 61.0,
                "practical_max": 30,
                "practical_obtained": 28.0,
                "total_max": 100,
                "total_obtained": 89.0,
                "grade": "A",
                "status": "PASS"
            },
            {
                "sub_code": "CS-705",
                "sub_name": "Data Science & Big Data",
                "theory_max": 70,
                "theory_obtained": 58.0,
                "practical_max": 30,
                "practical_obtained": 27.0,
                "total_max": 100,
                "total_obtained": 85.0,
                "grade": "A",
                "status": "PASS"
            }
        ],
        "grand_total_obtained": 418.0,
        "grand_total_max": 500.0,
        "percentage": 83.6,
        "cgpa": 8.36,
        "result_status": "PASS",
        "division": "FIRST DIVISION",
        "digital_verification_hash": "SHA256:2b904e6c1a884crgpv",
        "remarks": "Passed all subjects."
    },
    {
        "id": "STU-RGPV-005",
        "board_id": "RGPV",
        "session_id": "RGPV-BTECH-CSE-7-2026",
        "roll_number": "0101CS211049",
        "enrollment_number": "0101CS211049",
        "student_name": "Neha Gupta",
        "mother_name": "Aarti Gupta",
        "father_name": "Vikas Gupta",
        "school_code": "0101",
        "school_name": "University Institute of Technology (UIT-RGPV), Bhopal",
        "center_code": "UIT-BHOPAL",
        "course_class": "Bachelor of Technology (B.Tech - CSE, Semester VII)",
        "exam_year": 2026,
        "academic_session": "2025-2026",
        "subject_scores": [
            {
                "sub_code": "CS-701",
                "sub_name": "Artificial Intelligence & ML",
                "theory_max": 70,
                "theory_obtained": 62.0,
                "practical_max": 30,
                "practical_obtained": 28.0,
                "total_max": 100,
                "total_obtained": 90.0,
                "grade": "A+",
                "status": "PASS"
            },
            {
                "sub_code": "CS-702",
                "sub_name": "Cloud Computing & Distributed Systems",
                "theory_max": 70,
                "theory_obtained": 60.0,
                "practical_max": 30,
                "practical_obtained": 29.0,
                "total_max": 100,
                "total_obtained": 89.0,
                "grade": "A",
                "status": "PASS"
            },
            {
                "sub_code": "CS-703",
                "sub_name": "Compiler Design & Automata",
                "theory_max": 70,
                "theory_obtained": 59.0,
                "practical_max": 30,
                "practical_obtained": 28.0,
                "total_max": 100,
                "total_obtained": 87.0,
                "grade": "A",
                "status": "PASS"
            },
            {
                "sub_code": "CS-704",
                "sub_name": "Cyber Security & Cryptography",
                "theory_max": 70,
                "theory_obtained": 63.0,
                "practical_max": 30,
                "practical_obtained": 28.0,
                "total_max": 100,
                "total_obtained": 91.0,
                "grade": "A+",
                "status": "PASS"
            },
            {
                "sub_code": "CS-705",
                "sub_name": "Data Science & Big Data",
                "theory_max": 70,
                "theory_obtained": 60.0,
                "practical_max": 30,
                "practical_obtained": 28.0,
                "total_max": 100,
                "total_obtained": 88.0,
                "grade": "A",
                "status": "PASS"
            }
        ],
        "grand_total_obtained": 445.0,
        "grand_total_max": 500.0,
        "percentage": 89.0,
        "cgpa": 8.90,
        "result_status": "PASS",
        "division": "FIRST DIVISION WITH HONOURS",
        "digital_verification_hash": "SHA256:5e321d89fa7712rgpv",
        "remarks": "Passed all subjects with Honours."
    }
]

# ── 1. BOARDS & UNIVERSITIES REGISTRATION & LISTING ──

@router.get("", summary="List All Registered Educational Boards & Universities")
async def list_boards():
    """Returns list of registered boards and universities."""
    return {"status": "SUCCESS", "boards": BOARDS_STORE}

@router.post("/register", summary="Register New Educational Board or University")
async def register_board(payload: Dict[str, Any] = Body(...)):
    """Registers a new Board or University into the Parikshak system."""
    name = (payload.get("name") or "").strip()
    if not name:
        raise HTTPException(status_code=400, detail="Board/University Name is required")
    
    board_id = (payload.get("id") or payload.get("short_name") or name.split()[0]).upper().replace(" ", "")
    existing = next((b for b in BOARDS_STORE if b["id"].upper() == board_id.upper()), None)
    if existing:
        return {"status": "SUCCESS", "message": "Board already registered", "board": existing}
    
    new_board = {
        "id": board_id,
        "name": name,
        "short_name": payload.get("short_name") or board_id,
        "state": payload.get("state") or "State / National",
        "logo_text": payload.get("logo_text") or f"{name} Examination Division",
        "type": payload.get("type") or "Educational Board / University",
        "website": payload.get("website") or f"https://{board_id.lower()}.gov.in"
    }
    BOARDS_STORE.append(new_board)
    return {
        "status": "SUCCESS",
        "message": f"Board '{name}' registered successfully on Parikshak!",
        "board": new_board
    }

# ── 2. EXAM SESSIONS & COURSE GOVERNANCE ──

@router.get("/sessions", summary="List Examination Sessions under Boards")
async def list_sessions(board_id: Optional[str] = Query(None, description="Filter by Board ID")):
    """Lists all examination sessions and their multi-subject evaluation completion matrix."""
    if board_id:
        sessions = [s for s in EXAM_SESSIONS_STORE if s["board_id"].upper() == board_id.upper()]
    else:
        sessions = EXAM_SESSIONS_STORE
    return {"status": "SUCCESS", "sessions": sessions}

@router.post("/sessions/create", summary="Create New Exam Session / Course for a Board")
async def create_session(payload: Dict[str, Any] = Body(...)):
    board_id = (payload.get("board_id") or "RGPV").upper()
    title = payload.get("title") or "General Engineering Session"
    session_id = payload.get("id") or f"{board_id}-{uuid.uuid4().hex[:6].upper()}"
    class_or_level = payload.get("class_or_level") or "B.Tech Engineering"
    
    new_session = {
        "id": session_id,
        "board_id": board_id,
        "title": title,
        "academic_year": payload.get("academic_year") or "2025-2026",
        "class_or_level": class_or_level,
        "status": "EVALUATION_IN_PROGRESS",
        "published_at": None,
        "total_candidates": payload.get("total_candidates") or 0,
        "subjects": payload.get("subjects") or []
    }
    EXAM_SESSIONS_STORE.append(new_session)
    return {"status": "SUCCESS", "session": new_session}

@router.get("/sessions/{session_id}", summary="Get Session Details with Subject Completion Status")
async def get_session_detail(session_id: str):
    for s in EXAM_SESSIONS_STORE:
        if s["id"].upper() == session_id.upper():
            subjects = s.get("subjects", [])
            all_done = len(subjects) > 0 and all(sub.get("status") == "100% CHECKED" for sub in subjects)
            completed_count = len([sub for sub in subjects if sub.get("status") == "100% CHECKED"])
            return {
                "status": "SUCCESS",
                "session": s,
                "is_ready_to_publish": all_done,
                "total_subjects": len(subjects),
                "completed_subjects": completed_count
            }
    raise HTTPException(status_code=404, detail=f"Session {session_id} not found")

@router.post("/sessions/{session_id}/publish-results", summary="Super Admin: Publish All-Subjects Consolidated Results")
async def publish_session_results(session_id: str):
    """Marks the examination session as PUBLISHED so students can view their official marksheet."""
    for s in EXAM_SESSIONS_STORE:
        if s["id"].upper() == session_id.upper():
            s["status"] = "PUBLISHED"
            s["published_at"] = datetime.utcnow().isoformat() + "Z"
            return {
                "status": "SUCCESS",
                "message": f"Consolidated Results for {s['title']} published successfully!",
                "session": s
            }
    raise HTTPException(status_code=404, detail=f"Session {session_id} not found")

@router.post("/sessions/{session_id}/unpublish-results", summary="Super Admin: Hold / Unpublish Course Results for Moderation")
async def unpublish_session_results(session_id: str):
    """Holds/unpublishes the examination session result for moderation review."""
    for s in EXAM_SESSIONS_STORE:
        if s["id"].upper() == session_id.upper():
            s["status"] = "ALL_SUBJECTS_EVALUATED"
            s["published_at"] = None
            return {
                "status": "SUCCESS",
                "message": f"Results for {s['title']} un-published and moved back to moderation hold.",
                "session": s
            }
    raise HTTPException(status_code=404, detail=f"Session {session_id} not found")

@router.post("/sessions/{session_id}/update-subject-status", summary="Teacher/Super Admin: Update Subject Evaluation Progress")
async def update_subject_status(
    session_id: str,
    subject_code: str = Body(..., embed=True),
    status: str = Body(..., embed=True),
    evaluated_scripts: Optional[int] = Body(None, embed=True)
):
    for s in EXAM_SESSIONS_STORE:
        if s["id"].upper() == session_id.upper():
            for sub in s.get("subjects", []):
                if sub.get("code", "").upper() == subject_code.upper():
                    sub["status"] = status
                    if evaluated_scripts is not None:
                        sub["evaluated_scripts"] = evaluated_scripts
                    return {"status": "SUCCESS", "subject": sub}
            raise HTTPException(status_code=404, detail=f"Subject {subject_code} not found in session")
    raise HTTPException(status_code=404, detail=f"Session {session_id} not found")

# ── 3. TEACHER / EXAMINER APPOINTMENTS ──

@router.get("/{board_id}/teachers", summary="Board Super Admin: List Registered Teachers for this Board")
async def list_board_teachers(board_id: str):
    """Returns the list of registered teachers, their assigned course, subject, and checking progress."""
    teachers = [t for t in BOARD_TEACHERS_STORE if t["board_id"].upper() == board_id.upper()]
    return {
        "status": "SUCCESS",
        "board_id": board_id,
        "total_teachers": len(teachers),
        "teachers": teachers
    }

@router.post("/{board_id}/teachers/register", summary="Board Super Admin: Register / Appoint New Teacher to Course & Subject")
async def register_board_teacher(board_id: str, payload: Dict[str, Any] = Body(...)):
    name = (payload.get("name") or "").strip()
    if not name:
        raise HTTPException(status_code=400, detail="Teacher name is required")
    
    new_teacher = {
        "id": f"TCH-{board_id.upper()}-{uuid.uuid4().hex[:4].upper()}",
        "employee_code": f"EMP-{board_id.upper()}-{uuid.uuid4().hex[:4].upper()}",
        "board_id": board_id.upper(),
        "name": name,
        "designation": payload.get("designation") or "Appointed Evaluator",
        "department": payload.get("department") or payload.get("assigned_subject", "Computer Science & Engineering"),
        "assigned_course": payload.get("assigned_course") or "B.Tech CSE - Sem 7",
        "assigned_subject": payload.get("assigned_subject") or "Cloud Computing & Distributed Systems",
        "assigned_session_id": payload.get("assigned_session_id") or "RGPV-BTECH-CSE-7-2026",
        "allocated_scripts": payload.get("allocated_scripts") or 800,
        "evaluated_scripts": 0,
        "status": "ACTIVE",
        "accuracy_rate": "100%",
        "email": payload.get("email") or f"{name.lower().replace(' ', '.')}@eval.{board_id.lower()}.ac.in"
    }
    BOARD_TEACHERS_STORE.append(new_teacher)
    return {
        "status": "SUCCESS",
        "message": f"Teacher '{name}' appointed under {board_id} successfully!",
        "teacher": new_teacher
    }

# ── 4. STUDENT CONSOLIDATED RESULTS & ROSTER ──

@router.get("/student-result", summary="Student Portal: Fetch Official Consolidated Marksheet")
async def get_student_result(
    roll_number: str = Query(..., description="Student Roll Number / Enrollment Number"),
    board_id: Optional[str] = Query(None, description="Board ID"),
    session_id: Optional[str] = Query(None, description="Session ID")
):
    """Fetches official multi-subject marksheet by Roll Number / Enrollment Number."""
    cleaned_roll = roll_number.strip().upper()
    for student in STUDENT_RESULTS_LEDGER:
        match_roll = student.get("roll_number", "").upper() == cleaned_roll or student.get("enrollment_number", "").upper() == cleaned_roll
        match_board = not board_id or student.get("board_id", "").upper() == board_id.strip().upper()
        match_session = not session_id or student.get("session_id", "").upper() == session_id.strip().upper()

        if match_roll and match_board and match_session:
            parent_session = next((s for s in EXAM_SESSIONS_STORE if s["id"] == student.get("session_id")), None)
            board_info = next((b for b in BOARDS_STORE if b["id"] == student.get("board_id")), None)
            
            return {
                "status": "SUCCESS",
                "is_published": parent_session["status"] == "PUBLISHED" if parent_session else True,
                "board": board_info,
                "session": parent_session,
                "student": student
            }

    # Fuzzy match if exact doesn't match
    for student in STUDENT_RESULTS_LEDGER:
        if cleaned_roll in student.get("roll_number", "").upper() or cleaned_roll in student.get("student_name", "").upper():
            parent_session = next((s for s in EXAM_SESSIONS_STORE if s["id"] == student.get("session_id")), None)
            board_info = next((b for b in BOARDS_STORE if b["id"] == student.get("board_id")), None)
            return {
                "status": "SUCCESS",
                "is_published": parent_session["status"] == "PUBLISHED" if parent_session else True,
                "board": board_info,
                "session": parent_session,
                "student": student
            }

    raise HTTPException(
        status_code=404,
        detail=f"No published marksheet found for Roll Number '{roll_number}'. Please check the roll number or verify that results have been published by RGPV."
    )

@router.get("/roster", summary="Super Admin: List Student Roster & Marksheets")
async def list_roster(session_id: Optional[str] = Query(None), board_id: Optional[str] = Query(None)):
    """Returns all students in the ledger for board administration."""
    filtered = STUDENT_RESULTS_LEDGER
    if board_id:
        filtered = [s for s in filtered if s.get("board_id", "").upper() == board_id.upper()]
    if session_id:
        filtered = [s for s in filtered if s.get("session_id", "").upper() == session_id.upper()]
    return {
        "status": "SUCCESS",
        "total_count": len(filtered),
        "students": filtered
    }

@router.post("/roster/upsert-student", summary="Teacher/Admin: Bind / Update Student Scorecard Details")
async def upsert_student_record(payload: Dict[str, Any] = Body(...)):
    """Allows teachers or examiners to bind/update student profile & subject marks."""
    roll = payload.get("roll_number")
    if not roll:
        raise HTTPException(status_code=400, detail="roll_number is required")

    existing_idx = next((i for i, s in enumerate(STUDENT_RESULTS_LEDGER) if s.get("roll_number", "").upper() == roll.upper()), -1)
    if existing_idx >= 0:
        STUDENT_RESULTS_LEDGER[existing_idx].update(payload)
        return {"status": "SUCCESS", "message": f"Student {roll} record updated", "student": STUDENT_RESULTS_LEDGER[existing_idx]}
    else:
        STUDENT_RESULTS_LEDGER.append(payload)
        return {"status": "SUCCESS", "message": f"Student {roll} record created", "student": payload}
