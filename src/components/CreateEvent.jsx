import React, { useState } from 'react';
import { addCreatedEvent } from '../utils/createdEvents';
import "../style/Home.css";

function CreateEvent() {
    const [eventname, setEventName] = useState("");
    const [eventcategory, setEventCategory] = useState("");
    const [eventdate, setEventDate] = useState("");
    const [eventtime, setEventTime] = useState("");
    const [eventlocation, setEventLocation] = useState("");
    const [eventdescription, setEventDescription] = useState("");
    const [seats, setSeats] = useState(1);
    const [error, setError] = useState("");

    const today = new Date().toISOString().split("T")[0];

    function handleSeatsChange(e) {
        const value = Number(e.target.value);
        if (value <= 0) {
            setError("Number of seats must be greater than 0.");
            setSeats(value);
        } else {
            setError("");
            setSeats(value);
        }
    }

    function handleDateChange(e) {
        const dateValue = e.target.value;
        setEventDate(dateValue);
        if (dateValue && dateValue < today) {
            setError("Event date cannot be in the past.");
        } else {
            setError("");
        }
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (!eventname || !eventcategory || !eventdate || !eventtime || !eventlocation || !eventdescription) {
            setError("Please fill in all fields.");
            return;
        }

        if (seats <= 0) {
            setError("Number of seats must be greater than 0.");
            return;
        }

        if (eventdate < today) {
            setError("Event date cannot be in the past.");
            return;
        }

        const eventDetails = {
            title: eventname,
            category: eventcategory,
            date: eventdate,
            time: eventtime,
            location: eventlocation,
            description: eventdescription,
            seats,
        };

        addCreatedEvent(eventDetails);
        alert("Event created successfully!");
        setEventName("");
        setEventCategory("");
        setEventDate("");
        setEventTime("");
        setEventLocation("");
        setEventDescription("");
        setSeats(1);
        setError("");
    }

    return (
        <div className="home">
            <h1 className="title">Create Event</h1>
            <div className="hero">
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Event Name</label>
                        <input
                            type="text"
                            placeholder="Enter event name"
                            value={eventname}
                            onChange={(e) => setEventName(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Event Category</label>
                        <input
                            type="text"
                            placeholder="Enter event category"
                            value={eventcategory}
                            onChange={(e) => setEventCategory(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Event Date</label>
                        <input
                            type="date"
                            value={eventdate}
                            min={today}
                            onChange={handleDateChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Event Time</label>
                        <input
                            type="time"
                            value={eventtime}
                            onChange={(e) => setEventTime(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Event Location</label>
                        <input
                            type="text"
                            placeholder="Enter event location"
                            value={eventlocation}
                            onChange={(e) => setEventLocation(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Event Description</label>
                        <textarea
                            rows={3}
                            placeholder="Enter event description"
                            value={eventdescription}
                            onChange={(e) => setEventDescription(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Number of Seats</label>
                        <input
                            type="number"
                            min="1"
                            value={seats}
                            onChange={handleSeatsChange}
                            required
                        />
                        {error && <p className="error-text">{error}</p>}
                    </div>
                    <button type="submit" className="btn">Create Event</button>
                </form>
            </div>
        </div>
    );
}

export default CreateEvent;