export default function DashboardPage() {
  return (
    <div className="dashboard-container">

      <h1 className="dashboard-title">
        Welcome to WorkHub
      </h1>

      <div className="dashboard-cards">

        <div className="dashboard-card">
          <h2>Projects</h2>
          <p>Manage all your projects</p>
        </div>

        <div className="dashboard-card">
          <h2>Tasks</h2>
          <p>Track and complete tasks</p>
        </div>

        <div className="dashboard-card">
          <h2>Timesheets</h2>
          <p>View your working hours</p>
        </div>

      </div>

    </div>
  );
}