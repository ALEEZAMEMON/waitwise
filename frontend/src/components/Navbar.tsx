
function Navbar() {
    return (
        <header className="navbar">
            <a href="/" className="logo">
                Wait<span>Wise</span>
            </a>

            <nav className="nav-links">
                <a href="#home">Home</a>
                <a href="#features">Features</a>
                <a href="#how-it-works">How It Works</a>
                <a href="#about">About</a>
            </nav>

            <div className="nav-actions">
                <a href="/login" className="login-link">Log In</a>
                <a href="/register" className="signup-btn">Get Started</a>
            </div>
        </header>
    );
}

export default Navbar;
