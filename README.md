
# Employee Attendance API

Employee Attendance API is a backend REST API built using Node.js, Express.js, and MongoDB. It helps manage employee information and attendance records with authentication and role-based access.

## Features

- Employee Management
- Add New Employee
- Employee Login
- Get Employee Details
- Update Employee Details
- Delete Employee
- Admin Management
- Attendance Management
- JWT Authentication
- Protected Routes
- Centralized Error Handling
- MongoDB Database Integration

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- JavaScript
- Postman
- Git & GitHub

## Project Structure

```text
exam-nodejs/
│
├── config/
│   └── db.js
│
├── controller/
│   ├── Faculty.controller.js
│   └── attendance.controller.js
│
├── middleware/
│   ├── HttpError.js
│   └── auth.js
│
├── model/
│   ├── Employee.model.js
│   └── attendance.model.js
│
├── routes/
│   ├── Employee.router.js
│   ├── admin.router.js
│   └── attendance.router.js
│
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Installation

### 1. Clone Repository

```bash
git clone https://github.com/sarvaiyaparthraj/NODE-JS-exam.git
```

### 2. Open Project Folder

```bash
cd NODE-JS-exam
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Setup Environment Variables

Create a `.env` file in the root directory.

Add the environment variables required by your project. Example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Use the exact variable names referenced in your source code.

### 5. Run Project

```bash
npm start
```

Or, if a development script is configured:

```bash
npm run dev
```

## API Testing

You can test all API endpoints using Postman.

### Employee APIs

Employee-related routes are available in:

```text
routes/Employee.router.js
```

### Admin APIs

Admin-related routes are available in:

```text
routes/admin.router.js
```

### Attendance APIs

Attendance-related routes are available in:

```text
routes/attendance.router.js
```

### JWT Authentication

For protected routes, pass the authentication token in the request header:

```http
Authorization: Bearer YOUR_TOKEN
```

Use the login API to obtain a valid token.

## Database

This project uses MongoDB as its database and Mongoose for database operations.

Database connection configuration is available in:

```text
config/db.js
```

## Error Handling

Centralized error handling is implemented using:

```text
middleware/HttpError.js
```

Authentication middleware:

```text
middleware/auth.js
```

## Git Ignore

The following files and folders are excluded from Git:

```text
node_modules/
.env
npm-debug.log*
```

Never upload your `.env` file or expose database credentials and JWT secrets.

## Author

**Parthrajsinh Sarvaiya**

GitHub: [sarvaiyaparthraj](https://github.com/sarvaiyaparthraj)

## GitHub Repository

[Employee Attendance API](https://github.com/sarvaiyaparthraj/NODE-JS-exam)

---

**Thank You!**


<img width="1919" height="1029" alt="Screenshot 2026-12-30 143537" src="https://github.com/user-attachments/assets/64e3e06b-3d29-4073-9cfa-615c57193ab6" />
<img width="1919" height="1030" alt="Screenshot 2026-12-30 143546" src="https://github.com/user-attachments/assets/a9a1eba2-cd76-44c8-9260-21d8a0ae7d66" />
<img width="1919" height="1036" alt="Screenshot 2026-12-30 143555" src="https://github.com/user-attachments/assets/4ea7167c-7744-407b-99fa-5e0fad725fef" />
<img width="1919" height="1018" alt="Screenshot 2026-12-30 143612" src="https://github.com/user-attachments/assets/6cd0e101-41cb-4877-a6e4-1271b4c29c7c" />
<img width="1919" height="1028" alt="Screenshot 2026-12-30 143948" src="https://github.com/user-attachments/assets/d869f473-42de-40d1-a158-63ebd27cc4a9" />
<img width="1918" height="1036" alt="Screenshot 2026-12-30 144104" src="https://github.com/user-attachments/assets/040f267c-4b7e-4d63-89ca-ad698a48c537" />
