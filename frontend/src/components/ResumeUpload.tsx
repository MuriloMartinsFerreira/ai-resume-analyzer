interface ResumeUploadProps {
  file: File | null;
  onFileChange: (file: File | null) => void;
}

function ResumeUpload({
  file,
  onFileChange,
}: ResumeUploadProps) {

  function handleFileChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const selectedFile =
      event.target.files?.[0] ?? null;

    if (!selectedFile) {
      onFileChange(null);
      return;
    }

    if (selectedFile.type !== "application/pdf") {
      alert("Please select a PDF file.");
      event.target.value = "";
      onFileChange(null);
      return;
    }

    onFileChange(selectedFile);
  }

  return (
    <section>
      <h2>Your Resume</h2>

      <input
        type="file"
        accept=".pdf"
        onChange={handleFileChange}
      />

      {file && (
        <p>
          Selected file: {file.name}
        </p>
      )}
    </section>
  );
}

export default ResumeUpload;