import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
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

function Events() {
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

    return (
        <div className="home">
            <h1 className="title">All Events</h1>
            <div className="cards">
                {getAllEvents().map((event) => {
                    const isRegistered = registeredIds.includes(event.id);
                    const isFavorite = favoriteIds.includes(event.id);
                    return (
                        <div className="card" key={event.id}>
                            <div className="card-header">
                                <div className="card-title-section">
                                    <h4>{event.title}</h4>
                                    <p><strong>ID:</strong> {event.id}</p>
                                    <p><strong>Category:</strong> {event.category}</p>
                                </div>
                                <button
                                    className={`favorite-btn ${isFavorite ? "favorited" : ""}`}
                                    onClick={() => handleToggleFavorite(event.id)}
                                >
                                    {isFavorite ? "♥" : "♡"}
                                </button>
                            </div>
                            <p><strong>Date:</strong> {event.date}</p>
                            <p><strong>Time:</strong> {event.time}</p>
                            <p><strong>Location:</strong> {event.location}</p>
                            <p><strong>Seats:</strong> {event.seats}</p>
                            <p>{event.description}</p>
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

export default Events;
