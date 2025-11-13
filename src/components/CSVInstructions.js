import React, { useState } from 'react';

function CSVInstructions() {
    const [activeTable, setActiveTable] = useState('students');

    const csvInstructions = {
        students: {
            title: "Students Data CSV Format",
            description: "Upload student information with the following columns:",
            columns: [
                { name: "Reg. No.", required: true, description: "Unique registration number" },
                { name: "Student Name", required: true, description: "Full name of the student" },
                { name: "Father Name", required: true, description: "Father's full name" },
                { name: "Date of birth", required: true, description: "DOB in YYYY-MM-DD format" },
                { name: "Gender", required: true, description: "Male/Female/Other" },
                { name: "Mobile No.", required: false, description: "10-digit mobile number" },
                { name: "Email", required: false, description: "Valid email address" },
                { name: "village", required: false, description: "Village name" },
                { name: "city", required: false, description: "City name" },
                { name: "taluk", required: false, description: "Taluk name" },
                { name: "district", required: false, description: "District name" },
                { name: "pin code", required: false, description: "6-digit PIN code" },
                { name: "Program", required: false, description: "Course program (e.g., Computer Science)" },
                { name: "Institution", required: false, description: "Institution name" }
            ],
            example: `Reg. No.,Student Name,Father Name,Date of birth,Gender,Mobile No.,Email,Program,Institution
172CS22001,John Doe,Robert Doe,2000-05-15,Male,9876543210,john@example.com,Computer Science,Government Polytechnic Kampli
172CS22002,Jane Smith,Michael Smith,2000-08-22,Female,9876543211,jane@example.com,Computer Science,Government Polytechnic Kampli`
        },
        marks: {
            title: "Marks Data CSV Format",
            description: "Upload student marks with the following columns:",
            columns: [
                { name: "Reg. No.", required: true, description: "Student registration number" },
                { name: "Sem Sr", required: true, description: "Semester number (1-6)" },
                { name: "QP-CODE", required: true, description: "Question paper code" },
                { name: "SUBJECT NAME", required: true, description: "Name of the subject" },
                { name: "Marks (IA/Tr/Pr)", required: true, description: "Marks in IA/Theory/Practical format" },
                { name: "Result", required: true, description: "P (Pass) or F (Fail)" },
                { name: "Credit", required: true, description: "Credit points" },
                { name: "Grade", required: true, description: "Grade (A+, A, B+, B, C+, C, D, F)" },
                { name: "Exam Year", required: false, description: "Year of examination" }
            ],
            example: `Reg. No.,Sem Sr,QP-CODE,SUBJECT NAME,Marks (IA/Tr/Pr),Result,Credit,Grade,Exam Year
172CS22001,4,20SC41T,MATHEMATICS,18/52/70,P,4,B,2024
172CS22001,4,20SC42T,COMPUTER SCIENCE,20/58/78,P,4,A,2024
172CS22002,4,20SC41T,MATHEMATICS,15/48/63,P,4,C,2024`
        },
        results: {
            title: "Results Summary CSV Format",
            description: "Upload results summary with the following columns:",
            columns: [
                { name: "Reg. No.", required: true, description: "Student registration number" },
                { name: "Semester", required: true, description: "Semester number" },
                { name: "Total Credit Applied", required: true, description: "Total credits applied for" },
                { name: "Total Credit Earned", required: true, description: "Total credits earned" },
                { name: "SGPA", required: true, description: "Semester Grade Point Average" },
                { name: "Final Result", required: true, description: "Overall result (PASS/FAIL)" },
                { name: "Total Grade Points", required: false, description: "Total grade points" },
                { name: "Attempts", required: false, description: "Number of attempts" },
                { name: "CGPA (Overall)", required: false, description: "Cumulative GPA" },
                { name: "Pending Subjects", required: false, description: "Semicolon separated pending subjects" }
            ],
            example: `Reg. No.,Semester,Total Credit Applied,Total Credit Earned,SGPA,Final Result,Total Grade Points,Attempts,CGPA (Overall)
172CS22001,4,24,24,8.75,PASS,210,1,8.20
172CS22002,4,24,20,7.50,FAIL,180,1,7.80`
        }
    };

    const currentInstruction = csvInstructions[activeTable];

    return (
        <div className="csv-instructions">
            <h3>CSV Format Instructions</h3>

            <div className="instruction-tabs">
                <button
                    className={activeTable === 'students' ? 'active' : ''}
                    onClick={() => setActiveTable('students')}
                >
                    Students Data
                </button>
                <button
                    className={activeTable === 'marks' ? 'active' : ''}
                    onClick={() => setActiveTable('marks')}
                >
                    Marks Data
                </button>
                <button
                    className={activeTable === 'results' ? 'active' : ''}
                    onClick={() => setActiveTable('results')}
                >
                    Results Summary
                </button>
            </div>

            <div className="instruction-content">
                <h4>{currentInstruction.title}</h4>
                <p>{currentInstruction.description}</p>

                <div className="columns-table">
                    <table>
                        <thead>
                            <tr>
                                <th>Column Name</th>
                                <th>Required</th>
                                <th>Description</th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentInstruction.columns.map((column, index) => (
                                <tr key={index}>
                                    <td>
                                        <strong>{column.name}</strong>
                                    </td>
                                    <td>
                                        <span className={`required ${column.required ? 'yes' : 'no'}`}>
                                            {column.required ? 'Yes' : 'No'}
                                        </span>
                                    </td>
                                    <td>{column.description}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="example-section">
                    <h5>Example CSV Format:</h5>
                    <pre className="csv-example">
                        {currentInstruction.example}
                    </pre>
                </div>

                <div className="important-notes">
                    <h5>Important Notes:</h5>
                    <ul>
                        <li>File must be in CSV format with comma separation</li>
                        <li>First row must contain column headers exactly as shown</li>
                        <li>Date formats should be YYYY-MM-DD</li>
                        <li>Ensure all required fields are filled</li>
                        <li>File size should not exceed 5MB</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default CSVInstructions;