import type {
  AnalyzeRequest,
  AnalyzeResponse
} from "../types/api";


const API_URL = "http://127.0.0.1:8000";


export async function analyzeResume(
  data: AnalyzeRequest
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

  formData.append("location", data.location);

  formData.append(
    "employment_type",
    data.employmentType
  );

  formData.append("level", data.level);


  const response = await fetch(
    `${API_URL}/analyze`,
    {
      method: "POST",
      body: formData
    }
  );


  if (!response.ok) {

  const error = await response.json();

  console.error(
    "API Error:",
    error
  );

  throw new Error(
    JSON.stringify(error)
  );
}


  return response.json();
}