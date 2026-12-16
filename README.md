# Student Portal (MERN Stack)

**Live demo:** https://zia-student-portal.vercel.app

**Open a portal in one click (no typing):**
[Faculty portal demo](https://zia-student-portal.vercel.app/demo/faculty) · [Student portal demo](https://zia-student-portal.vercel.app/demo/student)

The landing page and login page also have one-click demo buttons. They sign in with these demo accounts behind the scenes, so the server's normal login and role checks still apply:

| Demo account | Email | Password |
| --- | --- | --- |
| Faculty | `faculty@demo.com` | `demo1234` |
| Student | `student@demo.com` | `demo1234` |

You can also register your own account, which is always a student account.

## Overview

This Student Portal is a full-stack web application built using the MERN stack (MongoDB, Express.js, React and Node.js). It features JWT authentication, role-based authorization, student management and attendance management through a React frontend connected to an Express/Node backend and MongoDB database.

This project marks an important milestone in my web development journey. While AI tools were used to accelerate development and explore concepts, significant effort was spent understanding application architecture, data flow, authentication, routing, debugging, database interactions and frontend-backend integration rather than relying solely on generated code.

## Screenshots

| Landing page | Faculty dashboard |
| --- | --- |
| ![Landing page with Faculty and Student portals](Working%20Project%20Screenshots/Screenshot%20%2817%29.png) | ![Faculty dashboard with enrollment and attendance charts](Working%20Project%20Screenshots/Screenshot%20%2819%29.png) |
| **Student directory** | **Attendance records** |
| ![Student directory with search, edit and delete](Working%20Project%20Screenshots/Screenshot%20%2820%29.png) | ![Attendance records with status badges](Working%20Project%20Screenshots/Screenshot%20%2822%29.png) |
| **Editing a student** | **Student dashboard** |
| ![Edit student form in a modal](Working%20Project%20Screenshots/Screenshot%20%2826%29.png) | ![Student dashboard with courses and attendance](Working%20Project%20Screenshots/Screenshot%20%2824%29.png) |

## Features

### Authentication
- User Registration
- User Login
- JWT-based Authentication (tokens expire after 1 day)
- Passwords hashed with bcrypt
- Protected Routes
- Session Persistence

### Authorization
- Role-Based Access Control, enforced on the server for every API request
- Faculty and Student access separation

| | Faculty | Student |
| --- | --- | --- |
| Manage students (view, add, edit, delete) | ✅ | ❌ |
| Manage attendance records | ✅ | ❌ |
| Manage user accounts | ✅ | ❌ |
| Student dashboard and profile | ❌ | ✅ |

Public registration always creates a student account, so nobody can make themselves faculty.

### Student Management
- View Students
- Add Students
- Update Students
- Delete Students

### Attendance Management
- View Attendance Records
- Create Attendance Records
- Update Attendance Data
- Delete Attendance Data

### Database Integration
- MongoDB Database
- Mongoose Models
- Persistent Data Storage

## Tech Stack

- **Frontend:** React, React Router, Vite, Recharts, Fetch API
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Authentication:** JSON Web Tokens (JWT), bcrypt
- **Deployment:** Vercel (frontend and API) with MongoDB Atlas
- **Version Control:** Git, GitHub

## How It Works

1. The user logs in. The server checks the password with bcrypt and returns a signed JWT that contains the user's role.
2. React stores the token and sends it with every API request in the `Authorization` header.
3. On the server, `authMiddleware` verifies the token and `roleMiddleware` checks the role before any student, attendance or user data is touched.
4. React also uses the role to open the right portal, but the server is what actually protects the data.

In production the React build and the Express API are deployed together on Vercel: `api/index.js` runs the Express app as a serverless function, and `vercel.json` sends every `/api/*` request to it.

## Run It Locally

You need Node.js 20+ and MongoDB running locally (or a MongoDB Atlas connection string).

```bash
# 1. Backend
cd server
npm install
cp .env.example .env    # then set MONGO_URI and JWT_SECRET
npm run dev             # http://localhost:5000

# 2. Frontend (in a second terminal)
cd client
npm install
npm run dev             # http://localhost:5173
```

Set `SEED_DEMO_DATA=true` in `server/.env` to create the two demo accounts and some sample students and attendance.

## Project Structure

```text
student-portal/
├── api/
│   └── index.js                 # Vercel entry point for the Express app
├── client/
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── assets/
│       ├── components/
│       │   ├── attendance/      # AttendanceForm, AttendanceTable
│       │   ├── common/          # App shells, Modal, ProtectedRoute, ...
│       │   └── students/        # Profile, StudentForm, StudentTable
│       ├── context/             # AuthContext
│       ├── hooks/               # useResource
│       ├── pages/
│       │   ├── Attendance/
│       │   ├── Authentication/  # LoginPage, RegisterPage
│       │   ├── Dashboard/       # FacultyDashboard, StudentDashboard
│       │   ├── HomePage/        # LandingPage
│       │   └── Students/
│       ├── services/            # api.js, roles.js
│       └── styles/
├── server/
│   ├── app.js                   # Express app (middleware + routes)
│   ├── server.js                # Local entry point (app.listen)
│   ├── config/                  # db.js, jwt.js, seedDemoData.js
│   ├── controllers/             # attendance, student, user
│   ├── middleware/              # authMiddleware, roleMiddleware
│   ├── models/                  # Attendance, Student, User
│   ├── routes/                  # attendance, student, user
│   └── .env.example
├── Working Project Screenshots/
└── vercel.json
```

## What I Learned

Key areas of growth include:
- Full-stack architecture
- REST API development
- MongoDB database design
- Authentication using JWT
- Role-based authorization
- React state management
- Routing and protected routes
- Debugging frontend/backend integration issues
- Git and GitHub workflows
- Working effectively with AI-assisted development tools like Copilot, ChatGPT and Codex

## Known Limitations

- The student dashboard and profile show sample data and are not connected to the API yet.
- Attendance records store the student's name rather than linking to a student record.
- Error handling is basic and not yet centralized.
- UI/UX can be improved further.
- Input validation could be more comprehensive.
- Testing is currently manual.
- Some components may still require refactoring and polishing.

## Update: Security Fixes and Deployment (December 2026)

- **Role-based authorization now works on the server.** `roleMiddleware.js` was an empty file, so faculty-only data was open to any logged-in user. Student, attendance and user routes now require a valid token and the faculty role.
- **Registration can't create faculty accounts.** It used to save the whole request body, so sending `role: "faculty"` worked. It now only reads name, email and password.
- **Password hashes are never returned** by the API, and passwords can't be changed through the update route.
- **The JWT secret moved to an environment variable** (it was hardcoded), and tokens now expire.
- **`server/.env` is no longer tracked by Git.** It only ever held a local database address, and `.env.example` documents the settings instead.
- **Deployed on Vercel** with MongoDB Atlas, plus demo accounts so visitors can try both portals.

## AI Usage Disclosure

AI tools were used during development to:
- Accelerate implementation
- Explore unfamiliar concepts
- Debug issues
- Generate alternative solutions
- Review architectural decisions

Significant time was spent:
- Understanding generated code
- Debugging issues manually
- Making architectural decisions
- Tracing data flow between systems
- Verifying integrations between frontend, backend and database layers

## Future Improvements

Planned enhancements include:
- Course Management Module
- Results / Grades Module
- Connecting the student dashboard to real data
- Dashboard Analytics
- Advanced Search and Filtering
- Password Reset Functionality
- Improved Error Handling
- Automated Testing
- Docker
- CI/CD Workflows

---

Aspiring Junior Full-Stack Developer and MSc in IT Management & AI Specialization Student in Malta.
