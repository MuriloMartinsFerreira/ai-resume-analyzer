import ResumeUpload from "./components/ResumeUpload";

import AnalysisResult from "./components/AnalysisResult";

import { useState } from "react";

import { analyzeResume } from "./services/api";

import JobForm from "./components/JobForm";

import type {
  AnalyzeResponse,
  JobFormData
} from "./types/api";


function App() {

  const [file, setFile] =
    useState<File | null>(null);

  const [job, setJob] =
  useState<JobFormData>({
    title: "",
    company: "",
    description: "",

    requiredSkills: [],
    desiredSkills: [],

    responsibilities: [],
    requirements: [],

    location: "",
    employmentType: "",
    level: "",
  });

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [result, setResult] =
    useState<AnalyzeResponse | null>(null);


  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {

    event.preventDefault();


    if (!file) {

      setError(
        "Please select a PDF resume."
      );

      return;
    }


    if (!job.title.trim()) {
      setError(
        "Please enter the job title."
      );

      return;
    }


    if (!job.description.trim()) {
      setError(
        "Please enter the job description."
      );

      return;
    }


    try {

      setLoading(true);

      setError("");

      setResult(null);


      const response = await analyzeResume({
        file,
        ...job,
        });


      setResult(response);


    } catch (error) {

      if (error instanceof Error) {

        setError(error.message);

      } else {

        setError(
          "An unexpected error occurred."
        );

      }

    } finally {

      setLoading(false);

    }

  }


  return (

    <main>

      <header>

        <h1>
          AI Resume Analyzer
        </h1>

        <p>
          Analyze how well your resume
          matches a job opportunity.
        </p>

      </header>


      <form
        onSubmit={handleSubmit}
      >

        <ResumeUpload
            file={file}
          onFileChange={setFile}
        />


        <JobForm
          data={job}
          onChange={setJob}
        />


        {error && (

          <p role="alert">

            {error}

          </p>

        )}


        <button
          type="submit"
          disabled={loading}
        >

          {loading
            ? "Analyzing..."
            : "Analyze Resume"}

        </button>


      </form>


      {result && (
        <AnalysisResult result={result} />
      )}

    </main>

  );

}


export default App;