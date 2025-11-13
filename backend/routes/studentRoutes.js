import express from "express";
import Student from "../models/Student.js";
import Mark from "../models/Mark.js";
import ResultSummary from "../models/ResultSummary.js";

const router = express.Router();

// 🔹 Verify student credentials
router.post("/students/verify", async (req, res) => {
    try {
        const { regNo, dob } = req.body;

        if (!regNo || !dob) {
            return res.status(400).json({
                success: false,
                error: "Registration number and date of birth are required"
            });
        }

        const student = await Student.findOne({
            reg_no: regNo.toUpperCase(),
            dob: dob
        });

        if (!student) {
            return res.status(404).json({
                success: false,
                error: "Student not found or invalid credentials"
            });
        }

        res.json({
            success: true,
            message: "Student verified successfully",
            student: {
                reg_no: student.reg_no,
                name: student.student_name
            }
        });
    } catch (err) {
        console.error("❌ Student verification error:", err);
        res.status(500).json({
            success: false,
            error: "Error verifying student"
        });
    }
});

// 🔹 Get student details
router.get("/students/:regNo", async (req, res) => {
    try {
        const { regNo } = req.params;
        const student = await Student.findOne({ reg_no: regNo.toUpperCase() });

        if (!student) {
            return res.status(404).json({ error: "Student not found" });
        }

        res.json(student);
    } catch (err) {
        console.error("❌ Student fetch error:", err);
        res.status(500).json({ error: "Error fetching student details" });
    }
});

// 🔹 Get marks by registration number and semester
router.get("/marks/:regNo/semester/:semester", async (req, res) => {
    try {
        const { regNo, semester } = req.params;
        const marks = await Mark.find({
            reg_no: regNo.toUpperCase(),
            semester: parseInt(semester)
        });

        res.json(marks);
    } catch (err) {
        console.error("❌ Marks fetch error:", err);
        res.status(500).json({ error: "Error fetching marks" });
    }
});

// 🔹 Get results summary
router.get("/results/:regNo/summary", async (req, res) => {
    try {
        const { regNo } = req.params;
        const results = await ResultSummary.find({
            reg_no: regNo.toUpperCase()
        }).sort({ semester: 1 });

        res.json(results);
    } catch (err) {
        console.error("❌ Results summary error:", err);
        res.status(500).json({ error: "Error fetching results summary" });
    }
});

// 🔹 Get all semesters for a student
router.get("/students/:regNo/semesters", async (req, res) => {
    try {
        const { regNo } = req.params;
        const semesters = await Mark.distinct("semester", {
            reg_no: regNo.toUpperCase()
        });

        res.json(semesters.sort());
    } catch (err) {
        console.error("❌ Semesters fetch error:", err);
        res.status(500).json({ error: "Error fetching semesters" });
    }
});

export default router;