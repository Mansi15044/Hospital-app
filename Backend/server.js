const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors'); 
require('dotenv').config();

// Route Imports
const authRoutes = require('./routes/authRoutes');
const doctorRoutes = require('./routes/doctorRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');
const billRoutes = require('./routes/billRoutes');
const superAdminRoutes = require('./routes/superAdminRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// 1. CORS Configuration: Bridges Port 3000 (React) and Port 5000 (Node)
app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}));

// 2. Middlewares
app.use(express.json()); 

// 3. API Routes
app.use('/api/auth', authRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/bills', billRoutes);
app.use('/api/superadmin', superAdminRoutes);

// 4. Global Error Handling: Essential to see why registration fails
app.use((err, req, res, next) => {
    console.error("❌ SERVER ERROR STACK:", err.stack);
    res.status(500).json({ 
        message: err.message || "Internal Server Error",
        error: process.env.NODE_ENV === 'development' ? err : {}
    });
});

// 5. Database Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log('MongoDB Connected ✅');
    app.listen(PORT, () => {
        console.log(`🚀 Mission Server running on port ${PORT}`);
    });
})
.catch(err => {
    // This will print the EXACT reason if MongoDB is not running
    console.error('❌ MongoDB Connection Failed!');
    console.error('Reason:', err.message);
    process.exit(1); 
});