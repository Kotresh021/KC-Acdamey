import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    message: { type: String, required: true },
    status: { type: String, default: 'unread' }, // unread, read, replied
    created_at: { type: Date, default: Date.now },
    replied_at: { type: Date },
    reply_message: { type: String }
});

export default mongoose.model("Feedback", feedbackSchema);