import express from 'express';
import verifyToken from "../Middleware/auth.middleware.js";

const router = express.Router();

router.get('/admin', verifyToken, (req, res) => {
  res.send('Hello Admin!');
});

router.get('/user', verifyToken, (req, res) => {
  res.send('Hello User!');
});

router.get('/organizer', verifyToken,(req, res) => {
  res.send('Hello Organizer!');
});

router.get('/manager', verifyToken, (req, res) => {
  res.send('Hello Manager!');
});

export default router;