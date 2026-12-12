
function Home() {
    return (
        <main>
            <section id="home" className="hero">
                <p className="hero-label">SMART QUEUE MANAGEMENT</p>

                <h1>
                    Your Time Matters.
                    <br />
                    <span>Skip the Wait.</span>
                </h1>

                <p className="hero-description">
                    Book appointments, join digital queues, and track your waiting
                    time in real time. Enjoy a smarter and easier way to visit
                    your favourite businesses.
                </p>

                <div className="hero-actions">
                    <a href="/register" className="primary-btn">
                        Get Started
                    </a>
                    <a href="#how-it-works" className="secondary-btn">
                        Learn More
                    </a>
                </div>
            </section>

            <section id="features" className="features-section">
                <div className="section-heading">
                    <p className="hero-label">WHAT WE OFFER</p>
                    <h2>Everything You Need, In One Place</h2>
                    <p>
                        Manage your visits smarter with simple and convenient
                        queue management features.
                    </p>
                </div>

                <div className="features-grid">
                    <div className="feature-card">
                        <div className="feature-icon">📅</div>
                        <h3>Easy Appointments</h3>
                        <p>
                            Discover businesses and book appointments at a time
                            that works best for you.
                        </p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">🎫</div>
                        <h3>Digital Queues</h3>
                        <p>
                            Join a digital queue and get your queue number
                            without standing in a physical line.
                        </p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">⏱️</div>
                        <h3>Live Queue Tracking</h3>
                        <p>
                            Check your queue position and estimated waiting
                            time so you know when your turn is approaching.
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default Home;
