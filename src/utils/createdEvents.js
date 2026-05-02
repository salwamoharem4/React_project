const CREATED_EVENTS_KEY = 'createdEvents';

export function getCreatedEvents() {
    const stored = localStorage.getItem(CREATED_EVENTS_KEY);
    return stored ? JSON.parse(stored) : [];
}

export function saveCreatedEvents(events) {
    localStorage.setItem(CREATED_EVENTS_KEY, JSON.stringify(events));
}

export function addCreatedEvent(event) {
    const events = getCreatedEvents();
    const existingIds = new Set(events.map((current) => current.id));
    let nextId = 5;
    while (existingIds.has(nextId)) {
        nextId += 1;
    }
    const newEvent = { ...event, id: nextId };
    events.push(newEvent);
    saveCreatedEvents(events);
    return newEvent;
}

export function getAllEvents() {
    const initialEvents = [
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
    return [...initialEvents, ...getCreatedEvents()];
}