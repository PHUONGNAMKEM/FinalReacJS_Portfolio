import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { api, useApi } from "@/api/client";
import { refreshProjects } from "@/api/stores";
import { IProjectRow } from "@/api/types";
import { useLanguage } from "@/hooks/useLanguage";
import { allProjects, IAdminProject } from "./project.data";
import { adminErrorText } from "helpers/admin.error";
import { useAction } from "./use.action";

const AdminProjects = () => {
    const { t } = useTranslation("admin");
    const lang = useLanguage();
    const { data: rows, error, reload } = useApi<IProjectRow[]>("/admin/projects");
    const { busy, error: actionError, run } = useAction();

    if (error) return <p className="form-error" role="alert">{adminErrorText(error, t)}</p>;
    if (!rows) return <p className="page-note" role="status">{t("loading")}</p>;

    const change = (action: () => Promise<unknown>) => run(async () => {
        await action();
        reload();
        await refreshProjects();
    });
    const toggle = ({ slug, published, sortOrder, data }: IAdminProject) =>
        change(() => api(`/admin/projects/${slug}`, { method: "PUT", body: { published: !published, sortOrder, data } }));
    const remove = ({ slug, isStatic, data }: IAdminProject) => {
        const question = t(isStatic ? "project.confirmReset" : "project.confirmDelete", { title: data.title[lang] });
        if (window.confirm(question)) void change(() => api(`/admin/projects/${slug}`, { method: "DELETE" }));
    };

    return (
        <>
            <div className="admin-bar">
                <h2>{t("tabProjects")}</h2>
                <Link className="btn btn-primary" to="/admin/projects/new">{t("project.add")}</Link>
            </div>
            {actionError && <p className="form-error" role="alert">{actionError}</p>}
            <ul className="admin-list">
                {allProjects(rows).map(project => (
                    <li key={project.slug}>
                        <div className="admin-list-text">
                            <Link to={`/project/${project.slug}`}>{project.data.title[lang]}</Link>
                            <span className={`status ${project.published ? "is-shown" : ""}`}>{t(project.published ? "shown" : "hidden")}</span>
                            <p>{t("project.orderNumber", { order: project.sortOrder })}{project.isStatic && ` · ${t(project.isSaved ? "project.changed" : "project.original")}`}</p>
                        </div>
                        <fieldset className="admin-list-actions" disabled={busy}>
                            <Link className="btn btn-outline-primary" to={`/admin/projects/${project.slug}`}>{t("edit")}</Link>
                            <button type="button" className="btn btn-outline-secondary" onClick={() => toggle(project)}>{t(project.published ? "project.hide" : "project.show")}</button>
                            {project.isSaved &&
                                <button type="button" className="btn btn-outline-danger" onClick={() => remove(project)}>{t(project.isStatic ? "project.reset" : "delete")}</button>
                            }
                        </fieldset>
                    </li>
                ))}
            </ul>
        </>
    );
};

export default AdminProjects;
