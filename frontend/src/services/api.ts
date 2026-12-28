import type {
  AnalyzeRequest,
  AnalyzeResponse
} from "../types/api";


const API_URL =
  import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000";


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


  let response: Response;

  try {
    response = await fetch(`${API_URL}/analyze`, {
      method: "POST",
      body: formData,
    });
  } catch {
    throw new Error("Could not reach the server. Check that the backend is running.");
  }

  if (!response.ok) {
    const body = await response.json().catch(() => null);

    throw new Error(
      typeof body?.detail === "string"
        ? body.detail
        : `The analysis failed (error ${response.status}). Check the fields and try again.`
    );
  }

  return response.json();
}
