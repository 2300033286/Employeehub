# EmployeeHub – Employee Management System

EmployeeHub is a MERN-stack employee management application designed to help administrators efficiently manage employee records and organizational departments.

The application provides a centralized dashboard for monitoring employee statistics, managing employee information, organizing departments, and searching or filtering employee records.

It combines a React-based frontend with a Node.js and Express backend, using MongoDB for persistent data storage and JWT-based authentication to protect administrative operations.

## Application Screenshots

### 1. Administrator Authentication

![Administrator Signup](screenshots/signup.png)

### 2. Dashboard

The dashboard provides an overview of employee statistics and department information.

![Dashboard Overview](screenshots/dashboard1.png)

![Dashboard Statistics](screenshots/dashboard2.png)

### 3. Employee Management

Administrators can add, view, search, filter, update, and delete employee records.

**Employee Entry Form**

![Employee Entry](screenshots/employee_entry.png)

**Employee List**

![Employees List](screenshots/employees_list.png)

### 4. Department Management

Administrators can view and manage organizational departments.

![Departments List](screenshots/departments_list.png)

## Project Demo

Watch the EmployeeHub application demonstration:

[**▶ Watch EmployeeHub Demo**](https://drive.google.com/file/d/1Go9rU8t5lPwIlD8qZf66Rc9vuISz6WRW/view?usp=sharing)


## Features

- **Administrator Authentication:** Register and sign in using password hashing with bcryptjs and JWT-based authentication.
- **Dashboard:** View employee statistics, including total, active, and inactive employees, along with department counts.
- **Employee Management:** Add, view, edit, and delete employee records.
- **Employee Search:** Search employees using their name, employee ID, or email address.
- **Department Filtering:** Filter employee records based on their assigned department.
- **Department Management:** Create, view, and delete organizational departments.
- **Input Validation:** Validate user inputs and handle invalid or missing information.
- **API Error Handling:** Handle backend errors and provide appropriate responses.
- **Database Integration:** Store and manage employee, administrator, and department information using MongoDB.

## Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- Axios
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (JSON Web Tokens)
- bcryptjs

### Development Tools
- Visual Studio Code
- npm
- Git and GitHub
- MongoDB Atlas / MongoDB Local

## Application Architecture

EmployeeHub follows a client-server architecture consisting of a React frontend, Express REST API backend, and MongoDB database.

### Architecture Overview

```text
                  ADMINISTRATOR
                        |
                        v
                 REACT FRONTEND
                   (React + Vite)
                        |
                   AXIOS REQUESTS
                        |
                        v
                NODE.JS + EXPRESS
                        |
             -----------------------
             |          |          |
             v          v          v
           Routes   Middleware   Controllers
             |          |          |
             -----------------------
                        |
                        v
                     MONGOOSE
                        |
                        v
                     MONGODB
```

### Architecture Components

- **Frontend:** Provides the administrator interface, dashboard, employee forms, department management, search, and filtering functionality.
- **Backend:** Handles REST API requests, authentication, employee CRUD operations, department management, and validation.
- **Database:** MongoDB stores administrator accounts, employee records, and department information.
- **Authentication:** JWT-based authentication protects administrative API endpoints. Passwords are hashed using bcryptjs.
- **API Communication:** Axios connects the React frontend with the Express backend through REST API requests.

## Project Structure

```text
EmployeeHub/
│
├── backend/                    # Express backend
├── frontend/                   # React frontend
├── screenshots/                # Application screenshots
│   ├── dashboard1.png
│   ├── dashboard2.png
│   ├── departments_list.png
│   ├── employee_entry.png
│   ├── employees_list.png
│   └── signup.png
│
├── .gitignore
├── code0-log.md
├── package-lock.json
└── README.md
```

## Database and Data Management

The application uses MongoDB with Mongoose to manage and persist application data.

The main data entities include:

- **Administrator:** Stores administrator account information and authentication credentials.
- **Employee:** Stores employee details, including employee ID, name, email, department, and other employee-related information.
- **Department:** Stores department information used to organize and categorize employees.

Passwords are hashed using bcryptjs before being stored in the database.

## API Overview

The backend provides REST API endpoints for authentication, employee management, department management, and dashboard statistics.

### Authentication APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register a new administrator |
| POST | `/api/auth/login` | Authenticate administrator and receive JWT |

### Employee APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/employees` | Retrieve employees with search and filtering |
| GET | `/api/employees/stats` | Retrieve dashboard statistics |
| POST | `/api/employees` | Create a new employee |
| GET | `/api/employees/:id` | Retrieve an individual employee |
| PUT | `/api/employees/:id` | Update employee information |
| DELETE | `/api/employees/:id` | Delete an employee |

### Department APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/departments` | Retrieve all departments |
| POST | `/api/departments` | Create a new department |
| DELETE | `/api/departments/:id` | Delete a department |

Protected endpoints require valid JWT authentication.

## Installation and Setup

### Prerequisites

Install the following before running the application:

- Node.js 18 or later
- MongoDB local installation or MongoDB Atlas account
- npm
- Git
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd EmployeeHub
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example` as a reference.

Configure the required environment variables:

```env
PORT=5000
MONGODB_URI=<your-mongodb-connection-string>
JWT_SECRET=<your-secure-jwt-secret>
```

For Windows PowerShell, copy the example environment file:

```powershell
Copy-Item .env.example .env
```

Update the environment variables with your MongoDB connection string and a strong JWT secret.

**Important:** Never commit your actual `.env` file or expose database credentials and authentication secrets.

### 3. Frontend Setup

Open a second terminal from the project root:

```bash
cd frontend
npm install
```

### 4. Running the Application

Start the backend and frontend in separate terminals.

**Backend:**

```bash
cd backend
npm run dev
```

The backend API runs at:

`http://localhost:5000`

**Frontend:**

```bash
cd frontend
npm run dev
```

Open the Vite development URL shown in the terminal, usually:

`http://localhost:5173`

## Application Workflow

1. Open the EmployeeHub application.
2. Register a new administrator account.
3. Sign in using the registered credentials.
4. Access the dashboard to view employee and department statistics.
5. Create departments to organize employee records.
6. Add employees with their required information.
7. View and manage employee records.
8. Search employees using their name, employee ID, or email.
9. Filter employees by department.
10. Update or delete employee records when required.

## Testing and Quality Checks

The following application workflows should be tested:

### Authentication Testing

- Register an administrator using valid details.
- Test duplicate email registration.
- Test password validation.
- Sign in using valid credentials.
- Test invalid login credentials.

### Employee Management Testing

- Add an employee with valid information.
- Test missing or invalid employee details.
- Test duplicate employee IDs.
- Search employees by name, ID, and email.
- Filter employees by department.
- Update employee information.
- Delete an employee.

### Department Management Testing

- Create a new department.
- Test duplicate department names.
- View the department list.
- Delete an existing department.

### Dashboard Testing

- Verify total employee count.
- Verify active employee count.
- Verify inactive employee count.
- Verify total department count.
- Confirm dashboard statistics update after employee and department operations.

### Authentication and API Testing

- Verify protected API endpoints require authentication.
- Test invalid or missing JWT tokens.
- Verify appropriate API error responses.

## AI Development Experience – Code0

The Code0 VS Code extension was used during the development process to assist with understanding application functionality, reviewing source code, identifying potential issues, and improving implementation quality.

Code0 served as a development assistant, while implementation decisions and verification remained the developer's responsibility.

### Development Activities

The development activities and actual Code0 prompts, outcomes, and verification results are documented in:

`code0-log.md`

## Known Limitations and Future Improvements

### Known Limitations

- The application currently supports a single administrator role.
- Role-based access control is not implemented.
- Department names are stored as text in employee records. Renaming a department does not automatically update existing employee records.
- Production deployment requires additional security configurations.
- Authentication currently uses JWT-based token handling and can benefit from more secure cookie-based session management.

### Future Improvements

- Implement role-based access control for administrators, HR managers, and employees.
- Add employee profile pictures and document uploads.
- Implement employee attendance and leave management.
- Add advanced employee analytics and reporting.
- Introduce pagination for large employee datasets.
- Add email notifications and password recovery.
- Improve security with secure cookie-based authentication and rate limiting.
- Deploy the application with production-ready database and server configurations.

## Conclusion

EmployeeHub demonstrates the development of a full-stack Employee Management System using the MERN stack.

It brings together administrator authentication, employee record management, department organization, search and filtering, and dashboard analytics in a centralized web application.

The project demonstrates practical implementation of React.js, Node.js, Express.js, MongoDB, REST API integration, and JWT-based authentication.
