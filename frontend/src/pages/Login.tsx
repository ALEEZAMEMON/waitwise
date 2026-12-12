
import { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("USER");

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        alert("Login UI is ready. Backend authentication will be connected later.");
    }

    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="auth-heading">
                    <p className="hero-label">WELCOME BACK</p>
                    <h1>Login to WaitWise</h1>
                    <p>Access your account and manage your visits.</p>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                    <label>Email Address</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <label>Login As</label>
                    <select value={role} onChange={(e) => setRole(e.target.value)}>
                        <option value="USER">Customer</option>
                        <option value="BUSINESS_OWNER">Business Owner</option>
                        <option value="ADMIN">Administrator</option>
                    </select>

                    <button type="submit" className="form-button">
                        Login
                    </button>
                </form>

                <p className="auth-footer">
                    Don't have an account? <Link to="/register">Create Account</Link>
                </p>
            </div>
        </div>
    );
}

export default Login;
