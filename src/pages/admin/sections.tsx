import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { api, useApi } from "@/api/client";
import { refreshSections } from "@/api/stores";
import { ISection } from "@/api/types";
import { useLanguage } from "@/hooks/useLanguage";
import { adminErrorText } from "helpers/admin.error";
import { useAction } from "./use.action";

const AdminSections = () => {
    const { t } = useTranslation("admin");
    const lang = useLanguage();
    const { data: sections, error, reload } = useApi<ISection[]>("/admin/sections");
    const { busy, error: actionError, run } = useAction();

    if (error) return <p className="form-error" role="alert">{adminErrorText(error, t)}</p>;
    if (!sections) return <p className="page-note" role="status">{t("loading")}</p>;

    const remove = (section: ISection) => {
        if (!window.confirm(t("section.confirmDelete", { title: section.title[lang] }))) return;
        void run(async () => {
            await api(`/admin/sections/${section.id}`, { method: "DELETE" });
            reload();
            await refreshSections();
        });
    };

    return (
        <>
            <div className="admin-bar">
                <h2>{t("tabSections")}</h2>
                <Link className="btn btn-primary" to="/admin/sections/new">{t("section.add")}</Link>
            </div>
            <p className="form-hint mb-3">{t("section.hint")}</p>
            {actionError && <p className="form-error" role="alert">{actionError}</p>}
            {sections.length === 0 && <p className="page-note">{t("section.empty")}</p>}
            <ul className="admin-list">
                {sections.map(section => (
                    <li key={section.id}>
                        <div className="admin-list-text">
                            {section.published ? <Link to={`/section/${section.slug}`}>{section.title[lang]}</Link> : <strong className="me-2">{section.title[lang]}</strong>}
                            <span className={`status ${section.published ? "is-shown" : ""}`}>{t(section.published ? "shown" : "hidden")}</span>
                            <p>{t("section.info", { count: section.items?.length ?? 0, order: section.sortOrder })}</p>
                        </div>
                        <fieldset className="admin-list-actions" disabled={busy}>
                            <Link className="btn btn-outline-primary" to={`/admin/sections/${section.id}`}>{t("edit")}</Link>
                            <button type="button" className="btn btn-outline-danger" onClick={() => remove(section)}>{t("delete")}</button>
                        </fieldset>
                    </li>
                ))}
            </ul>
        </>
    );
};

export default AdminSections;
