// Step 1.2: Import the Express library
const express = require('express');

// Step 2.1: Create the app instance and define the Port
const app = express();
const PORT = 3000;

/**
 * Step 4: Middleware (The "Middle Man")
 * This runs for EVERY request before it reaches the routes below.
 */
app.use((req, res, next) => {
    // Subtask 4.1: Log the Request Method (GET, POST, etc.) and the URL
    console.log(`${new Date().toISOString()} - ${req.method} request made to: ${req.url}`);
    next(); // Pass control to the next function so the request doesn't hang
});

/**
 * Step 2: Basic Routes
 */

// Subtask 2.2: The "Hello World" Route for the root path (/)
app.get('/', (req, res) => {
    res.send("Welcome to Route Handling!");
});

// Subtask 2.3: The "About" Route sending HTML
app.get('/about', (req, res) => {
    res.send("<h1>About Us</h1><p>This is a simple Node.js server using Express.</p>");
});

/**
 * Step 3: Dynamic Routing
 */

// Subtask 3.1: Route Parameters (:id)
// Access this via: http://localhost:3000/products/101
app.get('/products/:id', (req, res) => {
    const productId = req.params.id; // Extract the ID from the URL
    res.send(`Viewing Product ID: ${productId}`);
});

// Subtask 3.2: Query Strings (Search)
// Access this via: http://localhost:3000/search?q=javascript
app.get('/search', (req, res) => {
    const searchTerm = req.query.q; // Access the value after '?q='
    
    if (searchTerm) {
        res.send(`Searching for: ${searchTerm}`);
    } else {
        res.send("No search term provided. Try adding ?q=something to the URL.");
    }
});

/**
 * Step 5: Handling 404 (Not Found)
 * This catch-all route MUST be at the end of the file.
 */
app.use((req, res) => {
    // Subtask 5.1: Send a 404 status and message for unmatched URLs
    res.status(404).send("Page Not Found");
});

// Step 2.1: Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});