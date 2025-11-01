const express = require('express');
const bodyParser = require('body-parser');

const public_routes = require('./routes/public.js');
const auth_routes = require('./routes/auth.js');

const app = express();
const PORT = 5000;

// Middleware setup
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Global routes
app.use("/", public_routes);
app.use("/", auth_routes); 

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));