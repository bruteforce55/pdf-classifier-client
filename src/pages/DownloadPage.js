import { useEffect, useState } from "react";

function DownloadPage() {
  const [files, setFiles] = useState([]);
  const [openFileId, setOpenFileId] = useState(null); // ✅ track which file is expanded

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
      {files.length === 0 && <p>No PDFs uploaded yet.</p>}

      {docTypeOrder.map((type) => (
        <div
          key={type}
          style={{
            display: "flex",
            justifyContent: "center",
            flexDirection: "column",
          }}
        >
          <h2
            style={{
              fontSize: "18px",
              fontWeight: "bold",
              marginBottom: "8px",
              display: "flex",
              justifyContent: "center",
              color: "#00006a",
            }}
          >
            {type}
          </h2>

          <div
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "16px",
              marginBottom: "24px",
              backgroundColor: "#00006a",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
              display: "flex",
              alignSelf: "center",
              width: "70%",
            }}
          >
            {groupedFiles[type] ? (
              <ul style={{ listStyle: "none", paddingLeft: 0, margin: 0 }}>
                {groupedFiles[type].map((file) => (
                  <li
                    key={file.id}
                    style={{
                      marginBottom: "16px",
                      color: "#eee",
                    }}
                  >
                    {file.filename}

                    {/* View Button */}
                    <button
                      onClick={() =>
                        setOpenFileId(openFileId === file.id ? null : file.id)
                      }
                      style={{
                        backgroundColor: "white",
                        color: "#1a73e8",
                        padding: "8px 16px",
                        border: "none",
                        borderRadius: "6px",
                        cursor: "pointer",
                        marginInline: "25px",
                      }}
                    >
                      {openFileId === file.id ? "Hide" : "View"}
                    </button>

                    {/* Download Button */}
                    <button
                      onClick={() =>
                        (window.location.href = `http://localhost:8000/download/${file.id}`)
                      }
                      style={{
                        backgroundColor: "#1a73e8",
                        color: "white",
                        padding: "8px 16px",
                        border: "none",
                        borderRadius: "6px",
                        cursor: "pointer",
                      }}
                    >
                      Download
                    </button>

                    {/* File details Display area*/}
                    {openFileId === file.id && (
                      <div
                        style={{
                          backgroundColor: "#f4f4f4",
                          padding: "12px",
                          borderRadius: "8px",
                          whiteSpace: "pre-wrap",
                          fontFamily: "monospace",
                          marginTop: "10px",
                          color: "#000",
                        }}
                      >
                        {JSON.stringify(file, null, 2)}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p style={{ color: "#888" }}>
                No {type.toLowerCase()}s uploaded yet.
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default DownloadPage;
