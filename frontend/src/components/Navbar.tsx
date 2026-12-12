
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <header className="navbar">
            <Link to="/" className="logo">
                Wait<span>Wise</span>
            </Link>

            <nav className="nav-links">
                <Link to="/">Home</Link>
                <a href="/#features">Features</a>
                <a href="/#how-it-works">How It Works</a>
                <a href="/#about">About</a>
            </nav>

            <div className="nav-actions">
                <Link to="/login" className="login-link">
                    Log In
                </Link>

                <Link to="/register" className="signup-btn">
                    Get Started
                </Link>
            </div>
        </header>
    );
}

export default Navbar;
