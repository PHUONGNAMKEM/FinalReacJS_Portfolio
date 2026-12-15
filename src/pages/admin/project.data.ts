import { staticOrder } from "@/api/stores";
import { IProjectData, IProjectRow } from "@/api/types";
import { PROJECTS } from "@/content/projects";
import { IProject, Localized, TLanguage } from "@/content/types";
import { toSearchText } from "helpers/search.text";

const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const HEADINGS = {
    overview: { vi: "Tổng quan", en: "Overview" },
    features: { vi: "Đã làm được gì", en: "What it can do" },
    lessons: { vi: "Bài học", en: "What I learned" },
    gallery: { vi: "Ảnh chụp", en: "Screenshots" },
} satisfies Record<string, Localized>;

/** The detail page of a project that is written in the code -> text for the editor */
const bodyOf = ({ overview, features, lessons, gallery }: IProject, lang: TLanguage) => {
    const list = (items: string[]) => `<ul>${items.map(item => `<li><p>${escape(item)}</p></li>`).join("")}</ul>`;
    return [
        `<h2>${HEADINGS.overview[lang]}</h2>`, ...overview[lang].map(text => `<p>${escape(text)}</p>`),
        `<h2>${HEADINGS.features[lang]}</h2>`, list(features[lang]),
        lessons ? `<h2>${HEADINGS.lessons[lang]}</h2>${list(lessons[lang])}` : "",
        gallery.length > 0 ? `<h2>${HEADINGS.gallery[lang]}</h2>` : "",
        ...gallery.map(image => `<img src="${image.src}" alt="${escape(image.alt[lang])}">`),
    ].join("");
};

const EMPTY: Localized = { vi: "", en: "" };

const NEW_DATA: IProjectData = {
    type: { vi: "Dự án hoàn chỉnh", en: "Finished Website Project" },
    title: EMPTY, summary: EMPTY, role: EMPTY, period: EMPTY, thumb: "", cover: "", techStack: [],
    body: {
        vi: "<h2>Tổng quan</h2><p></p><h2>Đã làm được gì</h2><ul><li><p></p></li></ul><h2>Bài học</h2><ul><li><p></p></li></ul><h2>Ảnh chụp</h2><p></p>",
        en: "<h2>Overview</h2><p></p><h2>What it can do</h2><ul><li><p></p></li></ul><h2>What I learned</h2><ul><li><p></p></li></ul><h2>Screenshots</h2><p></p>",
    },
    github: [], demoLink: "", demoDisabled: false, demoAccount: null,
};

/** A project of the code, ready for the form */
const fromStatic = (project: IProject): IProjectRow => ({
    slug: project.slug,
    published: true,
    sortOrder: staticOrder(project.slug),
    data: {
        type: project.type, title: project.title, summary: project.summary, thumb: project.thumb, cover: project.cover,
        role: project.role, period: project.period ?? EMPTY, techStack: project.techStack,
        body: { vi: bodyOf(project, "vi"), en: bodyOf(project, "en") },
        github: project.github, demoLink: project.demoLink, demoDisabled: project.demoDisabled ?? false,
        demoAccount: project.demoAccount ?? null,
    },
});

export interface IAdminProject extends IProjectRow {
    /** Is in the code: it can be put back to the original, not deleted */
    isStatic: boolean;
    /** Has a row in the database */
    isSaved: boolean;
}

export const allProjects = (rows: IProjectRow[]): IAdminProject[] => {
    const saved = new Map(rows.map(row => [row.slug, row]));
    const inCode = new Set(PROJECTS.map(project => project.slug));
    return [
        ...rows.filter(row => !inCode.has(row.slug)).map(row => ({ ...row, isStatic: false, isSaved: true })),
        ...PROJECTS.map(project => ({ ...(saved.get(project.slug) ?? fromStatic(project)), isStatic: true, isSaved: saved.has(project.slug) })),
    ].sort((a, b) => a.sortOrder - b.sortOrder);
};

/** A new project stands first */
export const newProject = (projects: IAdminProject[]): IProjectRow => ({
    slug: "", published: true, sortOrder: Math.min(10, ...projects.map(project => project.sortOrder)) - 10, data: NEW_DATA,
});

/** "Web bán sách" -> "web-ban-sach" */
export const toSlug = (text: string) => toSearchText(text).replace(/[^a-z0-9]+/g, "-").slice(0, 100).replace(/^-+|-+$/g, "");
