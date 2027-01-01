import React, { useState } from 'react'
import './login_signup.css'

import user_icon from '../assets/user_icon.png'
import password_icon from '../assets/password_image.png'
import email_icon from '../assets/envelope-regular-full.svg'


const LoginSignup = ({ onForgotPassword, onLoginSuccess }) => {
    const [action, setAction] = useState("Sign Up");

    const handleSubmit = (event) => {
        event.preventDefault();

        if (!event.currentTarget.checkValidity()) {
            window.alert("Failed to sign up. Please check that all fields are filled in correctly.");
            return;
        }

        const formData = new FormData(event.currentTarget);
        const email = formData.get("email").trim().toLowerCase();
        let students;

        try {
            const savedStudents = localStorage.getItem("students");
            students = savedStudents ? JSON.parse(savedStudents) : [];
            if (!Array.isArray(students)) {
                throw new Error("Saved student profiles are not a list.");
            }
        } catch {
            window.alert("Saved student data is invalid. Clear this app's local storage and try again.");
            return;
        }

        const student = students.find(
            (savedStudent) =>
                typeof savedStudent?.email === "string" &&
                savedStudent.email.trim().toLowerCase() === email
        );

        if (action === "Sign Up") {
            if (student) {
                window.alert("An account with this email already exists. Please log in.");
                return;
            }

            const newStudent = {
                name: formData.get("name").trim(),
                email,
            };

            try {
                localStorage.setItem("students", JSON.stringify([...students, newStudent]));
            } catch {
                window.alert("Could not save the student profile in this browser.");
                return;
            }

            onLoginSuccess(newStudent);
            return;
        }

        if (!student) {
            window.alert("No student account was found for this email. Please sign up first.");
            return;
        }

        window.alert("Demo sign-in: the password is not verified.");
        onLoginSuccess(student);
    };

  return (
    <div>
        <div className="container">
            <div className="header">
                <div className="text">{action}</div>
                <div className="underline"></div>
            </div>
            <form onSubmit={handleSubmit} noValidate>
                <div className="inputs">
                    {action === "Sign Up" && (
                        <div className="input">
                            <img src={user_icon} alt="User Icon"/>
                            <input type="text" name="name" placeholder="Username" required/>
                        </div>
                    )}

                    <div className="input">
                        <img src={email_icon} alt="Email Icon"/>
                        <input type="email" name="email" placeholder="Email" required/>
                    </div>

                    <div className="input">
                        <img src={password_icon} alt="Password Icon"/>
                        <input type="password" name="password" placeholder="Password" required/>
                    </div>
                </div>
                {action === "Login" && (
                    <div className="forgot-password">
                        forgot password?{" "}
                        <button
                            type="button"
                            className="forgot-link"
                            onClick={onForgotPassword}
                        >
                            Click here
                        </button>
                    </div>
                )}
                <div className="submit-container">
                    <button
                        type={action === "Sign Up" ? "submit" : "button"}
                        className={action === "Login" ? "submit gray" : "submit"}
                        onClick={() => action === "Login" && setAction("Sign Up")}
                    >
                        Sign Up
                    </button>
                    <button
                        type={action === "Login" ? "submit" : "button"}
                        className={action === "Sign Up" ? "submit gray" : "submit"}
                        onClick={() => action === "Sign Up" && setAction("Login")}
                    >
                        Login
                    </button>
                </div>
            </form>
        </div>
      
    </div>
  )
}

export default LoginSignup
