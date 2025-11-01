const express = require('express');
const public_users = express.Router();
let books = require('../data/books.json');

/** Task 1: GET all books */
public_users.get('/books', function (req, res) {
    return res.status(200).json(books);
});

/** Task 2: GET book by ISBN */
public_users.get('/isbn/:isbn', function (req, res) {
    const isbn = req.params.isbn;
    const book = books[isbn];
    if (book) {
        return res.status(200).json(book);
    } else {
        return res.status(404).json({ message: "Book not found." });
    }
});

/** Task 3: GET all books by Author */
public_users.get('/author/:author', function (req, res) {
    const author = req.params.author;
    const matchingBooks = Object.values(books).filter(
        b => b.author.toLowerCase() === author.toLowerCase()
    );
    return res.status(200).json({ booksbyauthor: matchingBooks });
});

/** Task 4: GET all books by Title */
public_users.get('/title/:title', function (req, res) {
    const title = req.params.title;
    const matchingBooks = Object.values(books).filter(
        b => b.title.toLowerCase().includes(title.toLowerCase())
    );
    return res.status(200).json({ booksbytitle: matchingBooks });
});

/** Task 5: GET book Review */
public_users.get('/review/:isbn', function (req, res) {
    const isbn = req.params.isbn;
    const book = books[isbn];
    if (book) {
        return res.status(200).json(book.reviews || {});
    } else {
        return res.status(404).json({ message: "Book not found." });
    }
});

module.exports = public_users;