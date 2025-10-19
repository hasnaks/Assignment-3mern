# Employee App — Backend Completed

This folder contains the completed backend for the Employee App. The frontend build is in `dist/Frontend` and must not be modified.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set your MongoDB Atlas connection string in an environment variable named `MONGODB_URI`.
   Example (Linux/macOS):
   ```bash
   export MONGODB_URI="mongodb+srv://user:user@cluster0.u7ubhru.mongodb.net/employeeDB?retryWrites=true&w=majority"
   ```
   Example (Windows PowerShell):
   ```powershell
   $env:MONGODB_URI = 'mongodb+srv://<db_username>:<db_password>@cluster0.u7ubhru.mongodb.net/employeeDB?retryWrites=true&w=majority'
   ```

   Replace `<db_username>` and `<db_password>` with your credentials and `employeeDB` with your chosen database name if desired.

3. Start the server:
   ```bash
   npm start
   ```

4. API endpoints:
   - GET `/api/employees` — list all employees
   - GET `/api/employees/:id` — get single employee by id
   - POST `/api/employees` — add new employee (JSON body: name, designation, location, salary)
   - PUT `/api/employees/:id` — update employee by id
   - DELETE `/api/employees/:id` — delete employee by id

The server serves the frontend from `dist/Frontend` on the same port.