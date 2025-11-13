import express from "express";
import DCETRegistration from "../models/DCETRegistration.js";

const router = express.Router();

// 🔹 Submit DCET Registration
router.post("/register", async (req, res) => {
    try {
        const { name, email, mobile, plan } = req.body;

        // Check if email already exists
        const existingRegistration = await DCETRegistration.findOne({ email });
        if (existingRegistration) {
            return res.status(400).json({
                success: false,
                message: "Email already registered for DCET"
            });
        }

        // Create new registration
        const newRegistration = new DCETRegistration({
            name,
            email,
            mobile,
            plan
        });

        await newRegistration.save();

        res.json({
            success: true,
            message: "DCET registration submitted successfully!",
            registration: {
                id: newRegistration._id,
                name: newRegistration.name,
                email: newRegistration.email,
                plan: newRegistration.plan,
                date: newRegistration.registration_date
            }
        });

    } catch (err) {
        console.error('DCET registration error:', err);
        res.status(500).json({
            success: false,
            message: "Error submitting registration: " + err.message
        });
    }
});

// 🔹 Get all DCET registrations (for admin)
router.get("/registrations", async (req, res) => {
    try {
        const registrations = await DCETRegistration.find().sort({ registration_date: -1 });
        res.json({
            success: true,
            registrations: registrations
        });
    } catch (err) {
        console.error('Error fetching DCET registrations:', err);
        res.status(500).json({
            success: false,
            message: "Error fetching registrations"
        });
    }
});

// 🔹 Get registration by email
router.get("/registration/:email", async (req, res) => {
    try {
        const { email } = req.params;
        const registration = await DCETRegistration.findOne({ email });

        if (!registration) {
            return res.status(404).json({
                success: false,
                message: "Registration not found"
            });
        }

        res.json({
            success: true,
            registration: registration
        });
    } catch (err) {
        console.error('Error fetching registration:', err);
        res.status(500).json({
            success: false,
            message: "Error fetching registration"
        });
    }
});

// 🔹 Update registration status (for admin)
router.put("/registration/:id/status", async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const registration = await DCETRegistration.findByIdAndUpdate(
            id,
            { status },
            { new: true }
        );

        if (!registration) {
            return res.status(404).json({
                success: false,
                message: "Registration not found"
            });
        }

        res.json({
            success: true,
            message: "Registration status updated successfully",
            registration: registration
        });
    } catch (err) {
        console.error('Error updating registration status:', err);
        res.status(500).json({
            success: false,
            message: "Error updating registration status"
        });
    }
});

export default router;