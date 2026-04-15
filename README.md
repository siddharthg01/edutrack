# 🎓 EduTrack 
**Student Performance and Attendance Management System**

EduTrack is a robust, role-based academic management platform built with the MERN stack. Designed specifically for the Computer Science & Engineering (CSE) department, it digitalizes and streamlines the tracking of Continuous Internal Evaluation (CIE) marks, attendance, and faculty assignments.

---

## 🚀 Features by Role

### 👨‍💻 Controller of Academics (Super Admin)
* **Unified Dashboard:** Complete oversight of the academic structure.
* **User Management:** Create, edit, and manage Faculty and Student accounts.
* **Subject & Section Mapping:** Dynamically assign faculty members to specific subjects and sections.
* **Dual-Encryption Security:** Securely view decrypted student/faculty passwords for account recovery, while maintaining strict `bcrypt` hashing for login authentication.

### 👨‍🏫 Lecturer (Faculty)
* **Card-Based Console:** Instantly view assigned classes (Subject, Semester, Section) upon login.
* **Attendance Tracking:** Mark daily attendance with "Mark All Present/Absent" shortcuts.
* **CIE Marks Entry:** Input CIE 1, CIE 2, and CIE 3 marks securely without overwriting existing data.
* **Smart Validation:** Prevents submission of empty batches and ensures marks stay within valid limits.

### 👨‍🎓 Student
* **Real-Time Analytics Dashboard:** Modern, card-based UI displaying academic standing.
* **Attendance Tracking:** View total classes, attended classes, and overall percentage.
* **Performance Status:** Automatically calculates average CIE marks and assigns a real-time performance status (*Excellent, Good, Average, Poor*).
* **Secure Login:** Encrypted credentials and isolated data fetching.

---

## 🛠️ Tech Stack

**Frontend:**
* React.js
* Tailwind CSS (for modern, responsive, card-based UI)
* React Router DOM (client-side routing)
* Axios (API communication)

**Backend:**
* Node.js & Express.js (RESTful API architecture)
* MongoDB & Mongoose (Database and Object Data Modeling)
* Bcrypt.js (One-way password hashing)
* Node Crypto Module (Two-way AES encryption)
* CORS & Dotenv

---

## 🔒 Security Architecture: Dual-Encryption
EduTrack utilizes a unique dual-encryption approach to balance strict security with administrative usability:
1. **Bcrypt Hashing:** Passwords are mathematically hashed before saving. This is a one-way function used exclusively for secure user login.
2. **AES Encryption:** Passwords are simultaneously encrypted into a reversible cipher string using a secret key. This allows the Super Admin to decrypt and view passwords for forgotten account recovery, without compromising the login hash.

---

## ⚙️ Local Setup & Installation

### Prerequisites
* [Node.js](https://nodejs.org/) installed
* [MongoDB](https://www.mongodb.com/) installed locally or a MongoDB Atlas URI

### 1. Clone the Repository
```bash
git clone [https://github.com/yourusername/edutrack.git](https://github.com/yourusername/edutrack.git)
cd edutrack
