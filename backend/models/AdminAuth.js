import mongoose from "mongoose";

const adminAuthSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, default: 'admin' },
    created_at: { type: Date, default: Date.now },
    last_login: { type: Date }
});

export default mongoose.model("AdminAuth", adminAuthSchema);