
function OwnerDashboard() {
    return (
        <div className="dashboard-page">
            <div className="dashboard-heading">
                <div>
                    <p className="hero-label">BUSINESS OWNER PORTAL</p>
                    <h1>Business Overview</h1>
                    <p>Monitor your business appointments and manage your queue.</p>
                </div>
                <span className="status-badge completed">Business Active</span>
            </div>

            <section className="business-overview">
                <div>
                    <p className="muted-text">Your Business</p>
                    <h2>City Care Clinic</h2>
                    <p>Healthcare · Hyderabad, Sindh</p>
                </div>
                <div className="business-initial">CC</div>
            </section>

            <div className="stats-grid">
                <div className="stat-card">
                    <span>📅</span>
                    <p>Total Appointments</p>
                    <h2>32</h2>
                </div>
                <div className="stat-card">
                    <span>👥</span>
                    <p>Waiting Customers</p>
                    <h2>08</h2>
                </div>
                <div className="stat-card">
                    <span>🟢</span>
                    <p>Currently Serving</p>
                    <h2>01</h2>
                </div>
                <div className="stat-card">
                    <span>✅</span>
                    <p>Completed Today</p>
                    <h2>15</h2>
                </div>
            </div>

            <section className="dashboard-section">
                <h2>Queue Management</h2>

                <div className="queue-management-card">
                    <div>
                        <p className="muted-text">Currently Serving</p>
                        <h2>Queue #008</h2>
                        <p>Customer appointment in progress</p>
                    </div>

                    <div className="queue-actions">
                        <button className="form-button" type="button"
                                onClick={() => alert("Queue actions will be connected to the backend later.")}>
                            Call Next Customer
                        </button>
                        <button className="outline-button" type="button"
                                onClick={() => alert("Queue completion will be connected to the backend later.")}>
                            Complete Current
                        </button>
                    </div>
                </div>
            </section>

            <section className="dashboard-section">
                <h2>Recent Appointments</h2>

                <div className="table-wrapper">
                    <table className="data-table">
                        <thead>
                        <tr>
                            <th>Customer</th>
                            <th>Appointment Time</th>
                            <th>Queue Number</th>
                            <th>Status</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                            <td>Ali Ahmed</td>
                            <td>10:30 AM</td>
                            <td>009</td>
                            <td><span className="status-badge waiting">Waiting</span></td>
                        </tr>
                        <tr>
                            <td>Sara Khan</td>
                            <td>11:00 AM</td>
                            <td>010</td>
                            <td><span className="status-badge serving">Serving</span></td>
                        </tr>
                        <tr>
                            <td>Ahmed Raza</td>
                            <td>11:30 AM</td>
                            <td>011</td>
                            <td><span className="status-badge completed">Completed</span></td>
                        </tr>
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
}

export default OwnerDashboard;
