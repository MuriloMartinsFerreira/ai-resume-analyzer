from io import BytesIO
from app.services.ai_service import AIServiceError
from unittest.mock import patch
import fitz
from app.schemas.resume_analysis import ResumeAnalysis
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_root():
    response = client.get("/")
    
    assert response.status_code == 200
    assert response.json() == {
        "message": "AI Resume Analyzer API"
    }
    
def test_analyze_rejects_non_pdf():
    response = client.post(
        "/analyze",
        files={
            "file": (
                "resume.txt",
                BytesIO(b"not a pdf"),
                "text/plain"
            )
        },
        data={
            "title": "Software Engineer",
            "company": "Tech Company",
            "description": "Develop software applications.",
            "required_skills": "Python, SQL, Git",
            "desired_skills": "Docker",
            "responsibilities": "Develop APIs, Write tests",
            "requirements": "Knowledge of OOP",
            "location": "Goiania",
            "employment_type": "Internship",
            "level": "Intern"
        }
    )
    
    assert response.status_code == 400
    assert response.json()["detail"] == (
        "The upload file must be a pdf."
    )

def make_pdf() -> bytes:
    document = fitz.open()
    document.new_page().insert_text((72, 72), "Python developer")
    return document.tobytes()


def post_pdf(content: bytes):
    return client.post(
        "/analyze",
        files={"file": ("cv.pdf", content, "application/pdf")},
        data={"title": "Dev", "company": "", "description": "Build APIs"},
    )


def test_analyze_accepts_empty_company():
    result = ResumeAnalysis(
        score=70, summary="ok", matched_skills=[], missing_skills=[],
        strengths=[], recommendations=[],
    )
    with patch("app.main.analyse_resume", return_value=result):
        response = post_pdf(make_pdf())

    assert response.status_code == 200
    assert response.json()["analysis"]["score"] == 70


def test_analyze_rejects_broken_pdf():
    assert post_pdf(b"broken").status_code == 400


def test_analyze_rejects_large_file():
    assert post_pdf(b"0" * (5 * 1024 * 1024 + 1)).status_code == 413


def test_analyze_reports_ai_failure():
    with patch("app.main.analyse_resume", side_effect=AIServiceError("down")):
        assert post_pdf(make_pdf()).status_code == 502
