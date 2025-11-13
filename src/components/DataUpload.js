import React, { useState } from 'react';

function DataUpload({ API_BASE }) {
    const [uploadType, setUploadType] = useState('students');
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [result, setResult] = useState(null);

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
        setResult(null);
    };

    const handleUpload = async () => {
        if (!file) {
            alert('Please select a file');
            return;
        }

        setUploading(true);
        const formData = new FormData();
        formData.append('file', file);

        try {
            let endpoint = '';
            switch (uploadType) {
                case 'students':
                    endpoint = `${API_BASE}/api/admin/upload-students`;
                    break;
                case 'marks':
                    endpoint = `${API_BASE}/api/admin/upload-marks`;
                    break;
                case 'results':
                    endpoint = `${API_BASE}/api/admin/upload-results`;
                    break;
                default:
                    return;
            }

            const response = await fetch(endpoint, {
                method: 'POST',
                body: formData,
            });

            const data = await response.json();

            if (response.ok) {
                setResult(data);
                alert('Upload completed successfully!');
            } else {
                alert('Upload failed: ' + data.error);
            }
        } catch (error) {
            alert('Upload error: ' + error.message);
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="data-upload">
            <h3>Upload Data</h3>

            <div className="upload-form">
                <div className="form-group">
                    <label>Data Type:</label>
                    <select
                        value={uploadType}
                        onChange={(e) => setUploadType(e.target.value)}
                        className="form-control"
                    >
                        <option value="students">Students Data</option>
                        <option value="marks">Marks Data</option>
                        <option value="results">Results Summary</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>CSV File:</label>
                    <input
                        type="file"
                        accept=".csv"
                        onChange={handleFileChange}
                        className="form-control"
                    />
                    <small>
                        Supported format: CSV files with appropriate columns
                    </small>
                </div>

                <button
                    onClick={handleUpload}
                    disabled={uploading || !file}
                    className="btn btn-primary"
                >
                    {uploading ? 'Uploading...' : 'Upload Data'}
                </button>
            </div>

            {result && (
                <div className="upload-result">
                    <h4>Upload Summary</h4>
                    <div className="result-stats">
                        <p><strong>Total Records:</strong> {result.summary.totalRecords}</p>
                        <p><strong>Processed:</strong> {result.summary.processed}</p>
                        <p><strong>Errors:</strong> {result.summary.errors}</p>
                    </div>

                    {result.summary.errors > 0 && (
                        <div className="error-details">
                            <h5>Error Details:</h5>
                            {result.summary.errorDetails.map((error, index) => (
                                <div key={index} className="error-item">
                                    <p><strong>Row {error.row}:</strong> {error.error}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}

            <div className="upload-instructions">
                <h4>CSV Format Instructions:</h4>

                {uploadType === 'students' && (
                    <div>
                        <p><strong>Required Columns:</strong> Reg. No., Student Name, Father Name, Date of birth, Gender</p>
                        <p><strong>Optional Columns:</strong> Mobile No., Email, village, city, taluk, district, pin code</p>
                    </div>
                )}

                {uploadType === 'marks' && (
                    <div>
                        <p><strong>Required Columns:</strong> Reg. No., Sem Sr, QP-CODE, SUBJECT NAME, Marks (IA/Tr/Pr), Result, Credit, Grade</p>
                    </div>
                )}

                {uploadType === 'results' && (
                    <div>
                        <p><strong>Required Columns:</strong> Reg. No., Semester, Total Credit Applied, Total Credit Earned, SGPA, Final Result</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default DataUpload;