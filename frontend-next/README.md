# WorkHub - Capstone Frontend

## Week 4 - Day 17: Build the Capstone Frontend

## Project Overview

WorkHub is a Next.js + TypeScript frontend application built as a Vertical Slice capstone project.

The goal of Day 17 was to create the main application screens, add navigation, manage UI state, and prepare the frontend for API integration.

## Day 17 Objectives Completed

- Built WorkHub frontend screens using Next.js and TypeScript
- Created Login screen
- Created Dashboard screen
- Added navigation between screens
- Added typed React components
- Styled application UI
- Prepared frontend structure for future API integration

## Screens Implemented

### 1. Login Screen

Route:


/login


Features:

- Email input
- Password input
- Client-side validation
- Login button
- Navigation to dashboard

---

### 2. Dashboard Screen

Route:


/dashboard


Features:

- Welcome section
- Summary placeholders
- Navigation base for WorkHub modules

---

### 3. Projects Screen

Route:


/projects


Features:

- Display project list
- Show project information
- Typed project data

---

### 4. Tasks Screen

Route:


/tasks


Features:

- Display tasks
- Show tasks based on selected project
- Typed task data

---

### 5. Timesheet Entry Screen

Route:


/timesheet


Features:

- Project selection
- Task selection
- Hours input
- Date input
- Client-side validation

Validation Rules:

- All fields are required
- Hours must be greater than 0
- Hours must not exceed 24
- Date cannot be in the future

---

## Technologies Used

- Next.js
- React
- TypeScript
- Tailwind CSS
- npm

## Project Structure


frontend-next
│
├── app
│ │
│ ├── login
│ │ └── page.tsx
│ │
│ ├── dashboard
│ │ └── page.tsx
│ │
│ ├── projects
│ │ └── page.tsx
│ │
│ ├── tasks
│ │ └── page.tsx
│ │
│ ├── timesheet
│ │ └── page.tsx
│ │
│ ├── globals.css
│ └── layout.tsx
│
└── package.json


## Data Types

The application uses TypeScript types:

```ts
type Project = {
  id: number;
  name: string;
  description: string;
};

type Task = {
  id: number;
  projectId: number;
  title: string;
  status: string;
};

type TimesheetEntry = {
  id: number;
  projectId: number;
  taskId: number;
  hours: number;
  date: string;
};
Running the Project

Install dependencies:

npm install

Start development server:

npm run dev

Open:

http://localhost:3000
Git Branch

Day 17 work completed on:

day17-frontend
Day 17 Deliverables
Capstone frontend screens
Navigation between screens
Typed components
Responsive UI

