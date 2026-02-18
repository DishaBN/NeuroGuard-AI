const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Connection to your local MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/hackathonDB')
    .then(() => console.log('🚀 DATABASE CONNECTED SUCCESSFULLY'))
    .catch(err => console.error('❌ DB ERROR:', err));

// Schema for the form
const Submission = mongoose.model('Submission', new mongoose.Schema({
    name: String,
    stressScore: Number,
    timestamp: { type: Date, default: Date.now }
}));

// API Routes
app.post('/api/submit', async (req, res) => {
    try {
        const entry = new Submission(req.body);
        await entry.save();
        res.status(201).json({ message: "Success" });
    } catch (e) { res.status(500).send(e); }
});

app.get('/api/stats', async (req, res) => {
    const data = await Submission.find().sort({ _id: -1 }).limit(5);
    res.json(data);
});

app.listen(5000, () => console.log('🔥 Server flying on port 5000'));