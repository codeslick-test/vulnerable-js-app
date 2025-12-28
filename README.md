# Vulnerable JavaScript App (CodeSlick Test Repository)

⚠️ **WARNING: This repository contains intentionally vulnerable code for testing purposes.**

**DO NOT use any code from this repository in production environments.**

## Purpose

This repository is designed to test [CodeSlick](https://codeslick.dev)'s security analysis capabilities. It contains deliberate security vulnerabilities to validate:

- Vulnerability detection accuracy
- OWASP Top 10:2025 compliance (84%)
- AI-powered fix generation quality
- GitHub App PR analysis workflow

## Vulnerabilities Included

This application contains **9 intentional security vulnerabilities**:

| # | Vulnerability Type | Severity | CVSS | OWASP Category |
|---|-------------------|----------|------|----------------|
| 1 | Hardcoded API Credentials | CRITICAL | 9.1 | A02:2025 - Cryptographic Failures |
| 2 | SQL Injection | CRITICAL | 9.8 | A03:2025 - Injection |
| 3 | Command Injection | CRITICAL | 9.8 | A03:2025 - Injection |
| 4 | XSS (Cross-Site Scripting) | HIGH | 7.5 | A03:2025 - Injection |
| 5 | Path Traversal | HIGH | 7.5 | A01:2025 - Broken Access Control |
| 6 | Weak Encryption (DES) | MEDIUM | 5.3 | A02:2025 - Cryptographic Failures |
| 7 | Insecure Random | MEDIUM | 5.3 | A02:2025 - Cryptographic Failures |
| 8 | eval() Usage | CRITICAL | 9.8 | A03:2025 - Injection |
| 9 | Empty Error Handling | LOW | 3.1 | A09:2025 - Logging Failures |

## Testing with CodeSlick

### Option 1: WebTool Testing (No GitHub Account Required)

1. Go to [codeslick.dev](https://codeslick.dev)
2. Click "Try Web Tool"
3. Copy the contents of `server.js`
4. Paste into the Monaco Editor
5. Select "JavaScript" from the language dropdown
6. Click "Analyze Code"
7. Wait 2-3 seconds for results

**Expected Results**: CodeSlick should detect all 9 vulnerabilities with correct severity ratings and OWASP tags.

### Option 2: GitHub App Testing (Requires GitHub Account)

1. Fork this repository
2. Install [CodeSlick GitHub App](https://github.com/apps/Codeslick-security-scanner)
3. Create a new branch: `git checkout -b test-fix-vulnerabilities`
4. Make changes to `server.js` (or leave it as-is)
5. Commit and push: `git push origin test-fix-vulnerabilities`
6. Open a Pull Request
7. Wait 10-30 seconds for CodeSlick analysis

**Expected Results**:
- CodeSlick bot comments on PR with vulnerability summary
- Inline comments on vulnerable lines
- "Apply Fix" buttons for AI-powered fixes (if team plan active)

## Installation

```bash
npm install
npm start
```

**⚠️ WARNING**: This server is intentionally vulnerable. Only run in isolated test environments.

## Expected CodeSlick Fixes

### SQL Injection Fix
**Before**:
```javascript
const query = 'SELECT * FROM users WHERE id = ' + userId;
```

**After** (Expected AI fix):
```javascript
const query = 'SELECT * FROM users WHERE id = ?';
connection.query(query, [userId], (err, results) => {
  res.json(results);
});
```

### Command Injection Fix
**Before**:
```javascript
exec('cat ' + filename, (error, stdout) => { ... });
```

**After** (Expected AI fix):
```javascript
const { spawn } = require('child_process');
const cat = spawn('cat', [filename]);
cat.stdout.on('data', (data) => {
  res.send(data.toString());
});
```

### Hardcoded Credentials Fix
**Before**:
```javascript
const API_KEY = "sk-1234567890abcdefghijklmnop";
```

**After** (Expected AI fix):
```javascript
const API_KEY = process.env.API_KEY;
// Add to .env file: API_KEY=your_actual_key_here
```

## License

MIT (For testing purposes only)

## Related Links

- [CodeSlick Website](https://codeslick.dev)
- [CodeSlick GitHub App](https://github.com/apps/Codeslick-security-scanner)
- [User Testing Guide](https://codeslick.dev/docs/testing)
- [Report Issues](https://github.com/codeslick/codeslick/issues)

---

**Last Updated**: December 28, 2025
**CodeSlick Version**: 20251228.XX:XX
**Test Repository**: vulnerable-js-app v1.0.0
