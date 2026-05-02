const FAVORITE_EVENTS_KEY = 'favoriteEvents';

export function getFavoriteEventIds() {
    const stored = localStorage.getItem(FAVORITE_EVENTS_KEY);
    return stored ? JSON.parse(stored) : [];
}

export function saveFavoriteEventIds(ids) {
    localStorage.setItem(FAVORITE_EVENTS_KEY, JSON.stringify(ids));
}

export function toggleFavoriteEventId(id) {
    const ids = getFavoriteEventIds();
    const index = ids.indexOf(id);
    if (index > -1) {
        ids.splice(index, 1);
    } else {
        ids.push(id);
    }
    saveFavoriteEventIds(ids);
}