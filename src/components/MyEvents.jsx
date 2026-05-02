import { useEffect, useState } from "react";
import { getAllEvents } from "../utils/createdEvents";
import { getRegisteredEventIds } from "../utils/registeredEvents";
import { getFavoriteEventIds } from "../utils/favoriteEvents";
import "../style/Home.css";

function MyEvents() {
    const [registeredEvents, setRegisteredEvents] = useState([]);
    const [favoriteIds, setFavoriteIds] = useState([]);

    useEffect(() => {
        const registeredIds = getRegisteredEventIds();
        const favIds = getFavoriteEventIds();
        setRegisteredEvents(getAllEvents().filter((event) => registeredIds.includes(event.id)));
        setFavoriteIds(favIds);
    }, []);

    return (
        <div className="home">
            <h1 className="title">My Events</h1>
            <p className="hero-text">
                These are your registered events.
            </p>
            <div className="cards">
                {registeredEvents.length > 0 ? (
                    registeredEvents.map((event) => {
                        const isFavorite = favoriteIds.includes(event.id);
                        return (
                            <div className="card" key={event.id}>
                                <div className="card-header">
                                    <div className="card-title-section">
                                        <span className="category-badge">{event.category}</span>
                                        <h4>{event.title}</h4>
                                    </div>
                                    {isFavorite && <span className="favorite-sign">♥</span>}
                                </div>
                                <p><strong>Date:</strong> {event.date}</p>
                                <p><strong>Time:</strong> {event.time}</p>
                                <p><strong>Location:</strong> {event.location}</p>
                                <p><strong>Seats:</strong> {event.seats}</p>
                            </div>
                        );
                    })
                ) : (
                    <div className="card">
                        <p>You have not registered for any events yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default MyEvents;
