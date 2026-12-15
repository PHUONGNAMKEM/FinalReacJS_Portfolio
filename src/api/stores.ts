import { useEffect, useSyncExternalStore } from "react";
import { IProject } from "@/content/types";
import { PROJECTS } from "@/content/projects";
import { api, HAS_API } from "./client";
import { IProjectRow, ISection } from "./types";

/** Data that many pages share: loaded once, the first time somebody needs it */
const createStore = <T>(path: string, initial: T) => {
    let state = { data: initial, loaded: !HAS_API };
    let request: Promise<void> | null = null;
    const listeners = new Set<() => void>();
    const subscribe = (listener: () => void) => {
        listeners.add(listener);
        return () => { listeners.delete(listener); };
    };

    const refresh = () => {
        request = api<T>(path)
            .then(data => data, () => state.data) // API down: keep what we have
            .then(data => {
                state = { data, loaded: true };
                listeners.forEach(listener => listener());
            });
        return request;
    };

    /** wanted = false: do not load it just for this component */
    const useStore = (wanted = true) => {
        const current = useSyncExternalStore(subscribe, () => state);
        useEffect(() => { if (HAS_API && wanted && !request) refresh(); }, [wanted]);
        return current;
    };
    return { useStore, refresh };
};

const sections = createStore<ISection[]>("/sections", []);
export const useSections = () => sections.useStore().data;
export const refreshSections = sections.refresh;

/* ---------- The owner of the website ---------- */

const session = createStore("/me", { isAdmin: false });
export const useSession = () => session.useStore();
export const refreshSession = session.refresh;

// Only remembers that somebody logged in on this browser, so other visitors do not ask the server for nothing.
// It gives no rights: the server checks the cookie every time.
const OWNER_FLAG = "owner";
const isOwnerBrowser = () => localStorage.getItem(OWNER_FLAG) !== null;

/** Show "write" and "edit" buttons? */
export const useIsOwner = () => session.useStore(isOwnerBrowser()).data.isAdmin;

export const login = async (password: string) => {
    await api("/login", { method: "POST", body: { password } });
    localStorage.setItem(OWNER_FLAG, "1");
    await refreshSession();
};

export const logout = async () => {
    await api("/logout", { method: "POST" });
    localStorage.removeItem(OWNER_FLAG);
    await refreshSession();
};

/* ---------- Projects ---------- */

const EMPTY = { vi: [], en: [] };

/** Where a project of the code stands in the list: 10, 20, 30… so others can be put in between */
export const staticOrder = (slug: string) => (PROJECTS.findIndex(project => project.slug === slug) + 1) * 10;

export const rowToProject = ({ slug, data }: Pick<IProjectRow, "slug" | "data">): IProject => ({
    ...data,
    demoAccount: data.demoAccount ?? undefined,
    slug,
    overview: EMPTY,
    features: EMPTY,
    gallery: [],
});

/** The projects of the code, changed or hidden by the rows of the database */
const mergeProjects = (rows: IProjectRow[]) => {
    const changed = new Set(rows.map(row => row.slug));
    return [
        ...rows.filter(row => row.published).map(row => ({ order: row.sortOrder, project: rowToProject(row) })),
        ...PROJECTS.filter(project => !changed.has(project.slug)).map(project => ({ order: staticOrder(project.slug), project })),
    ].sort((a, b) => a.order - b.order).map(({ project }) => project);
};

const projectRows = createStore<IProjectRow[]>("/projects", []);
export const refreshProjects = projectRows.refresh;

// One merged list for each answer of the API, so every component gets the same array
const merged = new WeakMap<IProjectRow[], IProject[]>();

export const useProjects = () => {
    const { data, loaded } = projectRows.useStore();
    if (!merged.has(data)) merged.set(data, mergeProjects(data));
    return { projects: merged.get(data)!, loaded };
};
