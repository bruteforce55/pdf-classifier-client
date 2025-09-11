import { useState } from "react";
import './UploadPage.css';

function UploadPage() {
    const [files, setFiles] = useState([]);

    const handleUpload = async (event) => {
        const selectedFiles = Array.from(event.target.files);
        setFiles(selectedFiles);

        const formData = new FormData();
        for (const file of selectedFiles) {
            formData.append("file", file);
            await fetch("http://localhost:8000/upload/", {
                method: "POST",
                body: formData,
            });
        }
        alert("Upload successful!");
    };

    return (
        <div className="upload-container">
            <h1>Upload PDFs</h1>
            <div className="file-input-wrapper">
                <label className="custom-file-upload">
                    Choose Files
                    <input
                        type="file"
                        accept="application/pdf"
                        multiple
                        onChange={handleUpload}
                    />
                </label>
            </div>
            {files.length > 0 && (
                <ul className="file-list">
                    {files.map((file, i) => (
                        <li key={i}>{file.name}</li>
                    ))}
                </ul>
            )}
        </div>


    );
}

export default UploadPage;
