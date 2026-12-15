import { FormEvent, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api, useApi } from "@/api/client";
import { refreshProjects } from "@/api/stores";
import { IProjectData, IProjectRow } from "@/api/types";
import { useDraft } from "@/hooks/useDraft";
import DraftNote from "./draft.note";
import RichEditor from "components/editor/editor";
import ImageField from "./image.field";
import { DisplayFields, LocalizedField } from "./fields";
import { allProjects, newProject, toSlug } from "./project.data";
import { adminErrorText } from "helpers/admin.error";
import { useAction } from "./use.action";

interface IFormProps {
    initial: IProjectRow;
    /** Addresses that are taken. null when an existing project is changed */
    usedSlugs: string[] | null;
}

const ProjectForm = ({ initial, usedSlugs }: IFormProps) => {
    const { t } = useTranslation("admin");
    const isNew = usedSlugs !== null;
    const navigate = useNavigate();
    const { busy, error, run } = useAction();
    const { value, change, restored, clear, discard } = useDraft<IProjectRow & { techText: string }>(`project:${initial.slug || "new"}`, {
        ...initial,
        techText: initial.data.techStack.join(", "),
    });
    const [problem, setProblem] = useState("");
    const [editorKey, setEditorKey] = useState(0);
    const { data } = value;
    const changeData = (part: Partial<IProjectData>) => change({ data: { ...data, ...part } });
    const changeRepo = (index: number, part: { label?: string; url?: string }) =>
        changeData({ github: data.github.map((repo, at) => at === index ? { ...repo, ...part } : repo) });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        const slug = isNew ? value.slug || toSlug(data.title.en) : initial.slug;
        const missing = !slug ? t("project.noAddress")
            : usedSlugs?.includes(slug) ? t("project.addressTaken", { slug })
                : !data.thumb || !data.cover ? t("project.noPictures") : "";
        setProblem(missing);
        if (missing) return;
        const techStack = value.techText.split(",").map(item => item.trim()).filter(Boolean);
        void run(async () => {
            await api(`/admin/projects/${slug}`, {
                method: "PUT",
                body: { published: value.published, sortOrder: value.sortOrder, data: { ...data, techStack } },
            });
            clear();
            await refreshProjects();
            navigate("/admin/projects");
        });
    };

    return (
        <form className="admin-form" onSubmit={submit}>
            {restored && <DraftNote onDiscard={() => { discard(); setEditorKey(key => key + 1); }} />}
            <LocalizedField label={t("project.name")} value={data.title} maxLength={150} onChange={title => changeData({ title })} />
            {isNew &&
                <label>
                    <span className="form-label">{t("project.address")}</span>
                    <input className="form-control" value={value.slug} placeholder={toSlug(data.title.en) || t("project.addressExample")} onChange={event => change({ slug: event.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "") })} onBlur={() => change({ slug: toSlug(value.slug) })} />
                    <p className="form-hint">{t("project.addressHint", { slug: value.slug || toSlug(data.title.en) || t("project.addressExample") })}</p>
                </label>
            }
            <LocalizedField label={t("project.type")} value={data.type} maxLength={60} onChange={type => changeData({ type })} />
            <LocalizedField label={t("project.summary")} value={data.summary} maxLength={500} rows={3} onChange={summary => changeData({ summary })} />
            <LocalizedField label={t("project.role")} value={data.role} maxLength={500} rows={2} onChange={role => changeData({ role })} />
            <LocalizedField label={t("project.period")} optional value={data.period} maxLength={150} onChange={period => changeData({ period })} />
            <label>
                <span className="form-label">{t("project.tech")}</span>
                <input className="form-control" value={value.techText} placeholder="React, Node.js, MySQL" onChange={event => change({ techText: event.target.value })} />
            </label>
            <div className="form-pair">
                <ImageField label={t("project.thumb")} value={data.thumb} onChange={thumb => changeData({ thumb })} />
                <ImageField label={t("project.cover")} value={data.cover} onChange={cover => changeData({ cover })} />
            </div>

            <div className="form-group-box">
                <label>
                    <span className="form-label">{t("project.demoLink")}</span>
                    <input className="form-control" type="url" value={data.demoLink} placeholder="https://" onChange={event => changeData({ demoLink: event.target.value.trim() })} />
                </label>
                <label className="form-check-row">
                    <input type="checkbox" checked={data.demoDisabled} onChange={event => changeData({ demoDisabled: event.target.checked })} />
                    {t("project.demoDisabled")}
                </label>
                {data.github.map((repo, index) => (
                    <div className="form-pair" key={index}>
                        <label>
                            <span className="form-label">{t("project.repoName", { number: index + 1 })}</span>
                            <input className="form-control" required maxLength={40} value={repo.label} onChange={event => changeRepo(index, { label: event.target.value })} />
                        </label>
                        <label>
                            <span className="form-label">{t("project.repoLink", { number: index + 1 })}</span>
                            <input className="form-control" type="url" required value={repo.url} placeholder="https://github.com/…" onChange={event => changeRepo(index, { url: event.target.value.trim() })} />
                        </label>
                    </div>
                ))}
                <div className="form-actions">
                    {data.github.length < 5 && <button type="button" className="btn btn-outline-primary" onClick={() => changeData({ github: [...data.github, { label: "GitHub", url: "" }] })}>{t("project.addRepo")}</button>}
                    {data.github.length > 0 && <button type="button" className="btn btn-outline-secondary" onClick={() => changeData({ github: data.github.slice(0, -1) })}>{t("project.removeRepo")}</button>}
                </div>
            </div>

            <div className="form-group-box">
                <label className="form-check-row">
                    <input type="checkbox" checked={data.demoAccount !== null} onChange={event => changeData({ demoAccount: event.target.checked ? { username: "", password: "", note: { vi: "", en: "" } } : null })} />
                    {t("project.hasAccount")}
                </label>
                {data.demoAccount && <>
                    <p className="form-hint">{t("project.accountHint")}</p>
                    <div className="form-pair">
                        {(["username", "password"] as const).map(name => (
                            <label key={name}>
                                <span className="form-label">{t(`project.${name}`)}</span>
                                <input className="form-control" required maxLength={100} autoComplete="off" value={data.demoAccount![name]} onChange={event => changeData({ demoAccount: { ...data.demoAccount!, [name]: event.target.value } })} />
                            </label>
                        ))}
                    </div>
                    <LocalizedField label={t("project.note")} optional value={data.demoAccount.note} maxLength={500} onChange={note => changeData({ demoAccount: { ...data.demoAccount!, note } })} />
                </>}
            </div>

            {(["vi", "en"] as const).map(lang => {
                const label = `${t("project.body")} (${t(lang === "vi" ? "langVi" : "langEn")})`;
                return (
                    <div key={`${lang}-${editorKey}`}>
                        <span className="form-label">{label}</span>
                        <RichEditor label={label} lang={lang} initialHtml={data.body[lang]} onChange={html => change({ data: { ...data, body: { ...data.body, [lang]: html } } })} />
                    </div>
                );
            })}

            <DisplayFields published={value.published} sortOrder={value.sortOrder} onChange={change} />
            {(problem || error) && <p className="form-error" role="alert">{problem || error}</p>}
            <fieldset className="form-actions" disabled={busy}>
                <button type="submit" className="btn btn-primary">{t("project.save")}</button>
                <Link className="btn btn-outline-secondary" to="/admin/projects">{t("back")}</Link>
            </fieldset>
        </form>
    );
};

const AdminProjectEdit = () => {
    const { t } = useTranslation("admin");
    const { slug } = useParams();
    const { data: rows, error } = useApi<IProjectRow[]>("/admin/projects");

    if (error) return <p className="form-error" role="alert">{adminErrorText(error, t)}</p>;
    if (!rows) return <p className="page-note" role="status">{t("loading")}</p>;

    const projects = allProjects(rows);
    const found = projects.find(project => project.slug === slug);
    if (slug && !found) return <p className="page-note">{t("project.notFound")}</p>;
    const initial: IProjectRow = found
        ? { slug: found.slug, published: found.published, sortOrder: found.sortOrder, data: found.data }
        : newProject(projects);
    return (
        <>
            <div className="admin-bar"><h2>{t(slug ? "project.editTitle" : "project.add")}</h2></div>
            <ProjectForm key={slug ?? "new"} initial={initial} usedSlugs={slug ? null : projects.map(project => project.slug)} />
        </>
    );
};

export default AdminProjectEdit;
