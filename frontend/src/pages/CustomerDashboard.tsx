
import { Link } from "react-router-dom";

function CustomerDashboard() {
    return (
        <div className="dashboard-page">
            <div className="dashboard-heading">
                <div>
                    <p className="hero-label">CUSTOMER PORTAL</p>
                    <h1>Welcome Back!</h1>
                    <p>Here is an overview of your appointments and queue activity.</p>
                </div>
                <Link to="/businesses" className="primary-btn">
                    Explore Businesses
                </Link>
            </div>

            <div className="stats-grid">
                <div className="stat-card">
                    <span>📅</span>
                    <p>Total Appointments</p>
                    <h2>04</h2>
                </div>
                <div className="stat-card">
                    <span>🎫</span>
                    <p>Active Queues</p>
                    <h2>01</h2>
                </div>
                <div className="stat-card">
                    <span>⏱️</span>
                    <p>Estimated Waiting</p>
                    <h2>20 min</h2>
                </div>
            </div>

            <section className="dashboard-section">
                <div className="section-title">
                    <h2>Current Queue Status</h2>
                    <span className="status-badge waiting">Waiting</span>
                </div>

                <div className="queue-card">
                    <div>
                        <p className="muted-text">Business</p>
                        <h3>City Care Clinic</h3>
                    </div>
                    <div>
                        <p className="muted-text">Your Queue Number</p>
                        <h2 className="queue-number">A-012</h2>
                    </div>
                    <div>
                        <p className="muted-text">People Ahead</p>
                        <h2>04</h2>
                    </div>
                    <div>
                        <p className="muted-text">Estimated Wait</p>
                        <h2>20 min</h2>
                    </div>
                </div>
            </section>

            <section className="dashboard-section">
                <h2>Recent Appointments</h2>

                <div className="table-wrapper">
                    <table className="data-table">
                        <thead>
                        <tr>
                            <th>Business</th>
                            <th>Date</th>
                            <th>Time</th>
                            <th>Status</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                            <td>City Care Clinic</td>
                            <td>12 Dec 2026</td>
                            <td>10:30 AM</td>
                            <td><span className="status-badge waiting">Pending</span></td>
                        </tr>
                        <tr>
                            <td>Style Studio</td>
                            <td>14 Dec 2026</td>
                            <td>02:00 PM</td>
                            <td><span className="status-badge completed">Confirmed</span></td>
                        </tr>
                        <tr>
                            <td>Smart Service Center</td>
                            <td>16 Dec 2026</td>
                            <td>11:00 AM</td>
                            <td><span className="status-badge cancelled">Cancelled</span></td>
                        </tr>
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
}

export default CustomerDashboard;
