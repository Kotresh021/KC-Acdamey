import React, { useState } from 'react';
import MarksCard from './MarksCard';

function MarksCardGenerator() {
    const [regNo, setRegNo] = useState('');
    const [semester, setSemester] = useState('4');
    const [loading, setLoading] = useState(false);
    const [student, setStudent] = useState(null);
    const [marks, setMarks] = useState(null);
    const [summary, setSummary] = useState(null);
    const [error, setError] = useState('');

    const generateMarksCard = async () => {
        if (!regNo.trim()) {
            alert('Please enter registration number');
            return;
        }

        setLoading(true);
        setError('');

        try {
            // Fetch student data
            const studentResponse = await fetch(`/api/students/${regNo.toUpperCase()}`);
            if (!studentResponse.ok) {
                throw new Error('Student not found');
            }
            const studentData = await studentResponse.json();
            setStudent(studentData);

            // Fetch marks data
            const marksResponse = await fetch(`/api/marks/${regNo.toUpperCase()}/semester/${semester}`);
            const marksData = await marksResponse.json();
            setMarks(marksData);

            // Fetch results summary
            const summaryResponse = await fetch(`/api/results/${regNo.toUpperCase()}/summary`);
            const summaryData = await summaryResponse.json();
            const currentSemSummary = summaryData.find(s => s.semester === parseInt(semester));
            setSummary(currentSemSummary);

        } catch (error) {
            console.error('Error generating marks card:', error);
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="marks-card-generator">
            <h3>Generate Marks Card</h3>

            <div className="generator-form">
                <div className="form-group">
                    <label>Registration Number:</label>
                    <input
                        type="text"
                        value={regNo}
                        onChange={(e) => setRegNo(e.target.value)}
                        placeholder="e.g., 172CS23001"
                        className="form-control"
                    />
                </div>

                <div className="form-group">
                    <label>Semester:</label>
                    <select
                        value={semester}
                        onChange={(e) => setSemester(e.target.value)}
                        className="form-control"
                    >
                        <option value="1">Semester 1</option>
                        <option value="2">Semester 2</option>
                        <option value="3">Semester 3</option>
                        <option value="4">Semester 4</option>
                        <option value="5">Semester 5</option>
                        <option value="6">Semester 6</option>
                    </select>
                </div>

                <button
                    onClick={generateMarksCard}
                    disabled={loading || !regNo}
                    className="btn btn-primary"
                >
                    {loading ? 'Generating...' : 'Generate Marks Card'}
                </button>
            </div>

            {error && (
                <div className="error-message">
                    Error: {error}
                </div>
            )}

            {student && marks && (
                <div className="marks-card-container">
                    <div className="watermark-notice no-print">
                        *** THIS IS NOT AN ORIGINAL MARKS CARD ***
                    </div>
                    <MarksCard
                        student={student}
                        marks={marks}
                        summary={summary}
                    />
                </div>
            )}
        </div>
    );
}

export default MarksCardGenerator;