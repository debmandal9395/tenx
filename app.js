// app.js
import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Default route
app.get('/', (req, res) => {
  res.send('Hello, world! 🌍');
});

// Welcome route
app.get('/welcome', (req, res) => {
  res.json({ message: 'Welcome to our Node.js server! 🎉' });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server is running at http://localhost:${PORT}`);
});
