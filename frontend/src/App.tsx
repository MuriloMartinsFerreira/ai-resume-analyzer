import { useState } from "react";
import { analyzeResume } from "./services/api";

function App() {

  const [file, setFile] = useState<File | null>(null);

  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [description, setDescription] = useState("");

  const [loading, setLoading] = useState(false);

  async function handleSubmit(
    event: React.FormEvent
  ) {
    event.preventDefault();

    if (!file) {
      alert("Please select a resume.");
      return;
    }

    try {

      setLoading(true);

      const result = await analyzeResume({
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
        level: "",
      });

      console.log(result);

    } catch (error) {

      console.error(error);

      alert(
        "An error occurred while analyzing the resume."
      );

    } finally {
      setLoading(false);
    }
  }

  return (
    <main>

      <h1>AI Resume Analyzer</h1>

      <form onSubmit={handleSubmit}>

        <section>
          <h2>Your Resume</h2>

          <input
            type="file"
            accept=".pdf"
            onChange={(event) => {
              setFile(
                event.target.files?.[0] ?? null
              );
            }}
          />
        </section>

        <section>

          <h2>Job Information</h2>

          <input
            type="text"
            placeholder="Job title"
            value={title}
            onChange={(event) =>
              setTitle(event.target.value)
            }
          />

          <input
            type="text"
            placeholder="Company"
            value={company}
            onChange={(event) =>
              setCompany(event.target.value)
            }
          />

          <textarea
            placeholder="Job description"
            value={description}
            onChange={(event) =>
              setDescription(event.target.value)
            }
          />

        </section>

        <button
          type="submit"
          disabled={loading}
        >
          {loading
            ? "Analyzing..."
            : "Analyze Resume"}
        </button>

      </form>

    </main>
  );
}

export default App;