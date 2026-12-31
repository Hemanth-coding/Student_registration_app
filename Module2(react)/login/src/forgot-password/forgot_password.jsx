import React, { useState } from "react";
import "./forgot_password.css";

function ForgotPassword({ onBackToLogin }) {

    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        const students = JSON.parse(
            localStorage.getItem("students")
        ) || [];

        const normalizedEmail = email.trim().toLowerCase();
        const studentExists = students.some(
            (student) =>
                typeof student?.email === "string" &&
                student.email.trim().toLowerCase() === normalizedEmail
        );

        if (studentExists) {
            setMessage(
                "Email found in this browser demo. Password reset is not configured."
            );
        } else {
            setMessage(
                "Email address not found. Please check your email."
            );
        }
    };

    return (
        <div className="forgot-container">

            <div className="forgot-box">

                <h1>Forgot Your Password?</h1>

                <div className="forgot-underline"></div>

                <p className="forgot-description">
                    Enter your registered email address
                    to reset your password.
                </p>

                <form onSubmit={handleSubmit}>

                    <div className="forgot-input">
                        <span>✉</span>

                        <input
                            type="email"
                            placeholder="Email Address"
                            value={email}
                            onChange={(e) =>
                                setEmail(e.target.value)
                            }
                            required
                        />
                    </div>

                    <button type="submit">
                        Continue
                    </button>

                </form>

                {message && (
                    <p className="forgot-message">
                        {message}
                    </p>
                )}

                <p
                    className="back-login"
                    onClick={onBackToLogin}
                >
                    ← Back to Sign In
                </p>

            </div>

        </div>
    );
}

export default ForgotPassword;