from fastapi import FastAPI, File, UploadFile, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from app.services.pdf_service import extract_text_from_pdf
from app.services.ai_service import analyse_resume
from app.schemas.analysis import Job

app = FastAPI(
    title="AI Resume Analyzer",
    description="API for analyzing resumes using AI",
    version="0.1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {
        "message": "AI Resume Analyzer API"
    }
    
@app.post("/analyze")
async def analyze_resume(
    file: UploadFile = File(...),
    
    title: str = Form(...),
    company: str | None = Form(...),
    description: str = Form(...),
    
    required_skills: str = Form(""),
    desired_skills: str = Form(""),
    
    responsibilities: str = Form(""),
    requirements: str = Form(""),
    
    location: str | None = Form(None),
    employment_type: str | None = Form(None),
    level: str | None = Form(None)
):
    
    if file.content_type != "application/pdf":
        raise HTTPException(
            status_code=400,
            detail="The upload file must be a pdf."
        )
        
    file_bytes = await file.read()
    
    resume_text = extract_text_from_pdf(file_bytes)

    if not resume_text:
        raise HTTPException(
            status_code=400,
            detail="Could not extract text from the PDF."
        )
          
    job = Job(
        title=title,
        company=company,
        description=description,
        required_skills=split_form_field(required_skills),
        desired_skills=split_form_field(desired_skills),
        responsibilities=split_form_field(responsibilities),
        requirements=split_form_field(requirements),
        location=location,
        employment_type=employment_type,
        level=level
    )
    
    analysis = analyse_resume(
        resume_text=resume_text,
        job=job
    )
    
    return {
        "filename" : file.filename,
        "analysis": analysis
    }
    
def split_form_field(value: str) -> list[str]:
    return [
        item.strip()
        for item in value.split(",")
        if item.strip()
    ]