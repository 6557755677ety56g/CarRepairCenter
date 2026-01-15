const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(__dirname));

// Data storage file
const dataFile = path.join(__dirname, 'data.json');

// Initialize data file if it doesn't exist
if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(dataFile, JSON.stringify({ contacts: [], bookings: [], users: [] }, null, 2));
}

// Helper function to read data
function readData() {
    const data = fs.readFileSync(dataFile, 'utf-8');
    return JSON.parse(data);
}

// Helper function to write data
function writeData(data) {
    fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
}

// Contact Form Endpoint
app.post('/api/contact', (req, res) => {
    const { name, email, phone, message } = req.body;

    if (!name || !email || !phone || !message) {
        return res.status(400).json({ 
            success: false, 
            error: 'All fields are required' 
        });
    }

    const data = readData();
    const contactId = 'CONT-' + Date.now();
    const contact = {
        id: contactId,
        name,
        email,
        phone,
        message,
        timestamp: new Date().toISOString()
    };

    data.contacts.push(contact);
    writeData(data);

    console.log('📧 New Contact:', contact);
    res.json({ success: true, id: contactId, message: 'Contact saved successfully!' });
});

// Booking Endpoint
app.post('/api/booking', (req, res) => {
    const { name, phone, service, date, time } = req.body;

    if (!name || !phone || !service || !date || !time) {
        return res.status(400).json({ 
            success: false, 
            error: 'All fields are required' 
        });
    }

    const data = readData();
    const bookingId = 'BOOK-' + Date.now();
    const booking = {
        id: bookingId,
        name,
        phone,
        service,
        date,
        time,
        status: 'pending',
        timestamp: new Date().toISOString()
    };

    data.bookings.push(booking);
    writeData(data);

    console.log('📅 New Booking:', booking);
    res.json({ success: true, id: bookingId, message: 'Booking confirmed!' });
});

// Get all contacts (admin endpoint)
app.get('/api/contacts', (req, res) => {
    const data = readData();
    res.json(data.contacts);
});

// Get all bookings (admin endpoint)
app.get('/api/bookings', (req, res) => {
    const data = readData();
    res.json(data.bookings);
});

// Get all users (admin endpoint)
app.get('/api/users', (req, res) => {
    const data = readData();
    res.json(data.users || []);
});

// Update booking status (admin endpoint)
app.put('/api/booking/:id/status', (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    const data = readData();
    const booking = data.bookings.find(b => b.id === id);

    if (!booking) {
        return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    booking.status = status;
    writeData(data);

    console.log(`📅 Booking ${id} updated to ${status}`);
    res.json({ success: true, message: `Booking ${status}!` });
});

// User Registration Endpoint
app.post('/api/register', (req, res) => {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !phone || !password) {
        return res.status(400).json({ 
            success: false, 
            message: 'All fields are required' 
        });
    }

    if (password.length < 6) {
        return res.status(400).json({ 
            success: false, 
            message: 'Password must be at least 6 characters' 
        });
    }

    const data = readData();
    
    // Ensure users array exists
    if (!data.users) {
        data.users = [];
    }
    
    // Check if user already exists
    if (data.users.some(u => u.email === email)) {
        return res.status(400).json({ 
            success: false, 
            message: 'Email already registered' 
        });
    }

    const userId = 'USR-' + Date.now();
    const user = {
        id: userId,
        name,
        email,
        phone,
        password: password, // In production, use bcrypt for hashing
        registeredAt: new Date().toISOString()
    };

    data.users.push(user);
    writeData(data);

    const token = 'TOKEN-' + Date.now();
    console.log('👤 New User Registered:', { id: userId, name, email });
    
    res.json({ 
        success: true, 
        message: 'Account created successfully!',
        token,
        user: { id: userId, name, email, phone }
    });
});

// User Login Endpoint
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ 
            success: false, 
            message: 'Email and password are required' 
        });
    }

    const data = readData();
    
    // Ensure users array exists
    if (!data.users) {
        data.users = [];
    }
    
    const user = data.users.find(u => u.email === email);

    if (!user) {
        return res.status(401).json({ 
            success: false, 
            message: 'Email not found' 
        });
    }

    if (user.password !== password) {
        return res.status(401).json({ 
            success: false, 
            message: 'Incorrect password' 
        });
    }

    const token = 'TOKEN-' + Date.now();
    console.log('✅ User Logged In:', email);
    
    res.json({ 
        success: true, 
        message: 'Logged in successfully!',
        token,
        user: { id: user.id, name: user.name, email: user.email, phone: user.phone }
    });
});

// Get user profile and bookings
app.get('/api/user/profile', (req, res) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
        return res.status(401).json({ message: 'No token provided' });
    }

    // In production, verify token properly
    const data = readData();
    // For now, just return user data based on email from query
    const email = req.query.email;
    const user = data.users.find(u => u.email === email);

    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }

    const userBookings = data.bookings.filter(b => b.email === email || b.phone === user.phone);

    res.json({
        user: { id: user.id, name: user.name, email: user.email, phone: user.phone, registeredAt: user.registeredAt },
        bookings: userBookings
    });
});

// Statistics
app.get('/api/stats', (req, res) => {
    const data = readData();
    res.json({
        totalContacts: data.contacts.length,
        totalBookings: data.bookings.length,
        pendingBookings: data.bookings.filter(b => b.status === 'pending').length
    });
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'Server is running! ✅', timestamp: new Date().toISOString() });
});

// Serve HTML file on root
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'car_repair_center.html'));
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Endpoint not found' });
});

// Error handler
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
    console.log(`\n✨ ProAuto Service Server Started!\n`);
    console.log(`🌐 Server: http://localhost:${PORT}`);
    console.log(`📧 Contact endpoint: POST /api/contact`);
    console.log(`📅 Booking endpoint: POST /api/booking`);
    console.log(`� Register endpoint: POST /api/register`);
    console.log(`🔑 Login endpoint: POST /api/login`);
    console.log(`�📊 View contacts: GET /api/contacts`);
    console.log(`📊 View bookings: GET /api/bookings`);
    console.log(`📈 Statistics: GET /api/stats`);
    console.log(`\n💾 Data stored in: ${dataFile}\n`);
});
