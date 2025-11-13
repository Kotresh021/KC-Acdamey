import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';

function MockTest() {
    const [questions, setQuestions] = useState([]);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedOptions, setSelectedOptions] = useState({});
    const [score, setScore] = useState(0);
    const [testCompleted, setTestCompleted] = useState(false);
    const [showScore, setShowScore] = useState(false);
    const [subject, setSubject] = useState('maths');
    const [testStarted, setTestStarted] = useState(false);
    const [timeLeft, setTimeLeft] = useState(3600);
    const [showRegistration, setShowRegistration] = useState(false);
    const [registrationForm, setRegistrationForm] = useState({
        name: '',
        email: '',
        mobile: '',
        plan: ''
    });
    const [registrationLoading, setRegistrationLoading] = useState(false);
    const [registrationSuccess, setRegistrationSuccess] = useState(false);
    const [selectedOption, setSelectedOption] = useState('');
    const [showResultsPopup, setShowResultsPopup] = useState(false);

    const navigate = useNavigate();

    // Sample question papers data
    const questionPapers = [
        {
            year: 2023,
            link: 'https://drive.google.com/file/d/1hcsYwN9omkB0CHgDnEoH208Gf2AYjcz0/view?usp=drive_link',
            subjects: ['Mathematics', 'IT Skills', 'FEEE', 'PMS', 'S&A']
        },
        {
            year: 2024,
            link: 'https://drive.google.com/file/d/1vc5HHWy0Zlp822U18D3TKMaTDw59eUcf/view?usp=drive_link',
            subjects: ['Mathematics', 'IT Skills', 'FEEE', 'PMS', 'S&A']
        },
        {
            year: 2025,
            link: 'https://drive.google.com/file/d/11gVaTrsv7RrEJEF5JRqSnWSzKA7WADIp/view?usp=drive_link',
            subjects: ['Mathematics', 'IT Skills', 'FEEE', 'PMS', 'S&A']
        }
    ];

    // Load questions
    useEffect(() => {
        const sampleQuestions = [
            {
                "question": "In a square matrix, if the elements above the principal diagonal are zero, then it is called",
                "options": [
                    "Identity matrix",
                    "Lower triangular matrix",
                    "Upper triangular matrix",
                    "Diagonal matrix"
                ],
                "answer": "Lower triangular matrix",
                "subject": "maths",
                "year": 2023
            },
            {
                "question": "The value of x if the matrix A = [[x-1, 2], [2, 4]] is singular is",
                "options": [
                    "3",
                    "8",
                    "-2",
                    "2"
                ],
                "answer": "2",
                "subject": "maths",
                "year": 2023
            },
            {
                "question": "The inverse of the matrix A = [[-1, 0], [5, 7]] is",
                "options": [
                    "-1/7 [[7, 0], [-5, -1]]",
                    "1/7 [[7, 0], [-5, -1]]",
                    "-1/7 [[-7, 0], [-5, -1]]",
                    "1/7 [[7, 0], [5, 1]]"
                ],
                "answer": "-1/7 [[7, 0], [-5, -1]]",
                "subject": "maths",
                "year": 2023
            },
            {
                "question": "The eigenvalue of the matrix A = [[3, 0], [1, 3]] is",
                "options": [
                    "2, 2",
                    "-3, -3",
                    "3, 3",
                    "-3, 3"
                ],
                "answer": "3, 3",
                "subject": "maths",
                "year": 2023
            },
            {
                "question": "The two lines ax + by = c and a'x + b'y = c' are perpendicular if",
                "options": [
                    "ab' = ba'",
                    "aa' + bb' = 0",
                    "a'b + a'b' = 0",
                    "ab' + ba' = 0"
                ],
                "answer": "aa' + bb' = 0",
                "subject": "maths",
                "year": 2023
            },
            {
                "question": "The y-intercept of any line passing through the origin is",
                "options": [
                    "0",
                    "1",
                    "-1",
                    "2"
                ],
                "answer": "0",
                "subject": "maths",
                "year": 2023
            },
            {
                "question": "Slope intercept form of straight line is",
                "options": [
                    "y + mx - c = 0",
                    "x = my + c",
                    "y = x + m",
                    "y = mx + c"
                ],
                "answer": "y = mx + c",
                "subject": "maths",
                "year": 2023
            },
            {
                "question": "The tangent of the angle of intersection between two lines with slopes m₁ and m₂ is",
                "options": [
                    "|(m₁ + m₂)/(1 - m₁m₂)|",
                    "|(m₁ + m₂)/(m₁ - m₂)|",
                    "|(m₁ - m₂)/(1 - m₁m₂)|",
                    "|(m₁ - m₂)/(1 + m₁m₂)|"
                ],
                "answer": "|(m₁ - m₂)/(1 + m₁m₂)|",
                "subject": "maths",
                "year": 2023
            },
            {
                "question": "If the ladder is inclined to the wall at an angle of 135°, then the inclination in radians is",
                "options": [
                    "4π/3",
                    "3π/4",
                    "2π/4",
                    "4π/5"
                ],
                "answer": "3π/4",
                "subject": "maths",
                "year": 2023
            },
            {
                "question": "The value of sin 60° cos 30° - cos 60° sin 30° is",
                "options": [
                    "1/2",
                    "1/2",
                    "√3/2",
                    "0"
                ],
                "answer": "1/2",
                "subject": "maths",
                "year": 2023
            },
            {
                "question": "The simplified value of (sin 3A + sin A)/(sin 3A - sin A) is",
                "options": [
                    "cot A tan 5A",
                    "tan A cot 2A",
                    "tan 2A cot A",
                    "tan 3A cot 2A"
                ],
                "answer": "tan 2A cot A",
                "subject": "maths",
                "year": 2023
            },
            {
                "question": "If y = log x + sec 2x, then dy/dx is",
                "options": [
                    "-1/x + sec 2x tan x",
                    "1/x + 2 sec 2x tan 2x",
                    "1/√x + sec x tan x",
                    "-1/√x + sec 3x tan 2x"
                ],
                "answer": "1/x + 2 sec 2x tan 2x",
                "subject": "maths",
                "year": 2023
            },
            {
                "question": "The derivative of the function (1+x)/(1-x) is",
                "options": [
                    "-2/(1-x)²",
                    "2x/(1-x)²",
                    "-2x/(1-x)²",
                    "2/(1-x)²"
                ],
                "answer": "2/(1-x)²",
                "subject": "maths",
                "year": 2023
            },
            {
                "question": "Find the second order derivative of y = e^(2x) - e^(-x)",
                "options": [
                    "4e^(2x) - e^(-x)",
                    "4e^(2x) + e^(-x)",
                    "-4e^(2x) - e^(-x)",
                    "4e^(2x) + e^(-x)"
                ],
                "answer": "4e^(2x) - e^(-x)",
                "subject": "maths",
                "year": 2023
            },
            {
                "question": "The equation of the tangent to the curve y = 2x² + x at (1, 2) is",
                "options": [
                    "5x - y - 3 = 0",
                    "5x + y + 3 = 0",
                    "5x + y - 6 = 0",
                    "5x + y + 6 = 0"
                ],
                "answer": "5x - y - 3 = 0",
                "subject": "maths",
                "year": 2023
            },
            {
                "question": "The value of ∫(sec x tan x + sec² x) dx is",
                "options": [
                    "sec 2x + tan x + c",
                    "sec x + cosec x + c",
                    "sec x + tan x + c",
                    "sec 2x - cosec² x + c"
                ],
                "answer": "sec x + tan x + c",
                "subject": "maths",
                "year": 2023
            },
            {
                "question": "The value of ∫(2x³ + 3x² + 2x)¹⁰ (3x² + 3x + 1) dx is",
                "options": [
                    "1/22 (6x + 3x² + 2x)¹¹ + c",
                    "1/22 (2x³ + 3x² + 2x)¹¹ + c",
                    "1/22 (2x³ + 3x² - 2x)¹² + c",
                    "1/12 (2x³ + 3x² - 2x)¹² + c"
                ],
                "answer": "1/22 (2x³ + 3x² + 2x)¹¹ + c",
                "subject": "maths",
                "year": 2023
            },
            {
                "question": "The value of ∫₀^(π/4) tan² x dx is",
                "options": [
                    "1 + π/4",
                    "1 + 4π/2",
                    "1 - π/4",
                    "1 - 4π/2"
                ],
                "answer": "1 - π/4",
                "subject": "maths",
                "year": 2023
            },
            {
                "question": "The area bounded by y = sin x and x-axis from x = 0 to x = π is",
                "options": [
                    "2",
                    "-2",
                    "3",
                    "1"
                ],
                "answer": "2",
                "subject": "maths",
                "year": 2023
            },
            {
                "question": "The value of tan 45° cot 225° + tan² 60° is",
                "options": [
                    "-4",
                    "4",
                    "2",
                    "3"
                ],
                "answer": "4",
                "subject": "maths",
                "year": 2023
            },
            {
                "question": "______ is an example of quantitative data.",
                "options": [
                    "Volume",
                    "Words",
                    "Symbols",
                    "Colour"
                ],
                "answer": "Volume",
                "subject": "SA",
                "year": 2023
            },
            {
                "question": "Data cleaning in the process of",
                "options": [
                    "removing viruses",
                    "correctly formatting data",
                    "removing duplicate data",
                    "properly formatting data"
                ],
                "answer": "Grace",
                "subject": "SA",
                "year": 2023
            },
            {
                "question": "______ is not a data collection tool.",
                "options": [
                    "Word",
                    "Focus Group Discussion",
                    "Survey",
                    "Questionnaires"
                ],
                "answer": "Word",
                "subject": "SA",
                "year": 2023
            },
            {
                "question": "The graph of cumulative frequency is called",
                "options": [
                    "Frequency polygon",
                    "Histogram",
                    "Cumulative frequency polygon",
                    "Frequency histogram"
                ],
                "answer": "Grace",
                "subject": "SA",
                "year": 2023
            },
            {
                "question": "To calculate percentage frequency, we use ______ formula.",
                "options": [
                    "P.f. = f × n + 100",
                    "P.f. = f + n × 100",
                    "P.f. = (100) + f × n",
                    "P.f. = (100) × f + n"
                ],
                "answer": "b & d",
                "subject": "SA",
                "year": 2023
            },
            {
                "question": "If X₁, X₂, X₃, ..., Xₙ are the observations of a given data, then the mean of the observation will be :",
                "options": [
                    "Total number of observations / Sum of observations",
                    "Sum of observations + Total number of observations",
                    "Sum of observations / Total number of observations",
                    "Total number of observations – Sum of observations"
                ],
                "answer": "Sum of observations / Total number of observations",
                "subject": "SA",
                "year": 2023
            },
            {
                "question": "The end points of a class interval are the ______ and ______ values that a variable can take.",
                "options": [
                    "Lowest and Highest",
                    "Minimum and Maximum",
                    "Numeral and Average",
                    "Mean and Mode"
                ],
                "answer": "Lowest and Highest",
                "subject": "SA",
                "year": 2023
            },
            {
                "question": "In which years did the girls participate more than the boys?",
                "options": [
                    "2020, 2023",
                    "2021, 2022",
                    "2022, 2023",
                    "2020, 2021"
                ],
                "answer": "2021, 2022",
                "subject": "SA",
                "year": 2023
            },
            {
                "question": "In which two years did an equal number of boys participate?",
                "options": [
                    "2020, 2021",
                    "2020, 2022",
                    "2020, 2023",
                    "2021, 2022"
                ],
                "answer": "2020, 2023",
                "subject": "SA",
                "year": 2023
            },
            {
                "question": "To find third quartile in Excel, we use formula.",
                "options": [
                    "= QUARTER (3, Range)",
                    "= QUARTILE (3, Range)",
                    "= QUARTER (Range, 3)",
                    "= QUARTILE (Range, 3)"
                ],
                "answer": "= QUARTILE (Range, 3)",
                "subject": "SA",
                "year": 2023
            },
            {
                "question": "The percentile divides a series into equal parts.",
                "options": [
                    "fifty",
                    "twenty",
                    "ten",
                    "hundred"
                ],
                "answer": "hundred",
                "subject": "SA",
                "year": 2023
            },
            {
                "question": "The value of first quartile is 23 and interquartile of set of data range is 20. The value of third quartile is",
                "options": [
                    "23",
                    "33",
                    "43",
                    "53"
                ],
                "answer": "43",
                "subject": "SA",
                "year": 2023
            },
            {
                "question": "The algebraic sum of the deviations of a frequency distribution from its mean is always",
                "options": [
                    "a non-zero number",
                    "zero",
                    "less than zero",
                    "greater than zero"
                ],
                "answer": "zero",
                "subject": "SA",
                "year": 2023
            },
            {
                "question": "The Excel formula for 'Mean' is",
                "options": [
                    "= MEDIAN (array of numbers)",
                    "= AVERAGE (array of numbers)",
                    "= MEAN (array of numbers)",
                    "= MODE (array of numbers)"
                ],
                "answer": "= AVERAGE (array of numbers)",
                "subject": "SA",
                "year": 2023
            },
            {
                "question": "What is output syntax in Python?",
                "options": [
                    "Print (\" \")",
                    "PRINT (\" \")",
                    "print (\" \")",
                    "Printf (\" \")"
                ],
                "answer": "print (\" \")",
                "subject": "SA",
                "year": 2023
            },
            {
                "question": "\"str\" is a",
                "options": [
                    "Text Type",
                    "Numeric Type",
                    "Binary Type",
                    "Sequence Type"
                ],
                "answer": "Text Type",
                "subject": "SA",
                "year": 2023
            },
            {
                "question": "In Python, ______ standard data types are commonly used.",
                "options": [
                    "three",
                    "five",
                    "ten",
                    "four"
                ],
                "answer": "Grace",
                "subject": "SA",
                "year": 2023
            },
            {
                "question": "The result of Python program gets displayed in ______",
                "options": [
                    "IDLE Shell 3.9.1 window",
                    "IDLE Shell 3.1.9 window",
                    "ILDE Shell 3.9.1 window",
                    "IELD Shell 3.9.1 window"
                ],
                "answer": "IDLE Shell 3.9.1 window",
                "subject": "SA",
                "year": 2023
            },
            {
                "question": "Which one of the following quotations in Python does not accept the quotes to denote strings?",
                "options": [
                    "( ' )",
                    "( \" ' \")",
                    "(   )",
                    "( \" ' \""
                ],
                "answer": "(   )",
                "subject": "SA",
                "year": 2023
            },
            {
                "question": "In Python, ______ is used to end the physical line or ignore the comment.",
                "options": [
                    "**",
                    "#",
                    "&",
                    "\\"
                ],
                "answer": "#",
                "subject": "SA",
                "year": 2023
            },
            {
                "question": "Which of the following is not a cyber crime?",
                "options": [
                    "Cryptography",
                    "Denial of Service",
                    "Man-in-the-middle attack",
                    "Phishing"
                ],
                "answer": "Cryptography",
                "subject": "It skills",
                "year": 2023
            },
            {
                "question": "DoS is abbreviated as ______",
                "options": [
                    "Denial of Service",
                    "Distribution of Server",
                    "Distribution of Service",
                    "Denial of Server"
                ],
                "answer": "Denial of Service",
                "subject": "It skills",
                "year": 2023
            },
            {
                "question": "______ protects interconnected systems including hardware, software and programs and data from cyber attacks.",
                "options": [
                    "Cyber Security",
                    "Computer Security",
                    "Resource Security",
                    "Hardware Security"
                ],
                "answer": "Cyber Security",
                "subject": "It skills",
                "year": 2023
            },
            {
                "question": "Basic functionality of the network device firewall is :",
                "options": [
                    "scans mobile applications",
                    "monitoring database",
                    "privatizes the computers",
                    "monitoring incoming and outgoing networks"
                ],
                "answer": "monitoring incoming and outgoing networks",
                "subject": "It skills",
                "year": 2023
            },
            {
                "question": "An algorithm represented in the form of programming language is called :",
                "options": [
                    "Flowchart",
                    "Pseudocode",
                    "Program",
                    "Instruction"
                ],
                "answer": "Program",
                "subject": "It skills",
                "year": 2023
            },
            {
                "question": "The ______ symbol is used when the flowchart is starting or ending.",
                "options": [
                    "Connector/Arrow",
                    "Terminal box/Rounded rectangle",
                    "Input/Output",
                    "Process"
                ],
                "answer": "Terminal box/Rounded rectangle",
                "subject": "It skills",
                "year": 2023
            },
            {
                "question": "MIT App Inventor allows user to",
                "options": [
                    "Create web application",
                    "Build Android application",
                    "Create System Software",
                    "Develop Operating System"
                ],
                "answer": "Build Android application",
                "subject": "It skills",
                "year": 2023
            },
            {
                "question": "What is the function of the \"when green flag clicked\" command block?",
                "options": [
                    "Points Sprite in the specified direction",
                    "If condition is true, runs the blocks inside",
                    "Runs the script",
                    "Stops the execution of script"
                ],
                "answer": "Runs the script",
                "subject": "It skills",
                "year": 2023
            },
            {
                "question": "The correct sequence of HTML tags for starting a webpage is",
                "options": [
                    "Head, Title, Html, Body",
                    "Html, Head, Title, Body",
                    "Html, Body, Title, Head",
                    "Html, Title, Head, Body"
                ],
                "answer": "Html, Head, Title, Body",
                "subject": "It skills",
                "year": 2023
            },
            {
                "question": "Web server :",
                "options": [
                    "is a computer system that delivers web pages",
                    "is delivery news",
                    "provides options for those seeking real-time discussions",
                    "prints documents"
                ],
                "answer": "is a computer system that delivers web pages",
                "subject": "It skills",
                "year": 2023
            },
            {
                "question": "Which of the following is used to style the appearance of web pages?",
                "options": [
                    "Html",
                    "JavaScript",
                    "PHP",
                    "CSS"
                ],
                "answer": "CSS",
                "subject": "It skills",
                "year": 2023
            },
            {
                "question": "Which of the following is an example of web browser?",
                "options": [
                    "Google",
                    "Firefox",
                    "Apache",
                    "MySQL"
                ],
                "answer": "Firefox",
                "subject": "It skills",
                "year": 2023
            },
            {
                "question": "Which of the following is an open source and free workflow management software?",
                "options": [
                    "Trello",
                    "MS Excel",
                    "Windows",
                    "Linux"
                ],
                "answer": "Trello",
                "subject": "It skills",
                "year": 2023
            },
            {
                "question": "ERP package will handle ______ business functionality/functionalities.",
                "options": [
                    "One",
                    "Two",
                    "Three",
                    "Multiple/all"
                ],
                "answer": "Multiple/all",
                "subject": "It skills",
                "year": 2023
            },
            {
                "question": "______ is a visual diagram of a company that describes what employees do, whom they report to and how decisions are made across the business.",
                "options": [
                    "Physical Structure",
                    "Organizational Structure",
                    "Logical Structure",
                    "Hybrid Structure"
                ],
                "answer": "Organizational Structure",
                "subject": "It skills",
                "year": 2023
            },
            {
                "question": "______ is a methodology used in system analysis to identify, clarify, and organize system requirements.",
                "options": [
                    "Workflow",
                    "Use case",
                    "Algorithm",
                    "Software"
                ],
                "answer": "Workflow",
                "subject": "It skills",
                "year": 2023
            },
            {
                "question": "Which of the following is not an application of IoT?",
                "options": [
                    "Web browser",
                    "Smart home",
                    "Smart city",
                    "Self-driven cars"
                ],
                "answer": "Web browser",
                "subject": "It skills",
                "year": 2023
            },
            {
                "question": "Which of the following is not a cloud service option ?",
                "options": [
                    "VaaS",
                    "IaaS",
                    "PaaS",
                    "SaaS"
                ],
                "answer": "VaaS",
                "subject": "It skills",
                "year": 2023
            },
            {
                "question": "How many types of services are offered by cloud computing to the users ?",
                "options": [
                    "2",
                    "4",
                    "3",
                    "5"
                ],
                "answer": "3",
                "subject": "It skills",
                "year": 2023
            },
            {
                "question": "Combination of Public and Private deployment is called",
                "options": [
                    "Hybrid",
                    "Hyper",
                    "Public",
                    "Private"
                ],
                "answer": "Hybrid",
                "subject": "It skills",
                "year": 2023
            },
            {
                "question": "Unit of electrical power is",
                "options": [
                    "Volt",
                    "Watt",
                    "Watt-hour",
                    "Ampere-hour"
                ],
                "answer": "Watt",
                "subject": "FEEE",
                "year": 2023
            },
            {
                "question": "In pipe earthing, the diameter of GI pipe embedded in the pit is",
                "options": [
                    "32 mm",
                    "38 mm",
                    "48 mm",
                    "56 mm"
                ],
                "answer": "38 mm",
                "subject": "FEEE",
                "year": 2023
            },
            {
                "question": "If a resistor of 100 ohms is connected in series with a parallel combination of two 200 ohms resistors, then the effective resistance is",
                "options": [
                    "200 ohms",
                    "250 ohms",
                    "350 ohms",
                    "150 ohms"
                ],
                "answer": "200 ohms",
                "subject": "FEEE",
                "year": 2023
            },
            {
                "question": "If a resistor of 20 Ω is connected across a source of 5 volts DC supply, then the current in the circuit is",
                "options": [
                    "1 Ampere",
                    "4 Amperes",
                    "0.5 Amperes",
                    "0.25 Amperes"
                ],
                "answer": "0.25 Amperes",
                "subject": "FEEE",
                "year": 2023
            },
            {
                "question": "Power factor is",
                "options": [
                    "ratio of resistance to inductance",
                    "ratio of apparent power to true power",
                    "ratio of resistance to impedance",
                    "ratio of inductance to capacitance"
                ],
                "answer": "ratio of resistance to impedance",
                "subject": "FEEE",
                "year": 2023
            },
            {
                "question": "The phase-to-neutral voltage in a 3-phase star connected system is 230 V. The phase-to-phase (line-to-line) voltage is",
                "options": [
                    "230 V",
                    "398.37 V",
                    "400 V",
                    "440 V"
                ],
                "answer": "398.37 V",
                "subject": "FEEE",
                "year": 2023
            },
            {
                "question": "The time period of an AC wave at frequency of 50 Hz is",
                "options": [
                    "2 milliseconds",
                    "10 milliseconds",
                    "20 milliseconds",
                    "50 milliseconds"
                ],
                "answer": "20 milliseconds",
                "subject": "FEEE",
                "year": 2023
            },
            {
                "question": "The type of fuse used for domestic purpose is",
                "options": [
                    "HRC fuse",
                    "Kit kat or rewirable fuse",
                    "Ceramic cartridge fuse",
                    "Glass cartridge fuse"
                ],
                "answer": "Kit kat or rewirable fuse",
                "subject": "FEEE",
                "year": 2023
            },
            {
                "question": "MCCB stands for",
                "options": [
                    "Molded Case Circuit Breaker",
                    "Miniature Case Circuit Breaker",
                    "Maximum Current Circuit Breaker",
                    "Minimum Current Circuit Breaker"
                ],
                "answer": "Molded Case Circuit Breaker",
                "subject": "FEEE",
                "year": 2023
            },
            {
                "question": "ELCB is used for detecting current leakage",
                "options": [
                    "above 8 kVA",
                    "below 5 kVA",
                    "above 5 kVA",
                    "below 8 kVA"
                ],
                "answer": "below 5 kVA",
                "subject": "FEEE",
                "year": 2023
            },
            {
                "question": "A static machine which transfers electrical power from one circuit to another circuit without changing the frequency is called",
                "options": [
                    "DC machine",
                    "Alternator",
                    "Induction motor",
                    "Transformer"
                ],
                "answer": "Transformer",
                "subject": "FEEE",
                "year": 2023
            },
            {
                "question": "The initial type of connection of the motor windings when started with a star delta starter is",
                "options": [
                    "star connection",
                    "delta connection",
                    "series",
                    "parallel"
                ],
                "answer": "star connection",
                "subject": "FEEE",
                "year": 2023
            },
            {
                "question": "The cause for 3-phase motor producing inadvertent mechanical noise is",
                "options": [
                    "Interchanged supply terminals",
                    "High load on motor",
                    "High voltage on motor winding",
                    "Incorrect coupling"
                ],
                "answer": "Incorrect coupling",
                "subject": "FEEE",
                "year": 2023
            },
            {
                "question": "Cell is an ________ device",
                "options": [
                    "electro-mechanical",
                    "electro-chemical",
                    "electro-magnetic",
                    "electro-dynamic"
                ],
                "answer": "electro-chemical",
                "subject": "FEEE",
                "year": 2023
            },
            {
                "question": "The most commonly used battery in electric vehicles is",
                "options": [
                    "Lithium-ion battery",
                    "Lead-acid battery",
                    "Nickel-Cadmium battery",
                    "Alkaline rechargeable battery"
                ],
                "answer": "Lithium-ion battery",
                "subject": "FEEE",
                "year": 2023
            },
            {
                "question": "Digital signals are characterized by",
                "options": [
                    "Continuous voltage levels",
                    "Infinite resolution",
                    "Discrete voltage levels",
                    "Variable voltage levels"
                ],
                "answer": "Discrete voltage levels",
                "subject": "FEEE",
                "year": 2023
            },
            {
                "question": "According to rules and laws of Boolean Algebra, A + A =",
                "options": [
                    "2A",
                    "A",
                    "1",
                    "A²"
                ],
                "answer": "A",
                "subject": "FEEE",
                "year": 2023
            },
            {
                "question": "Photo diode is used in which of the following applications?",
                "options": [
                    "Voltage regulation",
                    "Temperature measurement",
                    "Light detection",
                    "Radio Frequency (RF) Amplification"
                ],
                "answer": "Light detection",
                "subject": "FEEE",
                "year": 2023
            },
            {
                "question": "If a resistor is having a colour band as first band = Brown, second band = Black and third band = Red, then the resistance value is",
                "options": [
                    "1 kΩ",
                    "10 kΩ",
                    "100 kΩ",
                    "100 Ω"
                ],
                "answer": "1 kΩ",
                "subject": "FEEE",
                "year": 2023
            },
            {
                "question": "The binary equivalent of the decimal number 9 is",
                "options": [
                    "1001",
                    "1000",
                    "1100",
                    "1010"
                ],
                "answer": "1001",
                "subject": "FEEE",
                "year": 2023
            },
            {
                "question": "Project Management is a combination of",
                "options": [
                    "human and non-human resources",
                    "only human resources",
                    "only non-human resources",
                    "no resources at all"
                ],
                "answer": "human and non-human resources",
                "subject": "PMS",
                "year": 2023
            },
            {
                "question": "The consultant who is appointed to carry out the project work is",
                "options": [
                    "Compound house consultant",
                    "In-house consultant",
                    "Out-house consultant",
                    "Bridge consultant"
                ],
                "answer": "Out-house consultant",
                "subject": "PMS",
                "year": 2023
            },
            {
                "question": "The type of project which requires minimum amount of capital is",
                "options": [
                    "Crash project",
                    "Normal project",
                    "Disaster project",
                    "Consultant project"
                ],
                "answer": "Normal project",
                "subject": "PMS",
                "year": 2023
            },
            {
                "question": "Projects like building a hospital, a park, a playground and government projects like highway construction are examples of",
                "options": [
                    "Social needs",
                    "Customer needs",
                    "Market needs",
                    "Ecological needs"
                ],
                "answer": "Social needs",
                "subject": "PMS",
                "year": 2023
            },
            {
                "question": "In Project Management, WBS stands for",
                "options": [
                    "Work Breakdown Structure",
                    "Waste Breakdown Structure",
                    "Window Breakdown Structure",
                    "Wireless Breakdown Structure"
                ],
                "answer": "Work Breakdown Structure",
                "subject": "PMS",
                "year": 2023
            },
            {
                "question": "The first step in Project Execution Plan is",
                "options": [
                    "Work packaging plan",
                    "Contracting plan",
                    "Organization plan",
                    "Procedure plan"
                ],
                "answer": "Contracting plan",
                "subject": "PMS",
                "year": 2023
            },
            {
                "question": "The team which gives the idea to start a project is",
                "options": [
                    "Core project team",
                    "Full project team",
                    "Advising project team",
                    "Initial project team"
                ],
                "answer": "Initial project team",
                "subject": "PMS",
                "year": 2023
            },
            {
                "question": "In PEP, the letter 'E' stands for",
                "options": [
                    "Execution",
                    "Estimation",
                    "Evaluation",
                    "Enthusiasm"
                ],
                "answer": "Execution",
                "subject": "PMS",
                "year": 2023
            },
            {
                "question": "In Project Life Cycle, more time is required for",
                "options": [
                    "Project closure",
                    "Project initiation",
                    "Project execution",
                    "Project planning"
                ],
                "answer": "Project execution",
                "subject": "PMS",
                "year": 2023
            },
            {
                "question": "Innovation is the hallmark of every project. Here innovation means",
                "options": [
                    "New ideas",
                    "Project success",
                    "Professional approach",
                    "Project Management"
                ],
                "answer": "New ideas",
                "subject": "PMS",
                "year": 2023
            },
            {
                "question": "The Project Life Cycle Curve indicates",
                "options": [
                    "Work packaging",
                    "Number of workers in the project",
                    "Growth, maturity and decline",
                    "Project manual"
                ],
                "answer": "Growth, maturity and decline",
                "subject": "PMS",
                "year": 2023
            },
            {
                "question": "In Project Management, taking actions to measure the quality accurately is the function of",
                "options": [
                    "Quality management",
                    "Cost management",
                    "Review management",
                    "Risk management"
                ],
                "answer": "Quality management",
                "subject": "PMS",
                "year": 2023
            },
            {
                "question": "Project planning methodologies involve",
                "options": [
                    "Planning by non-incentive and direction",
                    "Planning by incentive and direction",
                    "Unplanned initiation",
                    "Changing the project policies"
                ],
                "answer": "Planning by incentive and direction",
                "subject": "PMS",
                "year": 2023
            },
            {
                "question": "Identify the incorrect statement below:",
                "options": [
                    "Project objective should be specific",
                    "Project objective should be realistic",
                    "Project objective should not be framed timely",
                    "Project objective should be measurable"
                ],
                "answer": "Project objective should not be framed timely",
                "subject": "PMS",
                "year": 2023
            },
            {
                "question": "WBS, PEP and PPM are the tools used to design",
                "options": [
                    "Project plan",
                    "Project work system",
                    "Project diary",
                    "Project direction"
                ],
                "answer": "Project work system",
                "subject": "PMS",
                "year": 2023
            },
            {
                "question": "The earliest method used for planning of project was",
                "options": [
                    "CPM",
                    "PERT",
                    "Bar Chart",
                    "Milestone Chart"
                ],
                "answer": "Bar Chart",
                "subject": "PMS",
                "year": 2023
            },
            {
                "question": "The expansion of PERT is",
                "options": [
                    "Programme Evaluation and Review Technique",
                    "Project Estimation and Recording Tool",
                    "Project Estimation and Resource Technology",
                    "Performance Estimation and Resource Tool"
                ],
                "answer": "Programme Evaluation and Review Technique",
                "subject": "PMS",
                "year": 2023
            },
            {
                "question": "For non-repetitive projects ______ tool is used in production planning and scheduling.",
                "options": [
                    "CPM",
                    "PERT",
                    "Both CPM and PERT",
                    "Bar Chart"
                ],
                "answer": "PERT",
                "subject": "PMS",
                "year": 2023
            },
            {
                "question": "The purpose of conducting a project review is",
                "options": [
                    "To close the project",
                    "To initiate the project",
                    "To develop the project scope",
                    "To assess project performance"
                ],
                "answer": "To assess project performance",
                "subject": "PMS",
                "year": 2023
            },
            {
                "question": "A project review does not contain",
                "options": [
                    "Performance evaluation",
                    "Evaluating the capital budget",
                    "Data collection",
                    "Initial review"
                ],
                "answer": "Data collection",
                "subject": "PMS",
                "year": 2023
            }
        ];
        setQuestions(sampleQuestions);

        const savedRegistration = localStorage.getItem('dcetRegistration');
        if (savedRegistration) {
            setRegistrationForm(JSON.parse(savedRegistration));
        }

        checkExistingRegistration();
    }, []);

    // Timer effect
    useEffect(() => {
        let timer;

        if (testStarted && timeLeft > 0 && !showScore) {
            timer = setInterval(() => {
                setTimeLeft(timeLeft - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            handleFinishTest();
        }

        return () => {
            if (timer) {
                clearInterval(timer);
            }
        };
    }, [testStarted, timeLeft, showScore]);

    const checkExistingRegistration = async () => {
        try {
            const userEmail = localStorage.getItem('userEmail');
            if (userEmail) {
                const response = await fetch(`/api/dcet/registration/${userEmail}`);
                if (response.ok) {
                    const data = await response.json();
                    if (data.success && data.registration) {
                        setRegistrationForm(data.registration);
                        setRegistrationSuccess(true);
                    }
                }
            }
        } catch (error) {
            console.error('Error checking registration:', error);
        }
    };

    const startTest = (selectedSubject) => {
        setSubject(selectedSubject);
        setTestStarted(true);
        setCurrentQuestion(0);
        setScore(0);
        setShowScore(false);
        setSelectedOption('');
        setSelectedOptions({});
        setTestCompleted(false);
        setTimeLeft(1200); // 20 minutes
        setShowResultsPopup(false);
    };

    const handleOptionSelect = (option) => {
        setSelectedOption(option);
        setSelectedOptions(prev => ({
            ...prev,
            [currentQuestion]: option
        }));
    };

    const handleNextQuestion = () => {
        const updatedOptions = {
            ...selectedOptions,
            [currentQuestion]: selectedOption
        };
        setSelectedOptions(updatedOptions);

        const nextQuestion = currentQuestion + 1;
        if (nextQuestion < filteredQuestions.length) {
            setCurrentQuestion(nextQuestion);
            setSelectedOption(selectedOptions[nextQuestion] || '');
        } else {
            handleFinishTest();
        }
    };

    const handleFinishTest = () => {
        const finalOptions = {
            ...selectedOptions,
            [currentQuestion]: selectedOption
        };
        setSelectedOptions(finalOptions);

        const calculatedScore = calculateScore(finalOptions);
        setScore(calculatedScore);
        setShowScore(true);
        setTestCompleted(true);
        setTestStarted(false);
        setShowResultsPopup(true); // Show popup after test completion
    };

    const calculateScore = (options = selectedOptions) => {
        let correctAnswers = 0;
        filteredQuestions.forEach((question, index) => {
            if (question.answer === options[index]) {
                correctAnswers++;
            }
        });
        return correctAnswers;
    };

    const formatTime = (seconds) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
    };

    const handleRegistrationChange = (e) => {
        const { name, value } = e.target;
        setRegistrationForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleRegistrationSubmit = async (e) => {
        e.preventDefault();
        setRegistrationLoading(true);

        try {
            const response = await fetch('/api/dcet/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(registrationForm),
            });

            const data = await response.json();

            if (data.success) {
                localStorage.setItem('dcetRegistration', JSON.stringify(registrationForm));
                setRegistrationSuccess(true);
                alert('Registration submitted successfully!');
                setShowRegistration(false);
            } else {
                alert('Registration failed: ' + data.message);
            }
        } catch (error) {
            console.error('Registration error:', error);
            alert('Registration failed. Please try again.');
        } finally {
            setRegistrationLoading(false);
        }
    };

    const resetTest = () => {
        setTestStarted(false);
        setShowScore(false);
        setTestCompleted(false);
        setCurrentQuestion(0);
        setScore(0);
        setSelectedOption('');
        setSelectedOptions({});
        setTimeLeft(3600);
        setShowResultsPopup(false);
    };

    const closeResultsPopup = () => {
        setShowResultsPopup(false);
    };

    const filteredQuestions = questions.filter(q => q.subject.toLowerCase() === subject.toLowerCase());
    const currentQ = filteredQuestions[currentQuestion];

    return (
        <div>
            <Navbar />
            <div className="mocktest-container">
                <div className="mocktest-content">
                    <h2>DCET Preparation</h2>

                    {/* Sample Question Papers Section */}
                    <div className="sample-papers-section">
                        <h3>Sample Question Papers</h3>
                        <div className="papers-table-container">
                            <table className="papers-table">
                                <thead>
                                    <tr>
                                        <th>Year</th>
                                        <th>Download Link</th>
                                        <th>Subjects</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {questionPapers.map((paper, index) => (
                                        <tr key={index}>
                                            <td>{paper.year}</td>
                                            <td>
                                                <a
                                                    href={paper.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="download-link"
                                                >
                                                    Download {paper.year} Question Paper
                                                </a>
                                            </td>
                                            <td>{paper.subjects.join(', ')}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Registration Section */}
                    <div className="registration-section">
                        <h3>DCET Course Registration</h3>

                        {registrationSuccess ? (
                            <div className="registration-success">
                                <h4>✅ Registration Submitted Successfully!</h4>
                                <p><strong>Name:</strong> {registrationForm.name}</p>
                                <p><strong>Email:</strong> {registrationForm.email}</p>
                                <p><strong>Mobile:</strong> {registrationForm.mobile}</p>
                                <p><strong>Plan:</strong> {registrationForm.plan}</p>

                            </div>
                        ) : (
                            <>
                                <button
                                    onClick={() => setShowRegistration(!showRegistration)}
                                    className="registration-toggle-btn"
                                >
                                    {showRegistration ? 'Hide Registration Form' : 'Show Registration Form'}
                                </button>

                                {showRegistration && (
                                    <form onSubmit={handleRegistrationSubmit} className="registration-form">
                                        <div className="form-group">
                                            <label htmlFor="name">Full Name:</label>
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
                                                value={registrationForm.name}
                                                onChange={handleRegistrationChange}
                                                required
                                            />
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="email">Email:</label>
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                value={registrationForm.email}
                                                onChange={handleRegistrationChange}
                                                required
                                            />
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="mobile">Mobile Number:</label>
                                            <input
                                                type="tel"
                                                id="mobile"
                                                name="mobile"
                                                value={registrationForm.mobile}
                                                onChange={handleRegistrationChange}
                                                required
                                            />
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="plan">Select Plan:</label>
                                            <select
                                                id="plan"
                                                name="plan"
                                                value={registrationForm.plan}
                                                onChange={handleRegistrationChange}
                                                required
                                            >
                                                <option value="">Select a plan</option>
                                                <option value="1-year">1 Year Plan</option>
                                                <option value="6-month">6 Month Plan</option>
                                                <option value="crash-course">Crash Course (1 Month)</option>
                                            </select>
                                        </div>

                                        <button
                                            type="submit"
                                            className="submit-registration-btn"
                                            disabled={registrationLoading}
                                        >
                                            {registrationLoading ? 'Submitting...' : 'Submit Registration'}
                                        </button>
                                    </form>
                                )}
                            </>
                        )}
                    </div>

                    {/* Test Section */}
                    {!testStarted && !showScore ? (
                        <div className="test-selection">
                            <h3>Select Subject for Mock Test</h3>
                            <div className="subject-buttons">
                                <button onClick={() => startTest('maths')} className="subject-btn">
                                    Mathematics
                                </button>
                                <button onClick={() => startTest('It skills')} className="subject-btn">
                                    IT Skills
                                </button>
                                <button onClick={() => startTest('FEEE')} className="subject-btn">
                                    FEEE
                                </button>
                                <button onClick={() => startTest('PMS')} className="subject-btn">
                                    PMS
                                </button>
                                <button onClick={() => startTest('SA')} className="subject-btn">
                                    S&A
                                </button>
                            </div>
                        </div>
                    ) : showScore ? (
                        <div className="results-container">
                            <h2>Test Completed! 🎉</h2>
                            <div className="score-display">
                                <h3>Your Score: {score} / {filteredQuestions.length}</h3>
                                <p>Percentage: {((score / filteredQuestions.length) * 100).toFixed(2)}%</p>
                            </div>
                            <button onClick={() => setShowResultsPopup(true)} className="view-details-btn">
                                View Detailed Results
                            </button>
                            <button onClick={resetTest} className="retry-btn">
                                Take Another Test
                            </button>
                        </div>
                    ) : (
                        <div className="test-section">
                            <div className="test-header">
                                <h3>{subject} Mock Test</h3>
                                <div className="timer">
                                    Time Left: {formatTime(timeLeft)}
                                </div>
                                <div className="question-counter">
                                    Question {currentQuestion + 1} of {filteredQuestions.length}
                                </div>
                            </div>

                            <div className="question-card">
                                <h4>{currentQ?.question}</h4>
                                <div className="options-container">
                                    {currentQ?.options.map((option, index) => (
                                        <div
                                            key={index}
                                            className={`option ${selectedOption === option ? 'selected' : ''}`}
                                            onClick={() => handleOptionSelect(option)}
                                        >
                                            {option}
                                        </div>
                                    ))}
                                </div>

                                <div className="test-controls">
                                    <button
                                        onClick={handleNextQuestion}
                                        disabled={!selectedOption}
                                        className="next-btn"
                                    >
                                        {currentQuestion === filteredQuestions.length - 1 ? 'Finish Test' : 'Next Question'}
                                    </button>
                                    <button
                                        onClick={handleFinishTest}
                                        className="finish-btn"
                                    >
                                        Finish Test Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Results Popup */}
                    {showResultsPopup && (
                        <div className="results-popup-overlay">
                            <div className="results-popup">
                                <div className="popup-header">
                                    <h2>Test Results 🎉</h2>
                                    <button className="close-btn" onClick={closeResultsPopup}>×</button>
                                </div>

                                <div className="score-summary">
                                    <h3>Your Score: {score} / {filteredQuestions.length}</h3>
                                    <p className="percentage">
                                        Percentage: {((score / filteredQuestions.length) * 100).toFixed(2)}%
                                    </p>
                                    <div className={`performance ${score >= filteredQuestions.length / 2 ? 'good' : 'needs-improvement'}`}>
                                        {score >= filteredQuestions.length / 2 ? '🎉 Great Job!' : '💪 Keep Practicing!'}
                                    </div>
                                </div>

                                <div className="answers-review">
                                    <h4>Detailed Review:</h4>
                                    {filteredQuestions.map((question, index) => {
                                        const userAnswer = selectedOptions[index];
                                        const isCorrect = userAnswer === question.answer;

                                        return (
                                            <div key={index} className={`question-review ${isCorrect ? 'correct' : 'incorrect'}`}>
                                                <p className="question-text">
                                                    <strong>Q{index + 1}:</strong> {question.question}
                                                </p>
                                                <p className="user-answer">
                                                    <span className="label">Your Answer:</span>
                                                    <span className={`answer ${isCorrect ? 'correct-text' : 'incorrect-text'}`}>
                                                        {userAnswer || "Not answered"}
                                                    </span>
                                                </p>
                                                <p className="correct-answer">
                                                    <span className="label">Correct Answer:</span>
                                                    <span className="correct-text">{question.answer}</span>
                                                </p>
                                                <div className={`status ${isCorrect ? 'status-correct' : 'status-incorrect'}`}>
                                                    {isCorrect ? "✓ Correct" : "✗ Incorrect"}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                <div className="popup-actions">
                                    <button onClick={closeResultsPopup} className="btn btn-primary">
                                        Close Results
                                    </button>
                                    <button onClick={resetTest} className="btn btn-secondary">
                                        Take Another Test
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default MockTest;