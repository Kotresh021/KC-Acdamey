import express from "express";
import Feedback from "../models/Feedback.js";

const router = express.Router();

// 🔹 Submit feedback
router.post("/", async (req, res) => {
    try {
        const { name, email, message } = req.body;
        const newFeedback = new Feedback({ name, email, message });
        await newFeedback.save();
        res.json({ success: true, message: "Feedback submitted successfully!" });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// 🔹 Get all feedbacks (for admin)
router.get("/", async (req, res) => {
    try {
        const feedbacks = await Feedback.find().sort({ created_at: -1 });
        res.json({ success: true, feedbacks });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// 🔹 Update feedback status (for admin)
router.put("/:id/status", async (req, res) => {
    try {
        const { id } = req.params;
        const { status, reply_message } = req.body;

        const updateData = { status };
        if (reply_message) {
            updateData.reply_message = reply_message;
            updateData.replied_at = new Date();
        }

        const feedback = await Feedback.findByIdAndUpdate(
            id,
            updateData,
            { new: true }
        );

        if (!feedback) {
            return res.status(404).json({ success: false, error: "Feedback not found" });
        }

        res.json({ success: true, message: "Feedback updated successfully", feedback });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// 🔹 Delete feedback (for admin)
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const feedback = await Feedback.findByIdAndDelete(id);

        if (!feedback) {
            return res.status(404).json({ success: false, error: "Feedback not found" });
        }

        res.json({ success: true, message: "Feedback deleted successfully" });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

export default router;