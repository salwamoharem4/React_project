const STORAGE_KEY = "registeredEvents";

export function getRegisteredEventIds() {
    if (typeof window === "undefined") return [];
    const stored = window.localStorage.getItem(STORAGE_KEY);
    try {
        return stored ? JSON.parse(stored) : [];
    } catch (error) {
        console.error("Failed to parse registered events", error);
        return [];
    }
}

export function saveRegisteredEventIds(ids) {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
}

export function registerEventId(eventId) {
    const current = getRegisteredEventIds();
    if (!current.includes(eventId)) {
        saveRegisteredEventIds([...current, eventId]);
    }
}

export function unregisterEventId(eventId) {
    const current = getRegisteredEventIds();
    saveRegisteredEventIds(current.filter((id) => id !== eventId));
}
