import { useState } from "react";

import { analyzeResume } from "./services/api";

import type {
  AnalyzeResponse
} from "./types/api";


function App() {

  const [file, setFile] =
    useState<File | null>(null);

  const [title, setTitle] =
    useState("");

  const [company, setCompany] =
    useState("");

  const [description, setDescription] =
    useState("");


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


    if (!title.trim()) {

      setError(
        "Please enter the job title."
      );

      return;
    }


    if (!description.trim()) {

      setError(
        "Please enter the job description."
      );

      return;
    }


    try {

      setLoading(true);

      setError("");

      setResult(null);


      const response =
        await analyzeResume({

          file,

          title,

          company,

          description,

          requiredSkills: [],

          desiredSkills: [],

          responsibilities: [],

          requirements: [],

          location: "",

          employmentType: "",

          level: ""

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

        <section>

          <h2>
            Your Resume
          </h2>


          <input
            type="file"
            accept=".pdf"
            onChange={(event) => {

              const selectedFile =
                event.target.files?.[0] ?? null;

              setFile(selectedFile);

            }}
          />


          {file && (

            <p>
              Selected file: {file.name}
            </p>

          )}

        </section>


        <section>

          <h2>
            Job Information
          </h2>


          <div>

            <label htmlFor="title">
              Job Title *
            </label>

            <input
              id="title"
              type="text"
              value={title}
              onChange={(event) =>
                setTitle(
                  event.target.value
                )
              }
            />

          </div>


          <div>

            <label htmlFor="company">
              Company
            </label>

            <input
              id="company"
              type="text"
              value={company}
              onChange={(event) =>
                setCompany(
                  event.target.value
                )
              }
            />

          </div>


          <div>

            <label htmlFor="description">
              Job Description *
            </label>

            <textarea
              id="description"
              value={description}
              onChange={(event) =>
                setDescription(
                  event.target.value
                )
              }
            />

          </div>

        </section>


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

        <section>

          <h2>
            Analysis Result
          </h2>


          <h3>
            Score: {result.analysis.score}
          </h3>


          <p>
            {result.analysis.summary}
          </p>


          <h4>
            Matched Skills
          </h4>

          <ul>

            {result.analysis.matched_skills.map(
              (skill) => (

                <li key={skill}>
                  {skill}
                </li>

              )
            )}

          </ul>


          <h4>
            Missing Skills
          </h4>

          <ul>

            {result.analysis.missing_skills.map(
              (skill) => (

                <li key={skill}>
                  {skill}
                </li>

              )
            )}

          </ul>


          <h4>
            Strengths
          </h4>

          <ul>

            {result.analysis.strengths.map(
              (strength) => (

                <li key={strength}>
                  {strength}
                </li>

              )
            )}

          </ul>


          <h4>
            Recommendations
          </h4>

          <ul>

            {result.analysis.recommendations.map(
              (recommendation) => (

                <li key={recommendation}>
                  {recommendation}
                </li>

              )
            )}

          </ul>

        </section>

      )}

    </main>

  );

}


export default App;