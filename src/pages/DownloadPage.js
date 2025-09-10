import { useEffect, useState } from "react";

function DownloadPage() {
  const [files, setFiles] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8000/list/")
      .then((res) => res.json())
      .then((data) => setFiles(data));
  }, []);

  // Group files by doc_type
  const groupedFiles = files.reduce((acc, file) => {
    if (!acc[file.doc_type]) {
      acc[file.doc_type] = [];
    }
    acc[file.doc_type].push(file);
    return acc;
  }, {});

  // Define the order of doc types
  const docTypeOrder = [
    "Capital Call Notice",
    "Distribution Notice",
    "Valuation Report",
    "Quarterly Update",
  ];

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Download PDFs</h1>
      {files.length === 0 && <p>No PDFs uploaded yet.</p>}

      {docTypeOrder.map((type) => (
  <div
    key={type}
    style={{
      border: "1px solid #ccc",
      borderRadius: "8px",
      padding: "16px",
      marginBottom: "24px",
      backgroundColor: "#f9f9f9",
      boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
    }}
  >
    <h2 style={{ fontSize: "18px", fontWeight: "bold", marginBottom: "8px" }}>
      {type}
    </h2>
    {groupedFiles[type] ? (
      <ul style={{ listStyle: "none", paddingLeft: 0, margin: 0 }}>
        {groupedFiles[type].map((file) => (
          <li key={file.id} style={{ marginBottom: "6px" }}>
            <a
              href={`http://localhost:8000/download/${file.id}`}
              download
              style={{ color: "#1a73e8", textDecoration: "underline" }}
            >
              {file.filename}
            </a>
          </li>
        ))}
      </ul>
    ) : (
      <p style={{ color: "#888" }}>No {type.toLowerCase()}s uploaded yet.</p>
    )}
  </div>
))}
    </div>
  );
}

export default DownloadPage;
