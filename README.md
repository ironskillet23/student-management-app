# Student Management App

A simple full-stack web app for adding, editing, viewing and deleting students. Built with Node.js, Express and MySQL, with a plain HTML, CSS and JavaScript front end.

## Features

- Add a new student (name, email, age)
- View all students, newest first
- Edit a student's details
- Delete a student (with confirmation)
- Success and error messages

## Tech Stack

- **Front end:** HTML, CSS, JavaScript (Fetch API)
- **Back end:** Node.js, Express
- **Database:** MySQL
- **Other packages:** cors, dotenv, mysql2

## Project Structure

```
student-management-app/
├── server.js          # Express server and API routes
├── db.js              # MySQL database connection
├── .env.example       # Example environment settings
├── package.json
└── public/
    ├── index.html     # Main page
    ├── styles.css     # Styling
    └── script.js      # Front-end logic
```

## Prerequisites

- [Node.js](https://nodejs.org/) (version 18 or later recommended)
- [MySQL](https://dev.mysql.com/downloads/) and MySQL Workbench (or another MySQL client)
- [Git](https://git-scm.com/)

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/ironskillet23/Student_Management_App.git
cd Student_Management_App
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up the database

Open MySQL Workbench and run this SQL:

```sql
CREATE DATABASE your_database_name;

USE your_database_name;

CREATE TABLE students(
    id int primary key AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email varchar(100) NOT null,
    age int NOT NULL
);
```

### 4. Create your `.env` file

Copy `.env.example`, rename the copy to `.env`, and fill in your own MySQL details:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password_here
DB_NAME=your_database_name
DB_PORT=3306
PORT=3000
```

> **Important:** Never commit your `.env` file. It is listed in `.gitignore` so your password stays private.

### 5. Start the server

```bash
node server.js
```

You should see:

```
Server is running at http://localhost:3000
Connected to the database successfully
```

### 6. Open the app

Go to **http://localhost:3000** in your browser.

## API Endpoints

| Method | Endpoint             | Description           |
|--------|----------------------|-----------------------|
| GET    | `/api`               | Check API is running  |
| GET    | `/api/students`      | Get all students      |
| POST   | `/api/students`      | Add a new student     |
| PUT    | `/api/students/:id`  | Update a student      |
| DELETE | `/api/students/:id`  | Delete a student      |

**Example request body (POST / PUT):**

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "age": 20
}
```

## Troubleshooting

- **"Database connection error":** Check the values in your `.env` file and make sure MySQL is running.
- **Students show as "undefined":** Make sure the database and `students` table were created correctly.
- **Changes not showing:** Stop the server with `Ctrl + C`, restart with `node server.js`, and refresh the browser with `Ctrl + F5`.

## Author

Danielle Sands
