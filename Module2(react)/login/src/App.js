import React, { useState } from "react";
import LoginSignup from "./components/login_signup/login_signup";
import ForgotPassword from "./forgot-password/forgot_password";
import Dashboard from "./dashboard/dashboard";
import StudentList from "./studentlist/studentlist";

function App() {

    const [showForgotPassword, setShowForgotPassword] = useState(false);
    const [currentStudent, setCurrentStudent] = useState(null);
    const [activePage, setActivePage] = useState("dashboard");

    const handleLoginSuccess = (student) => {
        setCurrentStudent(student);
        setShowForgotPassword(false);
        setActivePage("dashboard");
    };

    const handleLogout = () => {
        setCurrentStudent(null);
        setActivePage("dashboard");
    };

    if (currentStudent) {

        if (activePage === "students") {
            return (
                <StudentList
                    onBack={() => setActivePage("dashboard")}
                />
            );
        }

        return (
            <Dashboard
                student={currentStudent}
                onLogout={handleLogout}
                onViewStudents={() => setActivePage("students")}
            />
        );
    }

    return showForgotPassword ? (
        <ForgotPassword
            onBackToLogin={() => setShowForgotPassword(false)}
        />
    ) : (
        <LoginSignup
            onForgotPassword={() => setShowForgotPassword(true)}
            onLoginSuccess={handleLoginSuccess}
        />
    );
}

export default App;