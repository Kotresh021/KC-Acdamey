import React, { useState } from 'react';
import axios from 'axios';

function FourthSemResult() {
    const [regNo, setRegNo] = useState('');
    const [dob, setDob] = useState('');
    const [loading, setLoading] = useState(false);
    const [marks, setMarks] = useState(null);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setMarks(null);

        try {
            // First verify student
            await axios.post('http://localhost:5000/api/students/verify', {
                regNo: regNo.toUpperCase(),
                dob: dob
            });

            // Then fetch 5th semester marks
            const marksResponse = await axios.get(`http://localhost:5000/api/marks/${regNo.toUpperCase()}/semester/5`);
            setMarks(marksResponse.data);
        } catch (err) {
            setError(err.response?.data?.error || 'No results found');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="form-container">
            <h2 className="text-center mb-2">
                <i className="fas fa-graduation-cap text-green-600 mr-2"></i>
                5th Semester Results
            </h2>
            <p className="text-center text-gray-600 mb-6">
                Enter your registration number and date of birth
            </p>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Registration Number</label>
                    <input
                        type="text"
                        value={regNo}
                        onChange={(e) => setRegNo(e.target.value)}
                        required
                        placeholder="e.g., 172CS22014"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    />
                </div>

                <div className="form-group">
                    <label>Date of Birth</label>
                    <input
                        type="date"
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    />
                </div>

                <button
                    type="submit"
                    className="btn w-full py-3 bg-green-600 hover:bg-green-700"
                    disabled={loading}
                >
                    {loading ? (
                        <>
                            <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mx-auto"></div>
                            Fetching Results...
                        </>
                    ) : (
                        'View 5th Sem Results'
                    )}
                </button>
            </form>

            {error && (
                <div className="error mt-4">
                    {error}
                </div>
            )}

            {marks && marks.length > 0 && (
                <div className="mt-6 p-6 bg-white rounded-xl shadow-lg border border-gray-200">
                    <h3 className="text-xl font-bold text-green-700 mb-4 border-b pb-2">
                        5th Semester Marks
                    </h3>
                    <div className="overflow-x-auto">
                        <table className="min-w-full border-collapse border border-gray-300">
                            <thead>
                                <tr className="bg-gray-100">
                                    <th className="border border-gray-300 px-4 py-2">Subject</th>
                                    <th className="border border-gray-300 px-4 py-2">Marks</th>
                                    <th className="border border-gray-300 px-4 py-2">Result</th>
                                    <th className="border border-gray-300 px-4 py-2">Grade</th>
                                </tr>
                            </thead>
                            <tbody>
                                {marks.map((mark, index) => (
                                    <tr key={index}>
                                        <td className="border border-gray-300 px-4 py-2">
                                            {mark.subject_name}
                                        </td>
                                        <td className="border border-gray-300 px-4 py-2">
                                            IA: {mark.marks.ia || 'N/A'} |
                                            Practical: {mark.marks.practical || 'N/A'}
                                        </td>
                                        <td className="border border-gray-300 px-4 py-2">{mark.result}</td>
                                        <td className="border border-gray-300 px-4 py-2">{mark.grade}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}

export default FourthSemResult;