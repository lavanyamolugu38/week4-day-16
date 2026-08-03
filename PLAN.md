# WorkHub Capstone Build Plan

## 1. Project Overview

WorkHub is a project and task management application.
The goal is to build a system where users can manage projects,
tasks, and timesheet entries using a secure frontend and backend.
## 2. Screens Required

The WorkHub application requires the following screens:

1. Login Screen
2. Dashboard Screen
3. Projects Screen
4. Tasks Screen
5. Timesheet Screen
## 3. API Endpoints Required

### Authentication

- POST /login


### Projects

- GET /projects
- POST /projects
- PUT /projects/:id
- DELETE /projects/:id


### Tasks

- GET /tasks
- POST /tasks
- PUT /tasks/:id
- DELETE /tasks/:id


### Timesheets

- GET /timesheets
- POST /timesheets
- PUT /timesheets/:id
- DELETE /timesheets/:id
## 4. Database Tables and Fields

### Users Table

- id
- name
- email
- password


### Projects Table

- id
- name
- description
- created_at


### Tasks Table

- id
- project_id
- title
- status
- created_at


### Timesheet Entries Table

- id
- employee_id
- project_id
- task_id
- hours
- date
- created_at
## 5. Acceptance Criteria

The WorkHub application is complete when:

1. Users can log in successfully.
2. Users can view and manage projects.
3. Users can view and manage tasks.
4. Users can create and manage timesheet entries.
5. APIs return correct responses.
6. Database data is stored correctly.
7. Features work according to the specification.
8. No additional features are added outside the requirements.
## 6. Day-by-Day Build Plan

### Day 16 - Documentation First Development

Tasks:
- Understand capstone requirements
- Create build plan
- Document screens, APIs, and database tables
- Build first small feature slice


### Day 17 - Authentication

Tasks:
- Build login functionality
- Connect frontend with authentication API
- Secure user access


### Day 18 - Projects and Tasks

Tasks:
- Build project management features
- Build task management features
- Connect APIs with frontend


### Day 19 - Timesheet Management

Tasks:
- Build timesheet features
- Connect timesheet APIs
- Test functionality


### Day 20 - Final Review

Tasks:
- Test complete application
- Fix issues
- Complete documentation
- Prepare final submission
## 7. Ideas for Later

The following ideas are not part of the current specification.
They can be considered for future improvements:

- Additional dashboard analytics
- Extra user customization options
- More notification features
- UI improvements