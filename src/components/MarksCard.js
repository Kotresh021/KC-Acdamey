import React from 'react';
import { QRCodeSVG } from 'qrcode.react'; // Use named export

function MarksCard({ student, marks, summary }) {
    if (!student || !marks || marks.length === 0) {
        return <div className="no-data">No marks data available</div>;
    }

    // Calculate totals
    const totalCreditsApplied = marks.reduce((sum, mark) => sum + (mark.credits || 0), 0);
    const totalCreditsEarned = marks.reduce((sum, mark) => sum + (mark.result === 'P' ? mark.credits : 0), 0);

    // Generate QR code data
    const qrData = JSON.stringify({
        regNo: student.reg_no,
        name: student.student_name,
        semester: marks[0]?.semester || 4,
        institution: student.institution || 'Government Polytechnic Kampli',
        program: student.program || 'Computer Science',
        timestamp: new Date().toISOString(),
        type: 'Karnataka Marks Card'
    });

    return (
        <div className="marks-card-official">
            {/* Header Section */}
            <div className="marks-header">
                <div className="header-left">
                    <span className="marks-card-no">No: CS{student.reg_no}S1</span>
                </div>
                <div className="header-center">
                    <img
                        src="/karnataka-seal.png"
                        alt="Government of Karnataka Seal"
                        className="government-seal"
                        onError={(e) => {
                            e.target.style.display = 'none';
                        }}
                    />
                    <h2>GOVERNMENT OF KARNATAKA</h2>
                    <p>ತಾಂತ್ರಿಕ ಶಿಕ್ಷಣ ಇಲಾಖೆ, ಬೆಂಗಳೂರು</p>
                    <p>DEPARTMENT OF TECHNICAL EDUCATION, BENGALURU</p>
                    <p>BOARD OF TECHNICAL EXAMINATIONS</p>
                </div>
                <div className="header-right">
                    <div className="student-photo">
                        <div className="photo-placeholder">
                            STUDENT<br />PHOTO
                        </div>
                    </div>
                </div>
            </div>

            {/* Title Section */}
            <div className="title-section">
                <h3>PROVISIONAL MARKS CARD</h3>
                <p className="exam-details">SEMESTER EXAMINATIONS Apr/May-2024</p>
            </div>

            {/* Student Details Section */}
            <div className="student-details-section">
                <div className="qr-code">
                    <QRCodeSVG
                        value={qrData}
                        size={70}
                        level="H" // High error correction
                        includeMargin={true}
                        bgColor="#ffffff"
                        fgColor="#000000"
                    />
                </div>

                <div className="details-grid">
                    <div className="detail-row">
                        <span className="label">Programme</span>
                        <span className="colon">:</span>
                        <span className="value">{student.program || 'Computer Science and Engineering'}</span>
                    </div>
                    <div className="detail-row">
                        <span className="label">Name of Candidate</span>
                        <span className="colon">:</span>
                        <span className="value">{student.student_name}</span>
                    </div>
                    <div className="detail-row">
                        <span className="label">Father's Name</span>
                        <span className="colon">:</span>
                        <span className="value">{student.father_name}</span>
                    </div>
                    <div className="detail-row double-column">
                        <div className="detail-half">
                            <span className="label">Name of Institution</span>
                            <span className="colon">:</span>
                            <span className="value">{student.institution || 'Government Polytechnic Kampli'}</span>
                        </div>
                        <div className="detail-half">
                            <span className="label">Register No.</span>
                            <span className="colon">:</span>
                            <span className="value">{student.reg_no}</span>
                        </div>
                    </div>
                    <div className="detail-row">
                        <span className="label">Date of Result</span>
                        <span className="colon">:</span>
                        <span className="value">{new Date().toLocaleDateString('en-GB')}</span>
                    </div>
                </div>
            </div>

            {/* Rest of the component remains the same */}
            {/* Marks Table */}
            <div className="marks-table-section">
                <table className="marks-table">
                    <thead>
                        <tr>
                            <th rowSpan="2">Sem</th>
                            <th rowSpan="2">SNo</th>
                            <th rowSpan="2">COURSE Code & COURSE TITLE</th>
                            <th colSpan="2">Credits</th>
                            <th rowSpan="2">Grade Points</th>
                            <th rowSpan="2">Grade Awarded</th>
                        </tr>
                        <tr>
                            <th>Applied</th>
                            <th>Earned</th>
                        </tr>
                    </thead>
                    <tbody>
                        {marks.map((mark, index) => (
                            <tr key={mark._id || index}>
                                <td>{mark.semester || 4}</td>
                                <td>{index + 1}</td>
                                <td className="course-title">
                                    {mark.subject_code} {mark.subject_name}
                                </td>
                                <td>{mark.credits || 0}</td>
                                <td>{mark.result === 'P' ? mark.credits : 0}</td>
                                <td>{mark.grade || '-'}</td>
                                <td>{mark.result || '-'}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Summary Table */}
            <div className="summary-table-section">
                <table className="summary-table">
                    <thead>
                        <tr>
                            <th rowSpan="2">Semester</th>
                            <th>I</th>
                            <th>II</th>
                            <th>III</th>
                            <th>IV</th>
                            <th>V</th>
                            <th>VI</th>
                            <th colSpan="2">Cumulative</th>
                        </tr>
                        <tr>
                            <th></th>
                            <th></th>
                            <th></th>
                            <th></th>
                            <th></th>
                            <th></th>
                            <th colSpan="2">Upto This Exam</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="semester-label">Credit Applied</td>
                            <td>{summary?.sem1_credits_applied || '-'}</td>
                            <td>{summary?.sem2_credits_applied || '-'}</td>
                            <td>{summary?.sem3_credits_applied || '-'}</td>
                            <td>{totalCreditsApplied}</td>
                            <td>-</td>
                            <td>-</td>
                            <td className="cumulative-label">Credit Earned</td>
                            <td>{summary?.total_credits_earned || totalCreditsEarned}</td>
                        </tr>
                        <tr>
                            <td className="semester-label">Credit Earned</td>
                            <td>{summary?.sem1_credits_earned || '-'}</td>
                            <td>{summary?.sem2_credits_earned || '-'}</td>
                            <td>{summary?.sem3_credits_earned || '-'}</td>
                            <td>{totalCreditsEarned}</td>
                            <td>-</td>
                            <td>-</td>
                            <td className="cumulative-label">CGPA</td>
                            <td>{summary?.overall_cgpa || '-'}</td>
                        </tr>
                        <tr>
                            <td className="semester-label">Σ (Ci X Gi) Earned</td>
                            <td>{summary?.sem1_grade_points || '-'}</td>
                            <td>{summary?.sem2_grade_points || '-'}</td>
                            <td>{summary?.sem3_grade_points || '-'}</td>
                            <td>{marks.reduce((sum, mark) => sum + ((mark.credits || 0) * (getGradePoint(mark.grade) || 0)), 0)}</td>
                            <td>-</td>
                            <td>-</td>
                            <td className="cumulative-label">% Conversion</td>
                            <td>{summary?.percentage || calculatePercentage(summary?.overall_cgpa)}</td>
                        </tr>
                        <tr>
                            <td className="semester-label">SGPA (Attempts)</td>
                            <td>{summary?.sem1_sgpa || '-'}</td>
                            <td>{summary?.sem2_sgpa || '-'}</td>
                            <td>{summary?.sem3_sgpa || '-'}</td>
                            <td>{calculateSGPA(marks)}</td>
                            <td>-</td>
                            <td>-</td>
                            <td className="cumulative-label">Result</td>
                            <td>{summary?.final_result || 'PASS'}</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            {/* Bridge Courses Section */}
            <div className="bridge-courses-section">
                <div className="bridge-header">BRIDGE COURSES</div>
                <table className="bridge-table">
                    <thead>
                        <tr>
                            <th>Sem</th>
                            <th>SNo</th>
                            <th>COURSE Code & COURSE TITLE</th>
                            <th>Result</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td></td>
                            <td></td>
                            <td colSpan="2" className="no-bridge-text">
                                NO Bridge Subject Appearance
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            {/* Footer Section */}
            <div className="marks-card-footer">
                <div className="note-section">
                    <p className="note">
                        Note: Verify this Marks Card as per GO Regulations of Diploma Programme for the Curriculum - 2020 Rules
                        and if any discrepancy bring it to the notice of Secretary BTE Karnataka immediately.
                    </p>
                </div>
                <div className="signature-section">
                    <div className="signature-item">
                        <p>Signature of the Candidate</p>
                        <p className="issue-date">Issued on: {new Date().toLocaleDateString('en-GB')} {new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</p>
                    </div>
                    <div className="signature-item">
                        <p>Signature of the HOD</p>
                    </div>
                    <div className="signature-item">
                        <p>Signature of the Principal</p>
                    </div>
                </div>
            </div>

            {/* Print Button */}
            <div className="print-section no-print">
                <button
                    onClick={() => window.print()}
                    className="btn btn-primary print-btn"
                >
                    🖨️ Print Marks Card
                </button>
            </div>
        </div>
    );
}

// Helper functions
function getGradePoint(grade) {
    const gradePoints = {
        'A+': 10, 'A': 9, 'B+': 8, 'B': 7, 'C+': 6, 'C': 5, 'D': 4, 'F': 0
    };
    return gradePoints[grade] || 0;
}

function calculateSGPA(marks) {
    const totalCredits = marks.reduce((sum, mark) => sum + (mark.credits || 0), 0);
    const totalGradePoints = marks.reduce((sum, mark) => sum + ((mark.credits || 0) * getGradePoint(mark.grade)), 0);
    return totalCredits > 0 ? (totalGradePoints / totalCredits).toFixed(2) : '0.00';
}

function calculatePercentage(cgpa) {
    if (!cgpa) return '-';
    return (parseFloat(cgpa) * 9.5).toFixed(1);
}

export default MarksCard;