export interface Job {
  title: string;
  company?: string | null;
  description: string;

  required_skills: string[];
  desired_skills: string[];

  responsibilities: string[];
  requirements: string[];

  location?: string | null;
  employment_type?: string | null;
  level?: string | null;
}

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
  job: Job;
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