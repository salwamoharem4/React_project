import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    getRegisteredEventIds,
    registerEventId,
    unregisterEventId,
} from "../utils/registeredEvents";
import {
    getFavoriteEventIds,
    toggleFavoriteEventId,
} from "../utils/favoriteEvents";
import { getCreatedEvents, getAllEvents } from "../utils/createdEvents";
import "../style/Home.css";

export const initialEvents = [
    {
        id: 1,
        title: "React Final Contest",
        category: "Tech",
        date: "2026-05-10",
        time: "4:00 PM",
        location: "IEEE Room",
        seats: 30,
        description:
            "A final React challenge where teams build a complete website using routing, components, forms, and state.",
    },
    {
        id: 2,
        title: "Football Friendly Match",
        category: "Sports",
        date: "2026-05-12",
        time: "6:00 PM",
        location: "Main Court",
        seats: 20,
        description:
            "A friendly football match for students who want to relax after the bootcamp.",
    },
    {
        id: 3,
        title: "CV Building Session",
        category: "Career",
        date: "2026-05-15",
        time: "2:00 PM",
        location: "Hall B",
        seats: 40,
        description:
            "A practical session on how to build a strong CV and prepare for internships.",
    },
    {
        id: 4,
        title: "Design Thinking Workshop",
        category: "Art",
        date: "2026-05-18",
        time: "1:00 PM",
        location: "Creative Lab",
        seats: 25,
        description:
            "A creative workshop where students learn how to turn ideas into useful products.",
    },
];

function Home() {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("");
    const [registeredIds, setRegisteredIds] = useState(() => getRegisteredEventIds());
    const [favoriteIds, setFavoriteIds] = useState(() => getFavoriteEventIds());

    useEffect(() => {
        setRegisteredIds(getRegisteredEventIds());
        setFavoriteIds(getFavoriteEventIds());
    }, []);

    const handleToggleRegistration = (eventId) => {
        const isRegistered = registeredIds.includes(eventId);
        if (isRegistered) {
            unregisterEventId(eventId);
        } else {
            registerEventId(eventId);
        }
        setRegisteredIds(getRegisteredEventIds());
    };

    const handleToggleFavorite = (eventId) => {
        toggleFavoriteEventId(eventId);
        setFavoriteIds(getFavoriteEventIds());
    };

    const filteredEvents = getAllEvents().filter(event => {
        const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            event.category.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = !selectedCategory || event.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="home">

            {/* Title */}
            <h1 className="title">Campus Event Hub </h1>

            {/* Hero Section */}
            <div className="hero">
                <h2>Discover Amazing Campus Events</h2>
                <p>
                    Search and filter events ,then register for what you like.
                </p>
                <div className="search-container">
                    <input
                        type="text"
                        placeholder="Search by event name..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="search-input"
                    />

                    <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="category-select"
                    >
                        <option value="">All Categories</option>
                        <option value="Tech">Tech</option>
                        <option value="Sports">Sports</option>
                        <option value="Career">Career</option>
                        <option value="Art">Art</option>
                    </select>
                </div>

                <Link to="/events" className="btn">
                    Explore Events
                </Link>
            </div>

            <div className="cards">
                {filteredEvents.map((event) => {
                    const isRegistered = registeredIds.includes(event.id);
                    const isFavorite = favoriteIds.includes(event.id);
                    return (
                        <div className="card" key={event.id}>
                            <div className="card-header">
                                <div className="card-title-section">
                                    <span className="category-badge">{event.category}</span>
                                    <h4>{event.title}</h4>
                                </div>
                                <button
                                    className={`favorite-btn ${isFavorite ? "favorited" : ""}`}
                                    onClick={() => handleToggleFavorite(event.id)}
                                >
                                    {isFavorite ? "♥" : "♡"}
                                </button>
                            </div>
                            <p><strong>Date:</strong> {event.date}</p>
                            <p><strong>Location:</strong> {event.location}</p>
                            <div className="card-actions">
                                <button
                                    className={`register-btn ${isRegistered ? "registered" : ""}`}
                                    onClick={() => handleToggleRegistration(event.id)}
                                >
                                    {isRegistered ? "Unregister" : "Register"}
                                </button>
                                <Link to={`/events/${event.id}`} className="details-btn">
                                    Details
                                </Link>
                            </div>
                        </div>
                    );
                })}
            </div>

        </div>
    );
}

export default Home;