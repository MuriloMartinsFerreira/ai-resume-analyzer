export interface ResumeAnalysis {
  score: number;
  summary: string;

  matched_skills: string[];
  missing_skills: string[];

  strengths: string[];
  recommendations: string[];
}

export interface AnalyzeResponse {
  filename: string;
  analysis: ResumeAnalysis;
}

export interface AnalyzeRequest
  extends JobFormData {
  file: File;
}

export interface JobFormData {
  title: string;
  company: string;
  description: string;

  requiredSkills: string[];
  desiredSkills: string[];

  responsibilities: string[];
  requirements: string[];

  location: string;
  employmentType: string;
  level: string;
}