import { useState } from "react";

interface ResumeUploadProps {
  file: File | null;
  onFileChange: (file: File | null) => void;
}

function ResumeUpload({ file, onFileChange }: ResumeUploadProps) {
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);

  function select(selected: File | undefined) {
    if (!selected) return;

    const problem =
      selected.type !== "application/pdf"
        ? "Choose a PDF file."
        : selected.size > 5 * 1024 * 1024
          ? "The PDF must be at most 5 MB."
          : "";

    setError(problem);
    onFileChange(problem ? null : selected);
  }

  return (
    <section className="panel">
      <h2>Your resume</h2>

      <label
        className={dragging ? "dropzone dragging" : "dropzone"}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          select(event.dataTransfer.files[0]);
        }}
      >
        <input
          type="file"
          accept=".pdf,application/pdf"
          onChange={(event) => {
            select(event.target.files?.[0]);
            event.target.value = "";
          }}
        />
        <strong>{file ? file.name : "Drop your PDF here or click to choose"}</strong>
        <span>{file ? "Click to replace it" : "PDF up to 5 MB"}</span>
      </label>

      {error && <p className="error-message" role="alert">{error}</p>}
    </section>
  );
}

export default ResumeUpload;
