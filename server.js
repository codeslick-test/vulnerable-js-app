// WARNING: This code contains intentional security vulnerabilities for testing purposes
// DO NOT use in production

const express = require('express');
const mysql = require('mysql');
const { exec } = require('child_process');
const crypto = require('crypto');
const fs = require('fs');
const app = express();

// Vulnerability 1: Hardcoded API credentials (CRITICAL)
const API_KEY = "sk-1234567890abcdefghijklmnop";
const DB_PASSWORD = "admin123";

// Vulnerability 2: SQL Injection (CRITICAL - CVSS 9.8)
app.get('/user', (req, res) => {
  const userId = req.query.id;
  const query = 'SELECT * FROM users WHERE id = ' + userId;

  connection.query(query, (err, results) => {
    res.json(results);
  });
});

// Vulnerability 3: Command Injection (CRITICAL - CVSS 9.8)
app.get('/run', (req, res) => {
  const filename = req.query.file;
  exec('cat ' + filename, (error, stdout) => {
    res.send(stdout);
  });
});

// Vulnerability 4: XSS Vulnerability (HIGH - CVSS 7.5)
app.get('/display', (req, res) => {
  const userInput = req.query.content;
  res.send('<html><body>' + userInput + '</body></html>');
});

// Vulnerability 5: Path Traversal (HIGH - CVSS 7.5)
app.get('/file', (req, res) => {
  const filepath = req.query.path;
  fs.readFile(filepath, 'utf8', (err, data) => {
    res.send(data);
  });
});

// Vulnerability 6: Weak Encryption (MEDIUM - CVSS 5.3)
function encryptData(data) {
  const cipher = crypto.createCipher('des', 'mykey');
  return cipher.update(data, 'utf8', 'hex') + cipher.final('hex');
}

// Vulnerability 7: Insecure Random Number Generation (MEDIUM - CVSS 5.3)
app.get('/token', (req, res) => {
  const token = Math.random().toString(36).substring(7);
  res.json({ token: token });
});

// Vulnerability 8: eval() usage (CRITICAL - CVSS 9.8)
app.post('/calculate', (req, res) => {
  const expression = req.body.expression;
  const result = eval(expression);
  res.json({ result: result });
});

// Vulnerability 9: Missing error handling (LOW - CVSS 3.1)
app.get('/process', (req, res) => {
  try {
    riskyOperation();
  } catch (e) {
    // Empty catch block - swallows errors
  }
});

// Database connection with hardcoded credentials
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: DB_PASSWORD,
  database: 'testdb'
});

app.listen(3000, () => {
  console.log('Vulnerable server running on port 3000');
});
