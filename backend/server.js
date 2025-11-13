import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bodyParser from "body-parser";
import rateLimit from "express-rate-limit";
import { mkdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

// Get current directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();

// ================= MIDDLEWARE SETUP =================
// ================= MIDDLEWARE SETUP =================
app.use(cors({
    origin: [
        "http://localhost:3000",
        "https://your-project-id.web.app",
        "https://your-project-id.firebaseapp.com"
    ],
    credentials: true
}));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ================= DATABASE CONNECTION =================
mongoose
    .connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/gptkampli", {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })
    .then(() => console.log("✅ MongoDB Connected"))
    .catch((err) => console.log("❌ MongoDB connection error:", err));

// ================= CREATE UPLOADS DIRECTORY =================
const uploadsDir = join(__dirname, 'uploads');
if (!existsSync(uploadsDir)) {
    mkdirSync(uploadsDir, { recursive: true });
    console.log('📁 Uploads directory created:', uploadsDir);
}

// ================= MODEL IMPORTS =================
import User from "./models/User.js";
import Student from "./models/Student.js";
import Mark from "./models/Mark.js";
import ResultSummary from "./models/ResultSummary.js";
import Feedback from "./models/Feedback.js";

// ================= ROUTES IMPORT =================
import userRoutes from "./routes/userRoutes.js";
import adminRoutes from "./routes/admin.js";
import dcetRoutes from "./routes/dcetRoutes.js";
import feedbackRoutes from "./routes/feedbackRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";
import adminAuthRoutes from "./routes/adminAuthRoutes.js"; // Add this line

// ================= ROUTES REGISTRATION =================
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/dcet", dcetRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use("/api", studentRoutes);
app.use("/api/admin-auth", adminAuthRoutes); // Add this line

// ================= HEALTH CHECK =================
app.get("/api/health", (req, res) => {
    res.json({
        status: "OK",
        message: "KC Academy Backend is running",
        timestamp: new Date().toISOString()
    });
});

// ================= INITIALIZE DEFAULT ADMIN =================
app.post("/api/init-admin", async (req, res) => {
    try {
        const AdminAuth = mongoose.model("AdminAuth");
        const DEFAULT_ADMIN = { username: "null", password: "null" };

        const existingAdmin = await AdminAuth.findOne({ username: DEFAULT_ADMIN.username });

        if (!existingAdmin) {
            const defaultAdmin = new AdminAuth(DEFAULT_ADMIN);
            await defaultAdmin.save();
            console.log("✅ Default admin created:", DEFAULT_ADMIN.username);
            res.json({ success: true, message: "Default admin created" });
        } else {
            res.json({ success: true, message: "Default admin already exists" });
        }
    } catch (err) {
        console.error("Admin initialization error:", err);
        res.status(500).json({ success: false, error: err.message });
    }
});

// ================= ERROR HANDLING =================
app.use((err, req, res, next) => {
    console.error('❌ Error:', err);
    res.status(500).json({
        error: 'Internal server error',
        message: err.message
    });
});

// ================= 404 HANDLER =================
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

// ================= SERVER START =================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));