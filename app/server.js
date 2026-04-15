const express = require('express');
const fs = require('fs');
const app = express();

app.use(express.json());

const FILE = './notes.json';

// Initialize file
if (!fs.existsSync(FILE)) {
    fs.writeFileSync(FILE, JSON.stringify([]));
}

// Root route (FIX)
app.get('/', (req, res) => {
    res.send('✅ Notepad API is running');
});

// Get notes
app.get('/notes', (req, res) => {
    const data = JSON.parse(fs.readFileSync(FILE));
    res.json(data);
});

// Add note
app.post('/notes', (req, res) => {
    const notes = JSON.parse(fs.readFileSync(FILE));
    notes.push(req.body);
    fs.writeFileSync(FILE, JSON.stringify(notes));
    res.json({ message: "Note added" });
});

app.listen(3000, () => console.log("Server running on port 3000"));
