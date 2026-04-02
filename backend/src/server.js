const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');


dotenv.config();
connectDB();


const app = express();

// 3. Middlewares
// Replace the simple app.use(cors()) with this:
app.use(cors({
  origin: 'http://localhost:5173', // or 3000 if that's what Vite/React is using
  credentials: true
}));
app.use(express.json()); // Allows the server to read JSON data in requests
app.use('/api/v1/auth', require('./routes/authRoutes')); // You already have this
app.use('/api/v1/tasks', require('./routes/taskRoutes')); // ADD THIS LINE

// 4. Test Route (The "Hello World")
app.get('/', (req, res) => {
    res.send('🚀 API is running smoothly...');
});

// 5. Error handling middleware
app.use((err, req, res, next) => {
    console.error('Unhandled server error:', err);
    res.status(500).json({ message: err.message || 'Server Error' });
});

// 6. Start the Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is roaring on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
});
