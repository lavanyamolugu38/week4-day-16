"use client";

import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();

  const projects = [
    {
      id: 1,
      name: "Employee Management System",
      description: "Full stack employee management application",
    },
    {
      id: 2,
      name: "Timesheet Application",
      description: "Project and employee timesheet tracking system",
    },
  ];

  const tasks = [
    {
      id: 1,
      task: "Create Login Page",
      status: "Completed",
      project: "Employee Management System",
    },
    {
      id: 2,
      task: "Dashboard UI",
      status: "In Progress",
      project: "Timesheet Application",
    },
  ];

  const timesheets = [
    {
      id: 1,
      project: "Timesheet Application",
      task: "Dashboard UI",
      hours: 5,
      date: "05-08-2026",
    },
  ];

  function logout() {
    localStorage.removeItem("token");
    router.push("/login");
  }

  return (
    <div className="dashboard-container">

      <h1 className="dashboard-title">
        WorkHub Dashboard
      </h1>


      <div className="dashboard-cards">


        {/* PROJECTS */}

        <div className="dashboard-card">

          <h2>Projects</h2>

          {projects.map((project) => (
            <div className="info-card" key={project.id}>

              <p>
                <b>ID:</b> {project.id}
              </p>

              <p>
                <b>Name:</b> {project.name}
              </p>

              <p>
                <b>Description:</b> {project.description}
              </p>

            </div>
          ))}

        </div>



        {/* TASKS */}

        <div className="dashboard-card">

          <h2>Tasks</h2>

          {tasks.map((task) => (
            <div className="info-card" key={task.id}>

              <p>
                <b>ID:</b> {task.id}
              </p>

              <p>
                <b>Task:</b> {task.task}
              </p>

              <p>
                <b>Status:</b> {task.status}
              </p>

              <p>
                <b>Project:</b> {task.project}
              </p>

            </div>
          ))}

        </div>



        {/* TIMESHEET */}

        <div className="dashboard-card">

          <h2>Timesheets</h2>

          {timesheets.map((sheet) => (
            <div className="info-card" key={sheet.id}>

              <p>
                <b>ID:</b> {sheet.id}
              </p>

              <p>
                <b>Project:</b> {sheet.project}
              </p>

              <p>
                <b>Task:</b> {sheet.task}
              </p>

              <p>
                <b>Hours:</b> {sheet.hours}
              </p>

              <p>
                <b>Date:</b> {sheet.date}
              </p>

            </div>
          ))}

        </div>


      </div>


      <button
        onClick={logout}
        style={{
          marginTop: "30px",
          padding: "14px 30px",
          borderRadius: "10px",
          border: "none",
          background: "#2563eb",
          color: "white",
          fontSize: "16px",
          fontWeight: "600",
          cursor: "pointer",
        }}
      >
        Logout
      </button>


    </div>
  );
}