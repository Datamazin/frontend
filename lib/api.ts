const API_BASE_URL = "http://localhost:8000";

export async function fetchTopVelocity() {
    try {
        const res = await fetch(`${API_BASE_URL}/stats/pitching/top-velocity`);
        if (!res.ok) {
            throw new Error("Failed to fetch top velocity stats");
        }
        return res.json();
    } catch (error) {
        console.error("API Error:", error);
        return [];
    }
}

export async function fetchPlayers() {
    try {
        const res = await fetch(`${API_BASE_URL}/players`);
        if (!res.ok) {
            throw new Error("Failed to fetch players");
        }
        return res.json();
    } catch (error) {
        console.error("API Error:", error);
        return [];
    }
}

export async function fetchTopHomers() {
    try {
        const res = await fetch(`${API_BASE_URL}/stats/batting/homers`);
        if (!res.ok) {
            throw new Error("Failed to fetch top homers");
        }
        return res.json();
    } catch (error) {
        console.error("API Error:", error);
        return [];
    }
}
