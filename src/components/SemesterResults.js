import React, { useState } from 'react';

function SemesterResults() {
    const [regNo, setRegNo] = useState('');
    const [dob, setDob] = useState('');
    const [semester, setSemester] = useState('4');
    const [loading, setLoading] = useState(false);
    const [marks, setMarks] = useState(null);
    const [student, setStudent] = useState(null);
    const [error, setError] = useState('');
    const [summary, setSummary] = useState(null);

    const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

    // Function to convert DD-MM-YYYY to YYYY-MM-DD for comparison
    const convertToYYYYMMDD = (dateString) => {
        if (!dateString) return '';

        // Convert from DD-MM-YYYY to YYYY-MM-DD
        const parts = dateString.split('-');
        if (parts.length === 3) {
            const day = parts[0].padStart(2, '0');
            const month = parts[1].padStart(2, '0');
            const year = parts[2];
            return `${year}-${month}-${day}`;
        }

        return dateString;
    };

    // Function to format date for display
    const formatDateForDisplay = (dateString) => {
        if (!dateString) return 'Not available';

        const parts = dateString.split('-');
        if (parts.length === 3) {
            // If in YYYY-MM-DD format, convert to DD-MM-YYYY for display
            if (dateString.match(/^\d{4}-\d{2}-\d{2}$/)) {
                return `${parts[2]}-${parts[1]}-${parts[0]}`;
            }
            // If in DD-MM-YYYY format, return as is
            return dateString;
        }
        return dateString;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!regNo.trim() || !dob) {
            setError('Please fill in all fields');
            return;
        }

        setLoading(true);
        setError('');
        setMarks(null);
        setStudent(null);
        setSummary(null);

        try {
            console.log('📊 Fetching results for:', { regNo: regNo.toUpperCase(), semester });

            // Step 1: Verify student exists
            const studentResponse = await fetch(`${API_BASE}/api/students/${regNo.toUpperCase()}`);

            if (!studentResponse.ok) {
                throw new Error('Student not found. Please check your registration number.');
            }

            const studentData = await studentResponse.json();

            // Convert both dates to YYYY-MM-DD for comparison
            const inputDob = convertToYYYYMMDD(dob);
            const studentDob = convertToYYYYMMDD(studentData.dob);

            console.log('Input DOB:', dob, '->', inputDob);
            console.log('Student DOB:', studentData.dob, '->', studentDob);

            // Verify DOB
            if (inputDob !== studentDob) {
                throw new Error(`Date of birth does not match. Expected: ${formatDateForDisplay(studentData.dob)}`);
            }

            setStudent(studentData);

            // Step 2: Fetch marks for the selected semester
            const marksResponse = await fetch(`${API_BASE}/api/marks/${regNo.toUpperCase()}/semester/${semester}`);

            if (marksResponse.ok) {
                const marksData = await marksResponse.json();
                console.log('📝 Marks data:', marksData);

                if (marksData.length === 0) {
                    throw new Error(`No marks data found for Semester ${semester}`);
                }

                setMarks(marksData);
            } else {
                throw new Error(`No marks data available for Semester ${semester}`);
            }

            // Step 3: Try to fetch results summary
            try {
                const summaryResponse = await fetch(`${API_BASE}/api/results/${regNo.toUpperCase()}/summary`);
                if (summaryResponse.ok) {
                    const summaryData = await summaryResponse.json();
                    const currentSemSummary = summaryData.find(s => s.semester === parseInt(semester));
                    setSummary(currentSemSummary);
                }
            } catch (summaryError) {
                console.log('Summary not available:', summaryError);
                // Continue without summary
            }

        } catch (err) {
            console.error('❌ Error fetching results:', err);
            setError(err.message || 'Unable to fetch results. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const calculateSGPA = (marks) => {
        if (!marks || marks.length === 0) return '0.00';

        let totalCredits = 0;
        let totalGradePoints = 0;

        marks.forEach(mark => {
            if (mark.result === 'P' && mark.credits && mark.grade) {
                const gradePoint = getGradePoint(mark.grade);
                totalCredits += mark.credits;
                totalGradePoints += mark.credits * gradePoint;
            }
        });

        return totalCredits > 0 ? (totalGradePoints / totalCredits).toFixed(2) : '0.00';
    };

    const getGradePoint = (grade) => {
        const gradePoints = {
            'A+': 10, 'A': 9, 'B+': 8, 'B': 7, 'C+': 6, 'C': 5, 'D': 4, 'F': 0
        };
        return gradePoints[grade] || 0;
    };

    const handleReset = () => {
        setRegNo('');
        setDob('');
        setSemester('4');
        setMarks(null);
        setStudent(null);
        setSummary(null);
        setError('');
    };

    const sgpa = marks ? calculateSGPA(marks) : '0.00';
    const totalCredits = marks ? marks.reduce((sum, mark) => sum + (mark.credits || 0), 0) : 0;
    const creditsEarned = marks ? marks.reduce((sum, mark) => sum + (mark.result === 'P' ? mark.credits : 0), 0) : 0;

    return (
        <div className="form-container">
            <h2 className="text-center mb-2">
                <i className="fas fa-graduation-cap text-green-600 mr-2"></i>
                Semester Results
            </h2>
            <p className="text-center text-gray-600 mb-6">
                Check your semester-wise results and marks
            </p>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Registration Number *</label>
                    <input
                        type="text"
                        value={regNo}
                        onChange={(e) => setRegNo(e.target.value)}
                        required
                        placeholder="172CS23001"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    />
                </div>

                <div className="form-group">
                    <label>Date of Birth *</label>
                    <input
                        type="text"
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                        required
                        placeholder="DD-MM-YYYY"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                        Enter your date of birth in DD-MM-YYYY format
                    </p>
                </div>

                <div className="form-group">
                    <label>Select Semester</label>
                    <select
                        value={semester}
                        onChange={(e) => setSemester(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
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
                    type="submit"
                    className="btn w-full py-3 bg-green-600 hover:bg-green-700 disabled:bg-green-400"
                    disabled={loading}
                >
                    {loading ? (
                        <>
                            <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mx-auto"></div>
                            Fetching Results...
                        </>
                    ) : (
                        `View Semester ${semester} Results`
                    )}
                </button>
            </form>

            {error && (
                <div className="error mt-4">
                    <div className="flex items-center">
                        <span className="text-red-500 mr-2">❌</span>
                        <span>{error}</span>
                    </div>
                </div>
            )}

            {student && (
                <div className="mt-6 p-6 bg-white rounded-xl shadow-lg border border-blue-200">
                    <h3 className="text-xl font-bold text-blue-700 mb-4 border-b pb-2">
                        Student Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <p><strong>Name:</strong> {student.student_name}</p>
                            <p><strong>Registration No:</strong> {student.reg_no}</p>
                            <p><strong>Date of Birth:</strong> {formatDateForDisplay(student.dob)}</p>
                        </div>
                        <div>
                            <p><strong>Program:</strong> {student.program || 'Computer Science'}</p>
                            <p><strong>Institution:</strong> {student.institution || 'Government Polytechnic Kampli'}</p>
                            <p><strong>Semester:</strong> {semester}</p>
                        </div>
                    </div>
                    <div className="mt-3 p-2 bg-green-50 rounded">
                        <p className="text-green-700 text-sm">✅ Student verified successfully</p>
                    </div>
                </div>
            )}

            {marks && marks.length > 0 && (
                <div className="mt-6 p-6 bg-white rounded-xl shadow-lg border border-green-200">
                    <div className="flex justify-between items-center mb-4 border-b pb-2">
                        <h3 className="text-xl font-bold text-green-700">
                            Semester {semester} Results
                        </h3>
                        <div className="text-right">
                            <p className="text-sm text-gray-600">SGPA: <strong className="text-green-600">{sgpa}</strong></p>
                            <p className="text-sm text-gray-600">Credits Earned: <strong>{creditsEarned}/{totalCredits}</strong></p>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="min-w-full border-collapse border border-gray-300">
                            <thead>
                                <tr className="bg-gray-100">
                                    <th className="border border-gray-300 px-4 py-2">Subject Code</th>
                                    <th className="border border-gray-300 px-4 py-2">Subject Name</th>
                                    <th className="border border-gray-300 px-4 py-2">Internal</th>
                                    <th className="border border-gray-300 px-4 py-2">Theory</th>
                                    <th className="border border-gray-300 px-4 py-2">Practical</th>
                                    <th className="border border-gray-300 px-4 py-2">Result</th>
                                    <th className="border border-gray-300 px-4 py-2">Grade</th>
                                    <th className="border border-gray-300 px-4 py-2">Credits</th>
                                </tr>
                            </thead>
                            <tbody>
                                {marks.map((mark, index) => (
                                    <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                                        <td className="border border-gray-300 px-4 py-2 font-mono text-sm">{mark.subject_code}</td>
                                        <td className="border border-gray-300 px-4 py-2">{mark.subject_name}</td>
                                        <td className="border border-gray-300 px-4 py-2 text-center">{mark.marks?.ia || 'N/A'}</td>
                                        <td className="border border-gray-300 px-4 py-2 text-center">{mark.marks?.theory || 'N/A'}</td>
                                        <td className="border border-gray-300 px-4 py-2 text-center">{mark.marks?.practical || 'N/A'}</td>
                                        <td className="border border-gray-300 px-4 py-2 text-center">
                                            <span className={`px-2 py-1 rounded text-xs font-medium ${mark.result === 'P' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                                }`}>
                                                {mark.result || 'N/A'}
                                            </span>
                                        </td>
                                        <td className="border border-gray-300 px-4 py-2 text-center font-semibold">
                                            {mark.grade || '-'}
                                        </td>
                                        <td className="border border-gray-300 px-4 py-2 text-center">{mark.credits || 0}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Results Summary */}
                    <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h4 className="font-semibold text-green-800 mb-2">Results Summary - Semester {semester}</h4>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                            <div>
                                <p className="text-sm text-gray-600">Total Subjects</p>
                                <p className="text-lg font-bold text-green-700">{marks.length}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">Credits Applied</p>
                                <p className="text-lg font-bold text-blue-700">{totalCredits}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">Credits Earned</p>
                                <p className="text-lg font-bold text-green-700">{creditsEarned}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">SGPA</p>
                                <p className="text-lg font-bold text-purple-700">{sgpa}</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {marks && marks.length === 0 && !error && (
                <div className="mt-6 p-6 bg-yellow-50 rounded-xl border border-yellow-200">
                    <div className="flex items-center">
                        <span className="text-yellow-500 mr-2">⚠️</span>
                        <div>
                            <p className="text-yellow-800 font-medium">No marks data available</p>
                            <p className="text-yellow-700 text-sm">
                                No marks data found for Semester {semester}. This could be because:
                                <br />• Results are not yet published
                                <br />• You haven't appeared for this semester
                                <br />• Data is being updated
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* Reset Button */}
            {(student || marks || error) && (
                <div className="mt-4 text-center">
                    <button
                        onClick={handleReset}
                        className="btn btn-secondary"
                    >
                        Check Another Student
                    </button>
                </div>
            )}


        </div>
    );
}

export default SemesterResults;