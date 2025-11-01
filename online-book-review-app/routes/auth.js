const express = require('express');
const auth_users = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

// This requires a correct path to middleware/auth.js
const { authenticateToken, JWT_SECRET } = require('../middleware/auth.js');

// These require correct paths to data/users.json and data/books.json
let users = require('../data/users.json'); 
let books = require('../data/books.json'); 

const saltRounds = 10;

/** Task 6: POST Register New user */
auth_users.post('/register', async (req, res) => {
    const { username, password } = req.body;
    if (users[username]) {
        return res.status(409).json({ message: "User already exists." });
    }
    try {
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        users[username] = { password: hashedPassword, reviews: {} };
        return res.status(201).json({ message: "User successfully registered." });
    } catch (error) {
        return res.status(500).json({ message: "Registration failed." });
    }
});

/** Task 7: POST Login as a Registered user */
auth_users.post('/login', async (req, res) => {
    const { username, password } = req.body;
    const user = users[username];
    if (!user) {
        return res.status(401).json({ message: "Invalid username or password." });
    }
    try {
        const match = await bcrypt.compare(password, user.password);
        if (match) {
            const token = jwt.sign({ username: username }, JWT_SECRET, { expiresIn: '1h' });
            return res.status(200).json({ message: "Login successful.", token: token });
        } else {
            return res.status(401).json({ message: "Invalid username or password." });
        }
    } catch (error) {
        return res.status(500).json({ message: "Login failed." });
    }
});

/** Task 8: PUT Add/Modify a book review (Requires Authentication) */
auth_users.put('/review/:isbn', authenticateToken, (req, res) => {
    const isbn = req.params.isbn;
    const reviewText = req.query.review;
    const username = req.user.username;
    if (!books[isbn]) {
        return res.status(404).json({ message: "Book not found." });
    }
    if (!reviewText) {
        return res.status(400).json({ message: "Review text is required (use query parameter 'review')." });
    }
    if (!books[isbn].reviews) {
        books[isbn].reviews = {}; 
    }
    const isExisting = books[isbn].reviews[username] ? true : false;
    books[isbn].reviews[username] = reviewText;

    if (isExisting) {
        return res.status(200).json({ message: `Review for ISBN ${isbn} modified successfully.` });
    } else {
        return res.status(201).json({ message: `Review for ISBN ${isbn} added successfully.` });
    }
});

/** Task 9: DELETE book review added by that particular user (Requires Authentication) */
auth_users.delete('/review/:isbn', authenticateToken, (req, res) => {
    const isbn = req.params.isbn;
    const username = req.user.username;
    if (!books[isbn] || !books[isbn].reviews || !books[isbn].reviews[username]) {
        return res.status(404).json({ message: "Review not found for this user and book." });
    }
    delete books[isbn].reviews[username];
    return res.status(200).json({ message: "Review deleted successfully." });
});

module.exports = auth_users;