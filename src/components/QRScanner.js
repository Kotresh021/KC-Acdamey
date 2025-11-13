import React, { useState } from 'react';

function QRScanner() {
    const [scannedData, setScannedData] = useState(null);
    const [error, setError] = useState('');

    // This is a mock function - in real app, you'd use a QR scanner library
    const handleManualVerification = (qrText) => {
        try {
            const data = JSON.parse(qrText);
            setScannedData(data);
            setError('');
        } catch (err) {
            setError('Invalid QR code data');
            setScannedData(null);
        }
    };

    return (
        <div className="qr-scanner">
            <h3>Marks Card Verification</h3>

            <div className="scanner-instructions">
                <p>Scan the QR code on the marks card to verify authenticity</p>

                {/* For demo purposes - manual input */}
                <div className="manual-verification">
                    <h4>Manual Verification (Demo)</h4>
                    <textarea
                        placeholder="Paste QR code data here..."
                        rows="4"
                        className="form-control"
                        onChange={(e) => handleManualVerification(e.target.value)}
                    />
                </div>
            </div>

            {error && (
                <div className="error-message">
                    {error}
                </div>
            )}

            {scannedData && (
                <div className="verification-result">
                    <h4>✅ Verified Marks Card</h4>
                    <div className="verified-details">
                        <p><strong>Registration No:</strong> {scannedData.regNo}</p>
                        <p><strong>Student Name:</strong> {scannedData.name}</p>
                        <p><strong>Semester:</strong> {scannedData.semester}</p>
                        <p><strong>Institution:</strong> {scannedData.institution}</p>
                        <p><strong>Program:</strong> {scannedData.program}</p>
                        <p><strong>Verified At:</strong> {new Date(scannedData.timestamp).toLocaleString()}</p>
                    </div>
                </div>
            )}
        </div>
    );
}

export default QRScanner;