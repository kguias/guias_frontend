import { Link, Outlet } from "react-router-dom";

function Dashboard() {
  return (
    <div>
      <nav>
        <Link to="students">Students</Link>
        <Link to="courses">Courses</Link>
        <Link to="enrollment">Enrollment</Link>
        <Link to="reports">Reports</Link>
        <Link to="settings">Settings</Link>
      </nav>

      <main>
        <Outlet /> {/* This will render the selected page */}
      </main>
    </div>
  );
}

export default Dashboard;