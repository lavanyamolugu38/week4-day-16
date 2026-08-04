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
