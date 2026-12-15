import { useCallback, useEffect, useState } from "react";

/** Address of PortfolioAPI. Empty = no backend: the blog and the custom sections are hidden */
export const API_URL = (import.meta.env.VITE_API_URL ?? "").replace(/\/+$/, "");
export const HAS_API = API_URL !== "";

export class ApiError extends Error {
    /** status 0 = the server did not answer */
    constructor(public status: number, message: string, public code?: string) {
        super(message);
    }
}

interface IOptions {
    method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
    /** A FormData is sent as it is, anything else as JSON */
    body?: unknown;
}

export const api = async <T = void>(path: string, { method = "GET", body }: IOptions = {}): Promise<T> => {
    const isForm = body instanceof FormData;
    let response: Response;
    try {
        response = await fetch(`${API_URL}/api${path}`, {
            method,
            credentials: "include", // the login cookie
            headers: body && !isForm ? { "Content-Type": "application/json" } : undefined,
            body: isForm ? body : body ? JSON.stringify(body) : undefined,
            signal: AbortSignal.timeout(isForm ? 60_000 : 12_000),
        });
    } catch {
        throw new ApiError(0, "Cannot reach the server", "OFFLINE");
    }
    const data = await response.json().catch(() => null);
    if (!response.ok) throw new ApiError(response.status, data?.message ?? response.statusText, data?.code);
    return data;
};

/** Load something for one page. null = do not load */
export const useApi = <T>(path: string | null) => {
    const [state, setState] = useState<{ path: string | null; data?: T; error?: ApiError }>({ path: null });
    const [version, setVersion] = useState(0);

    useEffect(() => {
        if (path === null) return;
        let active = true;
        api<T>(path).then(
            data => { if (active) setState({ path, data }); },
            error => { if (active) setState({ path, error }); },
        );
        return () => { active = false; };
    }, [path, version]);

    const reload = useCallback(() => setVersion(value => value + 1), []);
    // Another address was asked for: the old answer does not count any more
    const { data, error } = state.path === path ? state : { data: undefined, error: undefined };
    return { data, error, reload };
};
