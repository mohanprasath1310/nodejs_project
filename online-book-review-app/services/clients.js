const axios = require('axios');

const BASE_URL = 'http://localhost:5000'; 

// --- Task 10: GET all books – Using async callback function ---
function getAllBooks(callback) {
    axios.get(`${BASE_URL}/books`)
        .then(response => {
            callback(null, response.data); 
        })
        .catch(error => {
            callback(`Callback Error: ${error.message}`, null);
        });
}

// --- Task 11: Search by ISBN – Using Promises ---
function searchByISBN(isbn) {
    return new Promise((resolve, reject) => {
        axios.get(`${BASE_URL}/isbn/${isbn}`)
            .then(response => {
                resolve(response.data); 
            })
            .catch(error => {
                reject(`Promise Error: ISBN search failed for ${isbn}`);
            });
    });
}

// --- Task 12: Search by Author – Using Async/Await ---
async function searchByAuthor(author) {
    try {
        const response = await axios.get(`${BASE_URL}/author/${author}`);
        return response.data;
    } catch (error) {
        console.error(`Async/Await Error (Author): Search failed for ${author}.`);
        return null;
    }
}

// --- Task 13: Search by Title – Using Async/Await ---
async function searchByTitle(title) {
    try {
        const response = await axios.get(`${BASE_URL}/title/${title}`);
        return response.data;
    } catch (error) {
        console.error(`Async/Await Error (Title): Search failed for ${title}.`);
        return null;
    }
}

async function runClientExamples() {
    console.log("--- 📚 Running Asynchronous Client Examples (Tasks 10-13) ---");
    
    // Task 10 Example
    getAllBooks((err, data) => {
        if (!err) {
            console.log("\n[Task 10: Callback] Success fetching all books. Total:", Object.keys(data).length);
        }
    });
    
    await new Promise(resolve => setTimeout(resolve, 500)); 

    // Task 11 Example
    try {
        const isbnData = await searchByISBN("978-0743273565");
        console.log("\n[Task 11: Promises] Success searching by ISBN. Title:", isbnData.title);
    } catch (e) {
        console.log("\n[Task 11: Promises] Error:", e);
    }
    
    // Task 12 Example
    const authorData = await searchByAuthor("Harper Lee");
    if (authorData) {
        console.log("\n[Task 12: Async/Await - Author] Success. Count:", authorData.booksbyauthor.length);
    }

    // Task 13 Example
    const titleData = await searchByTitle("Gatsby");
    if (titleData) {
        console.log("\n[Task 13: Async/Await - Title] Success. Count:", titleData.booksbytitle.length);
    }
}

// To run this client file, uncomment the line below:
 runClientExamples();