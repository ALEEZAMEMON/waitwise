
function AdminDashboard() {
    return (
        <div className="dashboard-page">
            <div className="dashboard-heading">
                <div>
                    <p className="hero-label">ADMINISTRATION</p>
                    <h1>Admin Dashboard</h1>
                    <p>Manage users, business owners, and platform activity.</p>
                </div>
                <span className="status-badge completed">System Overview</span>
            </div>

            <div className="stats-grid">
                <div className="stat-card">
                    <span>👤</span>
                    <p>Total Users</p>
                    <h2>245</h2>
                </div>
                <div className="stat-card">
                    <span>🏢</span>
                    <p>Registered Businesses</p>
                    <h2>38</h2>
                </div>
                <div className="stat-card">
                    <span>📋</span>
                    <p>Pending Applications</p>
                    <h2>06</h2>
                </div>
                <div className="stat-card">
                    <span>🎫</span>
                    <p>Total Queue Entries</p>
                    <h2>1,280</h2>
                </div>
            </div>

            <section className="dashboard-section">
                <div className="section-title">
                    <h2>Business Owner Applications</h2>
                    <span className="status-badge waiting">6 Pending</span>
                </div>

                <div className="table-wrapper">
                    <table className="data-table">
                        <thead>
                        <tr>
                            <th>Applicant</th>
                            <th>Business Name</th>
                            <th>Business Type</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                            <td>Sara Khan</td>
                            <td>Sara Cafe</td>
                            <td>Cafe</td>
                            <td><span className="status-badge waiting">Pending</span></td>
                            <td>
                                <button className="small-action" type="button"
                                        onClick={() => alert("Application review will be connected to the backend later.")}>
                                    Review
                                </button>
                            </td>
                        </tr>
                        <tr>
                            <td>Ali Ahmed</td>
                            <td>Ali Medical Center</td>
                            <td>Healthcare</td>
                            <td><span className="status-badge waiting">Pending</span></td>
                            <td>
                                <button className="small-action" type="button"
                                        onClick={() => alert("Application review will be connected to the backend later.")}>
                                    Review
                                </button>
                            </td>
                        </tr>
                        <tr>
                            <td>Fatima Noor</td>
                            <td>Beauty Lounge</td>
                            <td>Salon</td>
                            <td><span className="status-badge completed">Approved</span></td>
                            <td>Approved</td>
                        </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="dashboard-section">
                <h2>Platform Management</h2>
                <div className="admin-actions">
                    <div className="admin-action-card">
                        <h3>👥 Manage Users</h3>
                        <p>View and manage registered platform users.</p>
                    </div>
                    <div className="admin-action-card">
                        <h3>🏢 Manage Businesses</h3>
                        <p>Monitor registered businesses and their information.</p>
                    </div>
                    <div className="admin-action-card">
                        <h3>📊 Platform Activity</h3>
                        <p>Monitor queue activity and overall platform statistics.</p>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default AdminDashboard;
