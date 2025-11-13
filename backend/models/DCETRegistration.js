import mongoose from 'mongoose';

const dceTRegistrationSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    mobile: { type: String, required: true },
    plan: { type: String, required: true },
    registration_date: { type: Date, default: Date.now },
    status: { type: String, default: 'pending' } // pending, approved, rejected
});

export default mongoose.model('DCETRegistration', dceTRegistrationSchema);