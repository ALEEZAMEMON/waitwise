
import { Link } from "react-router-dom";

const businesses = [
    {
        id: 1,
        name: "City Care Clinic",
        category: "Healthcare",
        address: "Hyderabad, Sindh",
        description: "Book medical appointments and manage your clinic visits.",
        hours: "9:00 AM - 8:00 PM",
    },
    {
        id: 2,
        name: "Style Studio",
        category: "Salon",
        address: "Hyderabad, Sindh",
        description: "Schedule your salon appointments without waiting in line.",
        hours: "10:00 AM - 9:00 PM",
    },
    {
        id: 3,
        name: "Smart Service Center",
        category: "Customer Services",
        address: "Hyderabad, Sindh",
        description: "Manage your service visits through digital queues.",
        hours: "9:00 AM - 6:00 PM",
    },
];

function Businesses() {
    return (
        <div className="content-page">
            <section className="page-heading">
                <p className="hero-label">DISCOVER PLACES</p>
                <h1>Explore Businesses</h1>
                <p>Find a business, book an appointment, and skip the waiting line.</p>
            </section>

            <div className="business-search">
                <input type="search" placeholder="Search businesses..." />
                <select defaultValue="all">
                    <option value="all">All Categories</option>
                    <option value="healthcare">Healthcare</option>
                    <option value="salon">Salon</option>
                    <option value="services">Customer Services</option>
                </select>
            </div>

            <div className="business-grid">
                {businesses.map((business) => (
                    <div className="business-card" key={business.id}>
                        <div className="business-card-top">
                            <span className="business-icon">🏢</span>
                            <span className="category-tag">{business.category}</span>
                        </div>

                        <h2>{business.name}</h2>
                        <p className="business-address">📍 {business.address}</p>
                        <p>{business.description}</p>
                        <p className="business-hours">🕒 {business.hours}</p>

                        <Link to="/login" className="business-button">
                            Book Appointment
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Businesses;
