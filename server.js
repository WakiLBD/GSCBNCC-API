require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();

// Middleware (ডাটা আদান-প্রদানের পারমিশন)
app.use(express.json());
app.use(cors());

// MongoDB কানেকশন
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected Successfully!'))
    .catch(err => console.log('Connection Error:', err));

// ১. মেম্বার স্কিমা (মেম্বারদের তথ্য সাজানোর ফরম্যাট)
const UserSchema = new mongoose.Schema({
    memberId: { type: String, required: true, unique: true },
    password: { type: String, default: '123456' },
    name: String,
    rank: String,
    phone: String,
    bloodGroup: String,
    imageUrl: String,
    totalParades: { type: Number, default: 0 },
    attendedParades: { type: Number, default: 0 }
});
const User = mongoose.model('User', UserSchema);

// ২. এটেন্ডেন্স স্কিমা (হাজিরার ফরম্যাট)
const AttendanceSchema = new mongoose.Schema({
    date: { type: String, required: true },
    type: String,
    presentMemberIds: [String]
});
const Attendance = mongoose.model('Attendance', AttendanceSchema);

// --- API ROUTES ---

// টেস্ট রুট (সার্ভার চলছে কিনা দেখার জন্য)
app.get('/', (req, res) => {
    res.send('BNCC Server is Running...');
});

// সব মেম্বারের লিস্ট দেখার রুট
app.get('/api/members', async (req, res) => {
    try {
        const members = await User.find().select('-password');
        res.json(members);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// লগিন রুট
app.post('/api/login', async (req, res) => {
    const { memberId, password } = req.body;
    const user = await User.findOne({ memberId });
    if(user && user.password === password) {
        res.json({ success: true, user });
    } else {
        res.json({ success: false, message: "Wrong ID or Password" });
    }
});

// হাজিরা দেওয়ার রুট
app.post('/api/attendance', async (req, res) => {
    const { memberId, date, type } = req.body;
    
    let parade = await Attendance.findOne({ date });
    
    if (!parade) {
        parade = new Attendance({ date, type, presentMemberIds: [memberId] });
    } else {
        if (!parade.presentMemberIds.includes(memberId)) {
            parade.presentMemberIds.push(memberId);
        } else {
            return res.json({ success: false, message: "Already Present!" });
        }
    }
    await parade.save();
    
    // মেম্বারের ব্যক্তিগত কাউন্ট বাড়ানো
    await User.findOneAndUpdate({ memberId }, { $inc: { attendedParades: 1 } });
    
    res.json({ success: true, message: "Attendance Marked!" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));