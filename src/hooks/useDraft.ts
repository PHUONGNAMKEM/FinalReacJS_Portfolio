import { useCallback, useEffect, useRef, useState } from "react";

const read = <T>(key: string): T | null => {
    try {
        return JSON.parse(localStorage.getItem(key) ?? "null");
    } catch {
        return null;
    }
};

/**
 * Form values that survive a closed tab: every change is kept in this browser until the form is saved.
 * `restored` is true when the form opened with such unsaved text.
 */
export const useDraft = <T extends object>(name: string, initial: T) => {
    const key = `draft:${name}`;
    const [saved] = useState(() => read<T>(key));
    const [value, setValue] = useState<T>(saved ? { ...initial, ...saved } : initial);
    const [restored, setRestored] = useState(saved !== null);
    const dirty = useRef(false);

    useEffect(() => {
        if (!dirty.current) return;
        const timer = setTimeout(() => {
            try {
                if (dirty.current) localStorage.setItem(key, JSON.stringify(value));
            } catch {
                // storage is full or blocked: the form still works
            }
        }, 400);
        return () => clearTimeout(timer);
    }, [key, value]);

    const change = useCallback((part: Partial<T>) => {
        dirty.current = true;
        setValue(current => ({ ...current, ...part }));
    }, []);

    /** Call after saving */
    const clear = useCallback(() => {
        dirty.current = false;
        localStorage.removeItem(key);
        setRestored(false);
    }, [key]);

    /** Throw the unsaved text away */
    const discard = () => {
        clear();
        setValue(initial);
    };

    return { value, change, restored, clear, discard };
};
