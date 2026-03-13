// =====================
// Step 1: Required modules
// =====================
const express = require('express');
const bodyParser = require('body-parser');
const winston = require('winston');

const app = express();
const port = 3000;

// =====================
// Step 2: Winston Logger setup
// =====================
const logger = winston.createLogger({
  level: 'info',
  format: winston.format.simple(),
  transports: [
    new winston.transports.File({ filename: 'app.log' })
  ],
});

// =====================
// Step 3: Middleware
// =====================
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// =====================
// Step 4: Dummy users
// =====================
const users = [
  { username: 'admin', password: 'admin123' },
  { username: 'user1', password: 'password1' }
];

// =====================
// Step 5: Routes
// =====================

// Home page
app.get('/', (req, res) => {
  res.send(`
    <h2>Welcome to Node Login Task App</h2>
    <form method="POST" action="/login">
      <input type="text" name="username" placeholder="Username" required/><br/>
      <input type="password" name="password" placeholder="Password" required/><br/>
      <button type="submit">Login</button>
    </form>
  `);
});

// Login route with logging
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  logger.info('Login attempt by user: ' + username);

  const user = users.find(u => u.username === username && u.password === password);

  if (user) {
    logger.info('Successful login for user: ' + username);
    res.send(`<h3>Welcome, ${username}!</h3>`);
  } else {
    logger.warn('Failed login attempt for user: ' + username);
    res.send('<h3>Login failed! Invalid username or password.</h3>');
  }
});

// =====================
// Step 6: Start server
// =====================
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});