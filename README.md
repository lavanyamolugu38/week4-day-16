# WorkHub – Capstone Frontend

## Week 4 – Day 17

### Project Overview

WorkHub is a frontend application built using **Next.js**, **React**, **TypeScript**, and **Tailwind CSS**. The objective of Day 17 was to build the frontend screens of the WorkHub Vertical Slice, implement navigation between screens, and prepare the application for backend API integration.

---

## Learning Objectives

* Build the WorkHub frontend using Next.js and TypeScript.
* Create reusable and typed React components.
* Implement navigation between application screens.
* Add client-side validation for forms.
* Design responsive layouts using Tailwind CSS.

---

## Features Implemented

### Login Screen

* Email input
* Password input
* Login button
* Client-side validation
* Navigation to Dashboard

### Dashboard Screen

* Welcome section
* Summary cards
* Navigation to other modules

### Projects Screen

* Display list of projects
* Reusable project cards

### Tasks Screen

* Display project tasks
* Typed task data

### Timesheet Entry Screen

* Project selection
* Task selection
* Hours input
* Date input
* Client-side validation

---

## Validation Rules

* All fields are required.
* Hours must be greater than 0.
* Hours must not exceed 24.
* Date cannot be in the future.
* Invalid forms cannot be submitted.

---

## Technologies Used

* Next.js
* React
* TypeScript
* Tailwind CSS
* npm

---

## Project Structure

```text
app/
├── dashboard/
│   └── page.tsx
├── login/
│   └── page.tsx
├── projects/
│   └── page.tsx
├── tasks/
│   └── page.tsx
├── timesheet/
│   └── page.tsx
├── globals.css
├── layout.tsx
└── page.tsx
```

---

## Navigation Flow

```text
Login
   ↓
Dashboard
   ↓
Projects
   ↓
Tasks
   ↓
Timesheet Entry
```

---

## How to Run

1. Install dependencies

```bash
npm install
```

2. Start the development server

```bash
npm run dev
```

3. Open the application

```text
http://localhost:3000
```

---

## Deliverables

* Capstone frontend
* Login screen
* Dashboard screen
* Projects screen
* Tasks screen
* Timesheet Entry screen
* README.md
* REFLECTION.md
* GitHub branch
* Pull Request


# WorkHub Slice – Day 18 Backend & End-to-End Integration

## Overview

WorkHub is an Employee Timesheet Management System built using **Next.js**, **Node.js**, **Express**, and **Supabase**. The application allows authenticated users to log in, view projects and tasks, and manage timesheet entries through a protected REST API.

---

## Tech Stack

### Frontend

* Next.js 16
* React
* TypeScript
* Tailwind CSS

### Backend

* Node.js
* Express.js
* JWT Authentication

### Database

* Supabase PostgreSQL

---

## Features

* User Login
* JWT Authentication
* Protected API Routes
* Dashboard
* Projects Page
* Tasks Page
* Timesheets Page
* Employees Page
* Reports Page
* Settings Page
* Sidebar Navigation
* Logout Functionality

---

## API Endpoints

### Authentication

POST /login

Returns a JWT token after successful authentication.

---

### Projects

GET /projects

Returns all projects for authenticated users.

---

### Tasks

GET /tasks

Returns all tasks for authenticated users.

---

### Timesheets

POST /timesheets

Creates a new timesheet entry.

---

## Environment Variables

Create a `.env` file in the backend.

```env
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_service_role_key
JWT_SECRET=your_secret_key
PORT=3000
```

---

## Installation

### Backend

```bash
cd timesheet-api
npm install
npm start
```

Backend runs on:

```
http://localhost:3000
```

---

### Frontend

```bash
cd frontend-next
npm install
npm run dev
```

Frontend runs on:

```
http://localhost:3001
```

---

## End-to-End Flow

1. User logs in.
2. Backend validates credentials.
3. JWT token is generated.
4. Frontend stores the token.
5. Protected API requests include the Authorization header.
6. Projects and tasks are loaded.
7. User submits a timesheet.
8. Data is stored in Supabase.
9. Dashboard reflects the updated information.

---

## Project Structure

```
workhub-slice/

├── frontend-next/
│   ├── app/
│   ├── components/
│   └── package.json
│
├── timesheet-api/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   └── index.js
│
├── README.md
└── reflection.md
```

---

## Testing

Completed tests:

* Login API
* Protected Routes
* Projects API
* Tasks API
* Timesheet API
* Dashboard Integration
* Frontend Navigation
* Logout

---

## Security

* JWT Authentication
* Protected Routes
* Environment Variables
* No secrets committed to GitHub

---

## Future Improvements

* Real-time dashboard statistics
* Charts and analytics
* Search and filtering
* Pagination
* User profile management
* Notifications

---

## Author

Lavanya Molugu

Week 4 – Day 18 Capstone Integration
