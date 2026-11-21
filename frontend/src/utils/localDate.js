export function getLocalDateISO(date = new Date()) {
    try {
        if (globalThis.Temporal?.Now?.plainDateISO) {
            return globalThis.Temporal.Now.plainDateISO().toString();
        }
    } catch {
        // Silent fall back* to the native Date API if Temporal is present but unusable.
        
        // *to avoid unwanted browser console noise
    }

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

export function getStoredJSON(key, fallback = "") {
    try {
        const storedValue = localStorage.getItem(key);
        return storedValue === null ? fallback : JSON.parse(storedValue);
    } catch {
        return fallback;
    }
}

export function getStoredValue(key, fallback = "") {
    try {
        return localStorage.getItem(key) ?? fallback;
    } catch {
        return fallback;
    }
}

export function setStoredValue(key, value) {
    try {
        localStorage.setItem(key, value);
        return true;
    } catch {
        return false;
    }
}
