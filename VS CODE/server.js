const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('.'));

// Data storage file
const dataFile = path.join(__dirname, 'login_data.json');

// Initialize data file if it doesn't exist
if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(dataFile, JSON.stringify([], null, 2));
}

// Helper function to read login data
function getLoginData() {
    try {
        const data = fs.readFileSync(dataFile, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
}

// Helper function to save login data
function saveLoginData(logins) {
    fs.writeFileSync(dataFile, JSON.stringify(logins, null, 2));
}

// Endpoint to handle regular login
app.post('/api/login', (req, res) => {
    const { email, password, timestamp } = req.body;

    if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Email and password are required' });
    }

    const loginRecord = {
        id: Date.now(),
        email,
        password: '*'.repeat(password.length), // Store masked password for security
        loginType: 'email',
        timestamp: new Date(timestamp).toLocaleString(),
        ipAddress: req.ip || 'Unknown',
        userAgent: req.headers['user-agent'] || 'Unknown'
    };

    const logins = getLoginData();
    logins.push(loginRecord);
    saveLoginData(logins);

    res.json({ 
        success: true, 
        message: 'Login recorded successfully',
        data: loginRecord
    });
});

// Endpoint to handle Google login
app.post('/api/google-login', (req, res) => {
    const { email, name, profilePicture, googleId } = req.body;

    if (!email || !googleId) {
        return res.status(400).json({ success: false, message: 'Email and Google ID are required' });
    }

    const loginRecord = {
        id: Date.now(),
        email,
        name: name || 'Unknown',
        googleId,
        profilePicture,
        loginType: 'google',
        timestamp: new Date().toLocaleString(),
        ipAddress: req.ip || 'Unknown',
        userAgent: req.headers['user-agent'] || 'Unknown'
    };

    const logins = getLoginData();
    logins.push(loginRecord);
    saveLoginData(logins);

    res.json({ 
        success: true, 
        message: 'Google login recorded successfully',
        data: loginRecord
    });
});

// Endpoint to get all login data
app.get('/api/login-data', (req, res) => {
    const logins = getLoginData();
    res.json({
        success: true,
        count: logins.length,
        data: logins
    });
});

// Endpoint to clear login data (optional, for testing)
app.post('/api/clear-data', (req, res) => {
    saveLoginData([]);
    res.json({ success: true, message: 'All login data cleared' });
});

// Serve admin dashboard
app.get('/admin', (req, res) => {
    res.sendFile(path.join(__dirname, 'admin.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`
    ╔════════════════════════════════════════╗
    ║   Modern Login System Started 🚀      ║
    ║   ────────────────────────────────────  ║
    ║   Server: http://localhost:${PORT}       ║
    ║   Login:  http://localhost:${PORT}       ║
    ║   Admin:  http://localhost:${PORT}/admin ║
    ╚════════════════════════════════════════╝
    `);
});
