from io import BytesIO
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