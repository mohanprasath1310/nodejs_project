const jwt = require('jsonwebtoken');

// NOTE: Use the same secret in both auth.js and middleware/auth.js
const JWT_SECRET = 'your_strong_jwt_secret_key_123'; 

const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; 

    if (token == null) {
        return res.status(401).json({ message: "Access Denied. No token provided." });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ message: "Invalid or expired token." });
        }
        req.user = user; 
        next(); 
    });
};

module.exports = { authenticateToken, JWT_SECRET };