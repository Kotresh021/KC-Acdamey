import React, { useState } from 'react';
import Navbar from './Navbar';
import StudentDetailsChecker from './StudentDetailsChecker';
import SemesterResults from './SemesterResults'; // Updated import

function ResultsPortal() {
    const [activeTab, setActiveTab] = useState('details');

    return (
        <div>
            <Navbar />
            <div className="container">
                <div className="page-content">
                    <div className="text-center mb-8">
                        <h1>Student Results Portal</h1>
                        <p className="text-gray-600">
                            Government Polytechnic Kampli - Board of Technical Examinations
                        </p>
                    </div>
                    <br></br>

                    {/* Add this tab navigation */}
                    <div className="portal-tabs">
                        <button
                            onClick={() => setActiveTab('details')}
                            className={`tab-btn ${activeTab === 'details' ? 'active' : ''}`}
                        >
                            👤 Student Details
                        </button>
                        <button
                            onClick={() => setActiveTab('results')}
                            className={`tab-btn ${activeTab === 'results' ? 'active' : ''}`}
                        >
                            📊 Semester Results
                        </button>
                        <br></br>
                    </div>

                    <div className="portal-content">
                        {activeTab === 'details' && <StudentDetailsChecker />}
                        {activeTab === 'results' && <SemesterResults />}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ResultsPortal;