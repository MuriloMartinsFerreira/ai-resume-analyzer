import type { AnalyzeResponse } from "../types/api";

interface AnalyzeData {
  file: File;

  title: string;
  company: string;
  description: string;

  requiredSkills: string[];
  desiredSkills: string[];

  responsibilities: string[];
  requirements: string[];
  benefits: string[];

  location: string;
  employmentType: string;
  level: string;
}

export async function analyzeResume(
  data: AnalyzeData
): Promise<AnalyzeResponse> {

  const formData = new FormData();

  formData.append("file", data.file);

  formData.append("title", data.title);
  formData.append("company", data.company);
  formData.append("description", data.description);

  data.requiredSkills.forEach((skill) => {
    formData.append("required_skills", skill);
  });

  data.desiredSkills.forEach((skill) => {
    formData.append("desired_skills", skill);
  });

  data.responsibilities.forEach((item) => {
    formData.append("responsibilities", item);
  });

  data.requirements.forEach((item) => {
    formData.append("requirements", item);
  });

  data.benefits.forEach((item) => {
    formData.append("benefits", item);
  });

  formData.append("location", data.location);
  formData.append("employment_type", data.employmentType);
  formData.append("level", data.level);

  const response = await fetch(
    "http://127.0.0.1:8000/analyze",
    {
      method: "POST",
      body: formData,
    }
  );

  if (!response.ok) {
    throw new Error(
      "Failed to analyze resume."
    );
  }

  return response.json();
}