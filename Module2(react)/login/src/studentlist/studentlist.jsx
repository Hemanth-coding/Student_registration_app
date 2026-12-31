import React, { useState } from "react";
import "./studentlist.css";

function StudentList({ onBack }) {

    const [students, setStudents] = useState(() => {
        return JSON.parse(localStorage.getItem("students")) || [];
    });

    const [search, setSearch] = useState("");

    const filteredStudents = students.filter((student) =>
        student.name.toLowerCase().includes(search.toLowerCase()) ||
        student.email.toLowerCase().includes(search.toLowerCase())
    );

    const handleDelete = (email) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this student?"
        );

        if (confirmDelete) {
            const updatedStudents = students.filter(
                (student) => student.email !== email
            );

            localStorage.setItem(
                "students",
                JSON.stringify(updatedStudents)
            );

            setStudents(updatedStudents);
        }
    };

    return (
        <div className="student-list-container">

            <header className="student-list-header">

                <div>
                    <h1>Registered Students</h1>
                    <p>Manage and view all registered students.</p>
                </div>

                <button onClick={onBack}>
                    Back to Dashboard
                </button>

            </header>

            <div className="student-list-card">

                <div className="student-list-top">

                    <h2>Student Records</h2>

                    <span>
                        Total Students: {students.length}
                    </span>

                </div>

                <div className="student-search">

                    <input
                        type="text"
                        placeholder="Search by name or email..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                </div>

                <div className="student-table-wrapper">

                    <table>

                        <thead>
                            <tr>
                                <th>Student ID</th>
                                <th>Student Name</th>
                                <th>Email Address</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredStudents.length > 0 ? (

                                filteredStudents.map((student, index) => (

                                    <tr key={student.email}>

                                        <td>
                                            STU{String(index + 1).padStart(3, "0")}
                                        </td>

                                        <td>{student.name}</td>

                                        <td>{student.email}</td>

                                        <td>
                                            <span className="active-status">
                                                Active
                                            </span>
                                        </td>

                                        <td>
                                            <button
                                                className="delete-button"
                                                onClick={() =>
                                                    handleDelete(student.email)
                                                }
                                            >
                                                Delete
                                            </button>
                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>
                                    <td colSpan="5">
                                        No student records found.
                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
}

export default StudentList;