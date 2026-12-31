import React from "react";
import "./dashboard.css";

function Dashboard({ student, onLogout, onViewStudents }) {

    let students = [];

    try {
        const savedStudents = JSON.parse(
            localStorage.getItem("students")
        );
        students = Array.isArray(savedStudents) ? savedStudents : [];
    } catch {
        students = [];
    }

    return (
        <div className="dashboard-container">

            {/* Sidebar */}
            <aside className="dashboard-sidebar">

                <h2>Student Portal</h2>

                <nav>
                    <a href="#dashboard">Dashboard</a>
                    <a href="#profile">My Profile</a>
                    <a
    href="#students"
    onClick={(e) => {
        e.preventDefault();
        onViewStudents();
    }}
>
    Student List
</a>
                </nav>

                <button onClick={onLogout}>
                    Logout
                </button>

            </aside>

            {/* Main Content */}
            <main className="dashboard-main" id="dashboard">

                <header className="dashboard-header">
                    <div>
                        <h1>Welcome, {student.name}!</h1>
                        <p>Welcome to Student Dashboard.</p>
                    </div>
                </header>

                {/* Statistics */}
                <section className="dashboard-stats">

                    <div className="stat-card">
                        <h3>Total Students</h3>
                        <h1>{students.length}</h1>
                    </div>

                    <div className="stat-card">
                        <h3>Your Account</h3>
                        <h1>Active</h1>
                    </div>

                    <div className="stat-card">
                        <h3>Account Type</h3>
                        <h1>Student</h1>
                    </div>

                </section>

                {/* Profile */}
                <section className="profile-card" id="profile">

                    <h2>My Profile</h2>

                    <div className="profile-details">
                        <p>
                            <strong>Name:</strong> {student.name}
                        </p>

                        <p>
                            <strong>Email:</strong> {student.email}
                        </p>

                        <p>
                            <strong>Role:</strong> Student
                        </p>
                    </div>

                </section>

            </main>

        </div>
    );
}

export default Dashboard;