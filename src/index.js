import express from 'express';
import dotenv from 'dotenv';
import dbConnect from './Configuration/dbConnect.js';
import authRoutes from './Routes/auth.routes.js';
import userRoutes from './Routes/user.routes.js'; 




dotenv.config();
const app = express();

// middleware
app.use(express.json());
const port = process.env.PORT || 3000;
dbConnect();

app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);

app.listen(port, () => {
  console.log(`Server is running on port http://localhost:${port}`);
});
