import express from 'express';
import cors from 'cors';
// No curly braces here!
import AuthController from './controllers/AuthController'; 

const app = express();
app.use(express.json());
app.use(cors());

// This will now correctly find the 'login' function
app.post('/api/login', AuthController.login);

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Backend Server is running on http://localhost:${PORT}`);
});