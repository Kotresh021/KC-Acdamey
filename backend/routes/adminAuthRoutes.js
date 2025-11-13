import express from "express";
import AdminAuth from "../models/AdminAuth.js";

const router = express.Router();

// 🔹 Admin login
router.post("/login", async (req, res) => {
    try {
        const { username, password } = req.body;

        console.log("🔐 Admin login attempt:", username);

        const admin = await AdminAuth.findOne({ username });

        if (!admin) {
            console.log("❌ Admin not found:", username);
            return res.status(401).json({ success: false, error: "Invalid credentials" });
        }

        // Simple password check
        if (admin.password !== password) {
            console.log("❌ Password mismatch for:", username);
            return res.status(401).json({ success: false, error: "Invalid credentials" });
        }

        // Update last login
        admin.last_login = new Date();
        await admin.save();

        console.log("✅ Admin login successful:", username);

        res.json({
            success: true,
            message: "Admin login successful",
            admin: {
                username: admin.username,
                role: admin.role
            }
        });

    } catch (err) {
        console.error("❌ Admin login error:", err);
        res.status(500).json({ success: false, error: err.message });
    }
});

// 🔹 Create new admin
router.post("/create", async (req, res) => {
    try {
        const { username, password, role = 'admin' } = req.body;

        const existingAdmin = await AdminAuth.findOne({ username });
        if (existingAdmin) {
            return res.status(400).json({ success: false, error: "Admin username already exists" });
        }

        const newAdmin = new AdminAuth({ username, password, role });
        await newAdmin.save();

        console.log("✅ New admin created:", username);

        res.json({
            success: true,
            message: "Admin created successfully",
            admin: {
                username: newAdmin.username,
                role: newAdmin.role
            }
        });

    } catch (err) {
        console.error("❌ Admin creation error:", err);
        res.status(500).json({ success: false, error: err.message });
    }
});

// 🔹 Get all admins
router.get("/", async (req, res) => {
    try {
        const admins = await AdminAuth.find().select('-password');
        res.json({ success: true, admins });
    } catch (err) {
        console.error("❌ Get admins error:", err);
        res.status(500).json({ success: false, error: err.message });
    }
});

// 🔹 Delete admin
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        // Prevent deleting the default admin
        const admin = await AdminAuth.findById(id);
        if (admin && admin.username === 'null') {
            return res.status(400).json({ success: false, error: "Cannot delete default admin" });
        }

        await AdminAuth.findByIdAndDelete(id);
        res.json({ success: true, message: "Admin deleted successfully" });

    } catch (err) {
        console.error("❌ Delete admin error:", err);
        res.status(500).json({ success: false, error: err.message });
    }
});

export default router;