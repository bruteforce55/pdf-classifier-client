import { useEffect, useState } from "react";

function DownloadPage() {
  const [files, setFiles] = useState([]);
  const [openFileId, setOpenFileId] = useState(null);

  useEffect(() => {
    fetch("http://localhost:8000/list/")
      .then((res) => res.json())
      .then((data) => setFiles(data));
  }, []);

  // Helper: format dates
  const formatDate = (date) =>
    date ? new Date(date).toLocaleDateString() : null;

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
    "Unknown"
  ];

  const renderDetails = (file) => {
    switch (file.doc_type) {
      case "Capital Call Notice":
        const hasCapitalFields =
          file.fund_id || file.lp_id || file.call_date || file.call_amount;
        return (
          <>
            {hasCapitalFields ? (
              <>
                {file.fund_id && <p><b>Fund:</b> {file.fund_id}</p>}
                {file.lp_id && <p><b>LP ID:</b> {file.lp_id}</p>}
                {file.call_date && (
                  <p><b>Call Date:</b> {formatDate(file.call_date)}</p>
                )}
                {file.call_amount && (
                  <p>
                    <b>Call Amount:</b> {file.call_amount} {file.currency}
                  </p>
                )}
              </>
            ) : (
              file.summary && (
                <>
                  <p><b>Summary:</b></p>
                  <pre style={{ whiteSpace: "pre-wrap" }}>{file.summary}</pre>
                </>
              )
            )}
          </>
        );

      case "Distribution Notice":
        const hasFields =
          file.record_date ||
          file.distribution_date ||
          file.distribution_amount ||
          file.taxable_income ||
          file.tax_exempt_income ||
          file.capital_distribution;

        return (
          <>
            {hasFields ? (
              <>
                {file.record_date && (
                  <p><b>Record Date:</b> {formatDate(file.record_date)}</p>
                )}
                {file.distribution_date && (
                  <p><b>Payment Date:</b> {formatDate(file.distribution_date)}</p>
                )}
                {file.distribution_amount && (
                  <p><b>Total Distribution:</b> {file.distribution_amount} cents</p>
                )}
                {file.taxable_income && (
                  <p><b>Taxable Income:</b> {file.taxable_income} cents</p>
                )}
                {file.tax_exempt_income && (
                  <p><b>Tax-Exempt Income:</b> {file.tax_exempt_income} cents</p>
                )}
                {file.capital_distribution && (
                  <p><b>Capital Distribution:</b> {file.capital_distribution} cents</p>
                )}
              </>
            ) : (
              <p><b>Summary:</b> {file.summary}</p>
            )}
          </>
        );

      case "Valuation Report":
        const hasValuationFields = file.company || file.valuation;
        return (
          <>
            {hasValuationFields ? (
              <>
                {file.company && <p><b>Company:</b> {file.company}</p>}
                {file.valuation && (
                  <p>
                    <b>Valuation:</b> {file.valuation} {file.currency}
                  </p>
                )}
              </>
            ) : (
              <p><b>Summary:</b> {file.summary}</p>
            )}
          </>
        );

      case "Quarterly Update":
        const hasQuarterlyFields = file.quarter;
        return (
          <>
            {hasQuarterlyFields ? (
              <>
                {file.quarter && <p><b>Quarter:</b> {file.quarter}</p>}
                {file.summary && (
                  <>
                    <p><b>Summary:</b></p>
                    <pre style={{ whiteSpace: "pre-wrap" }}>{file.summary}</pre>
                  </>
                )}
              </>
            ) : (
              file.summary && (
                <>
                  <p><b>Summary:</b></p>
                  <pre style={{ whiteSpace: "pre-wrap" }}>{file.summary}</pre>
                </>
              )
            )}
          </>
        );

      default: // Unknown & fallback
            const hasUnknownFields = false; // always fallback
            return (
              <>
                {hasUnknownFields ? null : file.summary ? (
                  <>
                    <p><b>Summary:</b></p>
                    <pre style={{ whiteSpace: "pre-wrap" }}>{file.summary}</pre>
                  </>
                ) : (
                  <p>No structured data extracted yet.</p>
                )}
              </>
            );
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
            {type === "Unknown" ? "Others" : type}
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
