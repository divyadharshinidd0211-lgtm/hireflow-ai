
import { useRef, useState } from "react";

function ResumeUpload({ onBack }) {
  const [files, setFiles] = useState([]);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  // Resume extraction states
  const [extractedResumes, setExtractedResumes] = useState([]);
  const [extracting, setExtracting] = useState(false);
  const [extractError, setExtractError] = useState("");

  const fileInputRef = useRef(null);

  const MAX_SIZE = 5 * 1024 * 1024;
  const MAX_FILES = 20;

  // ADD SELECTED FILES
  const addFiles = (selectedFiles) => {
    setError("");
    setResult(null);
    setExtractedResumes([]);
    setExtractError("");

    const incoming = Array.from(selectedFiles);
    const validFiles = [];
    const rejected = [];

    incoming.forEach((file) => {
      if (
        file.type !== "application/pdf" &&
        !file.name.toLowerCase().endsWith(".pdf")
      ) {
        rejected.push(`${file.name}: Only PDF files allowed`);
      } else if (file.size > MAX_SIZE) {
        rejected.push(`${file.name}: File exceeds 5 MB`);
      } else if (file.size === 0) {
        rejected.push(`${file.name}: Empty file`);
      } else {
        validFiles.push(file);
      }
    });

    setFiles((previous) => {
      const combined = [...previous];

      validFiles.forEach((file) => {
        const exists = combined.some(
          (item) =>
            item.name === file.name &&
            item.size === file.size
        );

        if (!exists) {
          combined.push(file);
        }
      });

      return combined.slice(0, MAX_FILES);
    });

    if (rejected.length > 0) {
      setError(rejected.join(". "));
    } else if (validFiles.length > 0) {
      setError("");
    }
  };

  // REMOVE SELECTED FILE
  const removeFile = (index) => {
    setFiles((previous) =>
      previous.filter((_, i) => i !== index)
    );
  };

  // UPLOAD RESUMES TO FASTAPI
  const uploadFiles = async () => {
    if (files.length === 0) {
      setError("Please select at least one PDF resume.");
      return;
    }

    setUploading(true);
    setError("");
    setResult(null);
    setExtractedResumes([]);
    setExtractError("");

    const formData = new FormData();

    files.forEach((file) => {
      formData.append("files", file);
    });

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/upload-resumes",
        {
          method: "POST",
          body: formData
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Upload failed");
      }

      setResult(data);
      setFiles([]);

    } catch (err) {
      setError(err.message || "Unable to upload resumes.");
    } finally {
      setUploading(false);
    }
  };

  // EXTRACT RESUME TEXT FROM BACKEND
  const handleExtractResumes = async () => {
    setExtracting(true);
    setExtractError("");
    setExtractedResumes([]);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/extract-resumes"
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Failed to extract resumes."
        );
      }

      setExtractedResumes(data.resumes || []);

      if (!data.success) {
        setExtractError(
          data.message || "No resumes found."
        );
      }

    } catch (err) {
      setExtractError(
        err.message || "Unable to extract resume text."
      );
    } finally {
      setExtracting(false);
    }
  };

  // FORMAT FILE SIZE
  const formatSize = (bytes) => {
    return (bytes / 1024).toFixed(1) + " KB";
  };

  return (
    <div className="upload-page">

      {/* HEADER */}
      <div className="upload-header">
        <button className="back-button" onClick={onBack}>
          ← Back to Dashboard
        </button>

        <h1>Resume Screening</h1>
        <p>Upload multiple candidate resumes for AI analysis.</p>
      </div>

      {/* PDF DROP ZONE */}
      <div
        className={`drop-zone ${dragging ? "dragging" : ""}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          addFiles(e.dataTransfer.files);
        }}
      >
        <div className="upload-icon">↑</div>

        <h2>Drag and drop your resumes here</h2>

        <p>or select PDF files from your computer</p>

        <button
          className="primary-button"
          onClick={() => fileInputRef.current?.click()}
        >
          Browse Resumes
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,application/pdf"
          multiple
          hidden
          onChange={(e) => {
            addFiles(e.target.files);
            e.target.value = "";
          }}
        />

        <small>
          PDF only · Maximum 5 MB each · Up to 20 files
        </small>
      </div>

      {/* UPLOAD ERROR */}
      {error && (
        <div className="upload-error">
          {error}
        </div>
      )}

      {/* UPLOAD SUCCESS */}
      {result && (
        <div className="upload-success">
          <h3>✓ Upload completed</h3>
          <p>{result.message}</p>
        </div>
      )}

      {/* SELECTED FILES */}
      <div className="selected-files">

        <div className="section-heading">
          <div>
            <h3>Selected Resumes ({files.length})</h3>
            <p>Review your files before uploading.</p>
          </div>

          {files.length > 0 && (
            <button
              className="text-button"
              onClick={() => setFiles([])}
            >
              Clear All
            </button>
          )}
        </div>

        {files.length === 0 ? (
          <div className="empty-files">
            No resumes selected yet.
          </div>
        ) : (
          files.map((file, index) => (
            <div
              className="file-item"
              key={`${file.name}-${index}`}
            >
              <div className="pdf-icon">PDF</div>

              <div className="file-details">
                <strong>{file.name}</strong>
                <small>{formatSize(file.size)}</small>
              </div>

              <button
                className="remove-button"
                onClick={() => removeFile(index)}
                disabled={uploading}
              >
                Remove
              </button>
            </div>
          ))
        )}

        <button
          className="upload-submit"
          onClick={uploadFiles}
          disabled={uploading || files.length === 0}
        >
          {uploading
            ? "Uploading..."
            : `Upload ${files.length} Resume(s)`}
        </button>

      </div>

      {/* RESUME EXTRACTION SECTION */}
      <div className="extraction-section">

        <div className="section-heading">
          <div>
            <h2>Resume Text Extraction</h2>
            <p>
              Extract readable text from your uploaded PDF resumes.
            </p>
          </div>
        </div>

        <button
          className="upload-submit extract-button"
          onClick={handleExtractResumes}
          disabled={extracting}
        >
          {extracting
            ? "Extracting Resumes..."
            : "Extract Resume Text"}
        </button>

        {/* EXTRACTION ERROR */}
        {extractError && (
          <div className="upload-error">
            {extractError}
          </div>
        )}

        {/* EXTRACTED RESUME RESULTS */}
        {extractedResumes.map((resume, index) => (
          <div
            className="extracted-resume"
            key={`${resume.filename}-${index}`}
          >
            <h3>
              Resume {index + 1}: {resume.filename}
            </h3>

            {resume.success ? (
              <pre>{resume.text}</pre>
            ) : (
              <p className="upload-error">
                {resume.message}
              </p>
            )}
          </div>
        ))}

        {extractedResumes.length > 0 && (
          <p className="extraction-count">
            Successfully processed{" "}
            {extractedResumes.filter((r) => r.success).length}
            {" "}out of {extractedResumes.length} resumes.
          </p>
        )}

      </div>

    </div>
  );
}

export default ResumeUpload;
