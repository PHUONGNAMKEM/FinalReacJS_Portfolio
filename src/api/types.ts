import { IProject, Localized, TLanguage } from "@/content/types";

export const TOPICS = ["TECH", "HOBBY", "NEWS", "OTHER"] as const;
export type TTopic = typeof TOPICS[number];

export interface IPostSummary {
    id: number;
    slug: string;
    published: boolean;
    topic: TTopic;
    lang: TLanguage;
    title: string;
    excerpt: string;
    coverUrl: string | null;
    publishedAt: string | null;
    createdAt: string;
}

export interface IPost extends IPostSummary {
    contentHtml: string;
}

export interface IPostPage {
    items: IPostSummary[];
    total: number;
    pageSize: number;
}

/** What the admin form of a project saves */
export interface IProjectData extends Pick<IProject, "type" | "title" | "summary" | "thumb" | "cover" | "role" | "techStack" | "github" | "demoLink"> {
    period: Localized;
    body: Localized;
    demoDisabled: boolean;
    demoAccount: { username: string; password: string; note: Localized } | null;
}

export interface IProjectRow {
    slug: string;
    published: boolean;
    sortOrder: number;
    data: IProjectData;
}

export interface ISectionItem {
    id?: number;
    title: string;
    description: Localized;
    url: string | null;
    imageUrl: string | null;
}

export interface ISection {
    id: number;
    slug: string;
    published: boolean;
    sortOrder: number;
    title: Localized;
    description: Localized;
    /** Only when one section is asked for */
    items?: ISectionItem[];
}
