const express = require('express');
const app = express();
require('dotenv').config();
const connectDB = require('./config/db');
const productrouter = require('./routes/productroute');

app.use(express.json());

connectDB();

app.use('/api/Biscuit', productrouter);

app.get('/', (req, res) => {
    res.send("Server is running successfully");
})

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log("Server is running at",PORT);
})