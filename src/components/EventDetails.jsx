import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getAllEvents } from "../utils/createdEvents";
import {
    getRegisteredEventIds,
    registerEventId,
    unregisterEventId,
} from "../utils/registeredEvents";
import {
    getFavoriteEventIds,
    toggleFavoriteEventId,
} from "../utils/favoriteEvents";
import "../style/Home.css";

function EventDetails() {
    const { id } = useParams();
    const eventId = Number(id);
    const event = getAllEvents().find((item) => item.id === eventId);
    const [registeredIds, setRegisteredIds] = useState([]);
    const [favoriteIds, setFavoriteIds] = useState([]);

    useEffect(() => {
        setRegisteredIds(getRegisteredEventIds());
        setFavoriteIds(getFavoriteEventIds());
    }, []);

    const handleToggleRegistration = () => {
        if (!event) return;
        const isRegistered = registeredIds.includes(event.id);
        if (isRegistered) {
            unregisterEventId(event.id);
        } else {
            registerEventId(event.id);
        }
        setRegisteredIds(getRegisteredEventIds());
    };

    const handleToggleFavorite = () => {
        if (!event) return;
        toggleFavoriteEventId(event.id);
        setFavoriteIds(getFavoriteEventIds());
    };

    if (!event) {
        return (
            <div className="home">
                <h1 className="title">Event Not Found</h1>
                <p className="hero-text">The event you requested does not exist.</p>
                <Link to="/events" className="details-btn">Back to Events</Link>
            </div>
        );
    }

    const isRegistered = registeredIds.includes(event.id);
    const isFavorite = favoriteIds.includes(event.id);

    return (
        <div className="home">
            <h1 className="title">{event.title}</h1>
            <div className="hero">
                <button
                    className={`favorite-btn top-right ${isFavorite ? "favorited" : ""}`}
                    onClick={handleToggleFavorite}
                >
                    {isFavorite ? "♥" : "♡"}
                </button>
                <span className="category-badge">{event.category}</span>
                <p><strong>Date:</strong> {event.date}</p>
                <p><strong>Time:</strong> {event.time}</p>
                <p><strong>Location:</strong> {event.location}</p>
                <p><strong>Seats:</strong> {event.seats}</p>
                <p>{event.description}</p>
                <div className="card-actions">
                    <button
                        className={`register-btn ${isRegistered ? "registered" : ""}`}
                        onClick={handleToggleRegistration}
                    >
                        {isRegistered ? "Unregister" : "Register"}
                    </button>
                    <Link to="/events" className="details-btn">Back to Events</Link>
                </div>
            </div>
        </div>
    );
}

export default EventDetails;
