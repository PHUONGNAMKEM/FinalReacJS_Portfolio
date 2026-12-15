export type TLanguage = "vi" | "en";

export type Localized = Record<TLanguage, string>;
export type LocalizedList = Record<TLanguage, string[]>;

export interface IProjectLink {
    label: string;
    url: string;
}

export interface IProjectImage {
    src: string;
    alt: Localized;
}

export interface IProject {
    slug: string;
    type: Localized;
    title: Localized;
    /** Short text on the card */
    summary: Localized;
    /** Small image for the card; `cover` is the large one on the detail page */
    thumb: string;
    cover: string;
    role: Localized;
    period?: Localized;
    techStack: string[];
    /** Text from the editor (projects of the admin page). It replaces overview, features, lessons and gallery */
    body?: Localized;
    /** One item = one paragraph */
    overview: LocalizedList;
    features: LocalizedList;
    /** Leave it out to hide the section */
    lessons?: LocalizedList;
    gallery: IProjectImage[];
    github: IProjectLink[];
    /** Empty = no demo */
    demoLink: string;
    /** true = the demo is down: the button stays visible but cannot be clicked */
    demoDisabled?: boolean;
    /** Public account for visitors. Never put a real account here */
    demoAccount?: { username: string; password: string; note: Localized };
}

export interface IExperience {
    id: number;
    title: Localized;
    company: Localized;
    companyUrl?: string;
    duration: Localized;
    /** What I did there */
    details?: LocalizedList;
    /** Slug of the related project */
    projectSlug?: string;
}
