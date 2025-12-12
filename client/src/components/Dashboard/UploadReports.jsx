import React, { useState } from 'react';
import { Upload, FileText } from 'lucide-react';

function UploadReports({ userData, onUploadSuccess }) {
    const [selectedFile, setSelectedFile] = useState(null);
    const [description, setDescription] = useState('');
    const [uploading, setUploading] = useState(false);

    const handleFileSelect = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        if (file.size > 10 * 1024 * 1024) {
            alert('File size must be less than 10MB');
            return;
        }

        const allowedTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
        if (!allowedTypes.includes(file.type)) {
            alert('Only PDF, JPG, and PNG files are allowed');
            return;
        }

        setSelectedFile(file);
    };

    const handleUpload = async () => {
    if (!selectedFile) {
        alert('Please select a file first');
        return;
    }

    setUploading(true);

    try {
        const formData = new FormData();
        formData.append('File', selectedFile);
        formData.append('Patient_Id', userData.patientId);
        formData.append('Description', description);

        const response = await fetch('https://localhost:7066/api/Reports/upload', {
            method: 'POST',
            body: formData
        });

        // Backend returns plain text
        const message = await response.text();

        if (!response.ok) {
            throw new Error(message);
        }

        alert("Report uploaded successfully!");

        const res = await fetch(`https://localhost:7066/api/Reports/${userData.patientId}`);
        const reports = await res.json();

        const last = reports[0];

        onUploadSuccess({
            //id: last.id,
            //name: last.report_Name,
            // description: last.description,
            // date: new Date(last.uploaded_at).toLocaleString()
        });

        // Reset UI
        setSelectedFile(null);
        setDescription('');

    } catch (error) {
        console.error("Upload error:", error);
        alert("Failed to upload report. Please try again.");
    } finally {
        setUploading(false);
    }
};


    return (
        <div className="content-card">
            <div className="card-header">
                <h3>Upload Medical Report</h3>
            </div>

            <label htmlFor="file-upload" className="upload-area">
                <div className="upload-icon"><Upload size={28} /></div>
                <h4>Click to upload or drag and drop</h4>
                <p>PDF, JPG, PNG up to 10MB</p>
            </label>

            <input
                id="file-upload"
                type="file"
                className="file-input"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleFileSelect}
            />

            {selectedFile && (
                <>
                    <div className="selected-file">
                        <FileText size={20} />
                        <div className="file-details">
                            <span className="file-name">{selectedFile.name}</span>
                            <span className="file-size">
                                {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                            </span>
                        </div>
                    </div>
                    <input
                        type="text"
                        placeholder="Description (optional)"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                    <button
                        className="btn-upload"
                        onClick={handleUpload}
                        disabled={uploading}
                    >
                        {uploading ? 'Uploading...' : 'Upload Report'}
                    </button>
                </>
            )}
        </div>
    );
}

export default UploadReports;
