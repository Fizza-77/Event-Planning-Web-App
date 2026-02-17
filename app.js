const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const { connectToDB } = require('./database'); // Import the connectToDB function
const session = require('express-session');
const authRoutes = require('./routes/auth');
const methodOverride = require('method-override');

dotenv.config();

const app = express();
const port = process.env.PORT || 5557;

// Connect to MongoDB
connectToDB();

// Middleware to parse URL-encoded and JSON bodies
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Set EJS as the view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files from the public directory
app.use(express.static(path.join(__dirname, 'public')));
app.use(methodOverride('_method'));

app.use(session({
    secret: 'your_secret_key',
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false } // Set secure: true if using HTTPS
}));

// Use authentication routes
app.use('/auth', authRoutes);

// Import and use other routes
const pagesRoute = require('./routes/pages'); // Assuming you have separate routes for other pages
const eventsRoute = require('./routes/events'); // Import the modified events route
app.use('/', pagesRoute); // Use pagesRoute for other pages if needed
app.use('/', eventsRoute); // Use eventsRoute for events related routes

// Start the server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

// Assuming you want to keep the form handling in app.js
app.post('/submit-form', (req, res) => {
    const { name, email, eventType, timeSlot, events, date, guests, message } = req.body;
    console.log(`Received form submission: ${name} - ${email} - ${eventType} - ${timeSlot} - ${events} - ${date} - ${guests} - ${message}`);
    res.send('Form submitted successfully!');
});
