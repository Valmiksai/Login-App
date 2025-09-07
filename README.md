# React & Node.js Login/Logout Flow

A simple and complete user authentication system built with React.js, Node.js, Express, and SQLite. This project demonstrates user registration, login, session management with cookies, and logout functionality.

## Features

- **User Registration**: New users can sign up with an email and password.
- **User Login**: Registered users can log in to access protected content.
- **Password Hashing**: Passwords are securely hashed using `bcryptjs` before being stored.
- **Session Management**: Uses `express-session` to maintain user sessions via HTTP cookies.
- **Protected Routes**: A `/dashboard` route that is only accessible to logged-in users.
- **Responsive UI**: A clean and modern UI for the login and registration forms.

## Tech Stack

- **Frontend**: React.js, React Router, Axios
- **Backend**: Node.js, Express.js
- **Database**: SQLite
- **Authentication**: `express-session`, `cookie-parser`, `bcryptjs`

## Project Structure

```
project-root/
│
├── backend/        # Node.js server
│   ├── db.js
│   ├── server.js
│   └── package.json
│
├── frontend/       # React.js client
│   ├── src/
│   │   ├── components/
│   │   ├── App.js
│   │   └── ...
│   └── package.json
│
└── README.md
```

## Setup and Run Instructions

### Prerequisites

- Node.js (v14 or later)
- npm (or yarn)

### 1. Backend Setup

First, navigate to the `backend` directory and install the necessary dependencies.

```bash
cd backend
npm install
```

Once the packages are installed, you can start the backend server.

```bash
npm start
```

The server will start on `http://localhost:5000`. A `users.db` file will be automatically created in the `backend` directory to store user data.

### 2. Frontend Setup

In a new terminal window, navigate to the `frontend` directory and install its dependencies.

```bash
cd frontend
npm install
```

After installation, start the React development server.

```bash
npm start
```

The application will open automatically in your browser at `http://localhost:3000`.

### How It Works

1.  Navigate to `http://localhost:3000/register` to create a new account.
2.  After successful registration, you'll be redirected to the login page.
3.  Log in with your new credentials.
4.  Upon successful login, you will be redirected to the protected `/dashboard`.
5.  Your session is stored in a cookie. You can refresh the page or close the tab and will remain logged in.
6.  Click the "Logout" button on the dashboard to destroy the session and be redirected back to the login page.