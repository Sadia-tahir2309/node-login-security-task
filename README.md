# Node.js Vulnerable Login Application: Security Hardening Project

This project focuses on identifying and fixing critical web vulnerabilities in a Node.js application. Completed as part of a **Cybersecurity Internship (Intern ID: DHC-2603)**, it demonstrates a full security lifecycle: Assessment, Mitigation, and Monitoring.

---

## 📌 Project Overview
The objective was to transform a vulnerable login application into a secure system by addressing risks like SQL Injection, XSS, and weak credential storage.

### **Internship Details**
* **Student Name:** Sadia Tahir
* **Module:** Cybersecurity Internship
* **Project:** Node.js Vulnerable Login Application
* **Timeline:** Weeks 1–3

---

## 🛡️ Week 1: Security Assessment & Findings
Initial manual testing and automated scans (OWASP ZAP) revealed several high-risk vulnerabilities.

| Vulnerability | Location | Test Input | Observation |
| :--- | :--- | :--- | :--- |
| **XSS** | Signup/Login | `<script>alert('XSS')</script>` | Script executed; Vulnerable. |
| **SQL Injection** | Login Form | `admin' OR '1'='1` | Login bypassed; Vulnerable. |
| **Weak Passwords** | Database | `123 / password` | Stored as plain text; Vulnerable. |
| **Misconfigurations** | Headers | N/A | Missing CSP/Anti-clickjacking. |

---

## 🛠️ Week 2: Security Implementation
The following measures were implemented to harden the application:

* **Input Validation:** Used the `validator` library to sanitize and validate user emails.
* **Password Hashing:** Integrated `bcrypt` to salt and hash passwords before storage.
* **Secure Authentication:** Implemented **JSON Web Tokens (JWT)** for stateless, secure user sessions.
* **HTTP Hardening:** Integrated `helmet.js` to automatically set security headers (CSP, X-Frame-Options, etc.).

---

## 🔍 Week 3: Penetration Testing & Logging
Final testing confirmed that the fixes successfully blocked attack vectors.

### **Penetration Test Results**
* **XSS Test:** Input was rejected; the script did not execute.
* **SQL Injection Test:** Payload `' OR 1=1--+` failed to grant access.
* **Error Handling:** Implemented generic "Invalid username or password" messages to prevent account enumeration.

### **Security Logging (Winston)**
Implemented the **Winston** logging library to create an audit trail in `security.log`.
* Records application startup.
* Logs all signup and login activities.
* Tracks failed login attempts to detect potential brute-force attacks.

---

## 🚀 Technical Stack
* **Runtime:** Node.js
* **Framework:** Express.js
* **Security Tools:** Bcrypt, JWT, Helmet, Validator, Winston
* **Testing:** OWASP ZAP, Manual Penetration Testing

---

## 📝 Conclusion
This project successfully moved the application from a high-risk state to a hardened posture. By applying **Security by Design** principles—specifically input sanitization, cryptographic storage, and active monitoring—the risk of exploitation was significantly reduced.

---
**Author:** Sadia Tahir  
**Intern ID:** DHC-2603
