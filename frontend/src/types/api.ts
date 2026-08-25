export interface Job {
  title: string;
  company?: string;
  description: string;
  required_skills: string[];
  desired_skills: string[];
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  location?: string;
  employment_type?: string;
  level?: string;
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