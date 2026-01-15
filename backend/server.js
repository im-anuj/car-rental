
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pool from './db/index.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Test DB connection
pool.connect()
    .then(() => console.log('Connected to PostgreSQL database successfully'))
    .catch(err => console.error('Connection error', err.stack));

app.get('/', (req, res) => {
    res.send('API is running...');
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
