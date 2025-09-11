import { useEffect, useState } from "react";

function DownloadPage() {
  const [files, setFiles] = useState([]);
  const [openFileId, setOpenFileId] = useState(null); // ✅ track which file is expanded

  useEffect(() => {
    fetch("http://localhost:8000/list/")
      .then((res) => res.json())
      .then((data) => setFiles(data));
  }, []);

  //grouping files based on doc_type
  const groupedFiles = files.reduce((acc, file) => {
    if (!acc[file.doc_type]) {
      acc[file.doc_type] = [];
    }
    acc[file.doc_type].push(file);
    return acc;
  }, {});

  // Defining the order of doc types
  const docTypeOrder = [
    "Capital Call Notice",
    "Distribution Notice",
    "Valuation Report",
    "Quarterly Update",
  ];

  const renderDetails = (file) => {
    switch (file.doc_type) {
      case "Capital Call Notice":
        return (
          <>
            <p><b>Fund:</b> {file.fund_id}</p>
            <p><b>LP ID:</b> {file.lp_id}</p>
            <p><b>Call Date:</b> {file.call_date}</p>
            <p><b>Call Amount:</b> {file.call_amount} {file.currency}</p>
          </>
        );

      case "Distribution Notice":
        return (
          <>
            <p><b>Record Date:</b> {file.record_date}</p>
            <p><b>Payment Date:</b> {file.distribution_date}</p>
            <p><b>Total Distribution:</b> {file.distribution_amount} cents</p>
            <p><b>Taxable Income:</b> {file.taxable_income} cents</p>
            <p><b>Tax-Exempt Income:</b> {file.tax_exempt_income} cents</p>
            <p><b>Capital Distribution:</b> {file.capital_distribution} cents</p>
          </>
        );

      case "Valuation Report":
        return (
          <>
            <p><b>Company:</b> {file.company}</p>
            <p><b>Valuation:</b> {file.valuation} {file.currency}</p>
          </>
        );

      case "Quarterly Update":
        return (
          <>
            <p><b>Quarter:</b> {file.quarter}</p>
            <p><b>Summary:</b></p>
            <pre style={{ whiteSpace: "pre-wrap" }}>{file.summary}</pre>
          </>
        );

      default:
        return <pre>{JSON.stringify(file, null, 2)}</pre>;
    }
  };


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
                        {renderDetails(file)}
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
