from fastapi import FastAPI, File, UploadFile, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from app.services.pdf_service import extract_text_from_pdf
from app.services.ai_service import analyse_resume, AIServiceError
from app.schemas.analysis import Job

MAX_FILE_SIZE = 5 * 1024 * 1024

app = FastAPI(
    title="AI Resume Analyzer",
    description="API for analyzing resumes using AI",
    version="0.1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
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
def analyze_resume(
    file: UploadFile = File(...),
    
    title: str = Form(...),
    company: str | None = Form(None),
    description: str = Form(...),
    
    required_skills: list[str] = Form([]),
    desired_skills: list[str] = Form([]),
    
    responsibilities: list[str] = Form([]),
    requirements: list[str] = Form([]),
    
    location: str | None = Form(None),
    employment_type: str | None = Form(None),
    level: str | None = Form(None)
):
    
    if file.content_type != "application/pdf":
        raise HTTPException(
            status_code=400,
            detail="The upload file must be a pdf."
        )
        
    file_bytes = file.file.read(MAX_FILE_SIZE + 1)

    if len(file_bytes) > MAX_FILE_SIZE:
        raise HTTPException(status_code=413, detail="The PDF must be at most 5 MB.")
    
    try:
        resume_text = extract_text_from_pdf(file_bytes)
    except Exception:
        raise HTTPException(status_code=400, detail="The file is not a valid PDF.")

    if not resume_text:
        raise HTTPException(
            status_code=400,
            detail="Could not extract text from the PDF."
        )
          
    job = Job(
        title=title,
        company=company,
        description=description,
        required_skills=required_skills,
        desired_skills=desired_skills,
        responsibilities=responsibilities,
        requirements=requirements,
        location=location,
        employment_type=employment_type,
        level=level
    )
    
    try:
        analysis = analyse_resume(resume_text=resume_text, job=job)
    except AIServiceError as error:
        raise HTTPException(status_code=502, detail=str(error))
    
    return {
        "filename" : file.filename,
        "analysis": analysis
    }
