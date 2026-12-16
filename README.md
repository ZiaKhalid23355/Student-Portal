Overview
This Student Portal is a full-stack web application built using the MERN stack (MongoDB, Express.js, React and Node.js). It features JWT authentication, role-based authorization, student management and attendance management through a React frontend connected to an Express/Node backend and MongoDB database.

This project marks an important milestone in my web development journey. While AI tools were used to accelerate development and explore concepts, significant effort was spent understanding application architecture, data flow, authentication, routing, debugging, database interactions and frontend-backend integration rather than relying solely on generated code.

Features
Authentication
* User Registration
* User Login
* JWT-based Authentication
* Protected Routes
* Session Persistence

Authorization
* Basic Role-Based Access Control
* Faculty and Student access separation

Student Management
* View Students
* Add Students
* Update Students
* Delete Students

Attendance Management
* View Attendance Records
* Create Attendance Records
* Update Attendance Data
* Delete Attendance Data

Database Integration
* MongoDB Database
* Mongoose Models
* Persistent Data Storage

Tech Stack
Frontend
* React
* React Router
* Axios

Backend
* Node.js
* Express.js

Database
* MongoDB
* Mongoose

Authentication
* JSON Web Tokens (JWT)

Version Control
* Git
* GitHub

Project Structure
Frontend(client)
Client/SRC
├───App.jsx
├───main.jsx
├───assets
│ 		Faculty_Student_Login_Page.jpg
├───components
│ ├───attendance
│ │ 	AttendanceForm.jsx
│ │ 	AttendanceTable.jsx
│ ├───common
│ │ 	DataState.jsx
│ │ 	FacultyAppShell.jsx
│ │ 	Modal.jsx
│ │ 	PageHeader.jsx
│ │ 	ProtectedRoute.jsx
│ │ 	StudentAppShell.jsx
│ └───students
│ 		Profile.jsx
│ 		StudentForm.jsx
│ 		StudentTable.jsx
├───context
│ 		AuthContext.jsx
├───hooks
│ 		useResource.js
├───pages
│ ├───Attendance
│ │ 	AttendancePage.jsx
│ ├───Authentication
│ │ 	LoginPage.jsx
│ │ 	RegisterPage.jsx
│ ├───Dashboard
│ │ 	FacultyDashboard.jsx
│ │ 	StudentDashboard.jsx
│ ├───HomePage
│ │ 	LandingPage.jsx
│ ├───Students
│ │ 	StudentsPage.jsx
│ └─────Welcome Page
│    	FacultyLogin.jsx
│    	StudentLogin.jsx
├───services
│ 		api.js
└───styles
		all.css
 		App.css
 		index.css

Backend (Server)
├───config
│ 		db.js
│───controllers
│ 		attendanceController.js
│ 		studentController.js
│ 		userController.js 
├───middleware
│ 		authMiddleware.js
│ 		roleMiddleware.js
├───models
│ 		Attendance.js
│ 		Student.js
│ 		User.js
├───node_modules
├───routes
│ 		attendanceRoutes.js
│ 		studentRoutes.js
│ 		userRoutes.js
├───.env
├───package-lock.json
├───package.json
└───server.js

Working Project Screenshots
└────Screenshots Attached

What I Learned-
Key areas of growth include:
* Full-stack architecture
* REST API development
* MongoDB database design
* Authentication using JWT
* Role-based authorization
* React state management
* Routing and protected routes
* Debugging frontend/backend integration issues
* Git and GitHub workflows
* Working effectively with AI-assisted development tools like copilot, chatgpt, codex.

Known limitations include:
* Role-based authorization is functional but can be improved.
* Error handling is basic and not yet centralized.
* UI/UX can be improved further.
* Input validation could be more comprehensive.
* Testing is currently manual.
* Deployment has not yet been implemented.
* Some components may still require refactoring and polishing.

AI Usage Disclosure
AI tools were used during development to:
* Accelerate implementation
* Explore unfamiliar concepts
* Debug issues
* Generate alternative solutions
* Review architectural decisions

Significant time was spent
* Understanding generated code
* Debugging issues manually
* Making architectural decisions
* Tracing data flow between systems
* Verifying integrations between frontend, backend and database layers

Future Improvements
Planned enhancements include:
* Course Management Module
* Results / Grades Module
* Dashboard Analytics
* Advanced Search and Filtering
* Password Reset Functionality
* Improved Error Handling
* Automated Testing
* Deployment
* Dockers
* CI/CD Workflows

Aspiring Junior Full-Stack Developer and MSc in IT Management & AI Specialization Student in Malta.