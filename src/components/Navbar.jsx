import { NavLink } from "react-router-dom";
import "../style/Navbar.css";

function Navbar() {
    return (
        <nav className="navbar">
            <h2 className="logo">Campus Event Hub</h2>

            <div className="links">
                <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
                    Home
                </NavLink>
                <NavLink to="/events" className={({ isActive }) => (isActive ? "active" : "")}>
                    Events
                </NavLink>
                <NavLink to="/create" className={({ isActive }) => (isActive ? "active" : "")}>
                    Create Event
                </NavLink>
                <NavLink to="/my-events" className={({ isActive }) => (isActive ? "active" : "")}>
                    My Events
                </NavLink>
            </div>
        </nav>
    );
}

export default Navbar;