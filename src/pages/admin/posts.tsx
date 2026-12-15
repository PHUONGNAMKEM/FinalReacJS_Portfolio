import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { api, useApi } from "@/api/client";
import { IPostSummary } from "@/api/types";
import { useDateText } from "@/hooks/useDateText";
import { adminErrorText } from "helpers/admin.error";
import { useAction } from "./use.action";

const AdminPosts = () => {
    const { t } = useTranslation("admin");
    const dateText = useDateText();
    const { data: posts, error, reload } = useApi<IPostSummary[]>("/admin/posts");
    const { busy, error: actionError, run } = useAction();

    if (error) return <p className="form-error" role="alert">{adminErrorText(error, t)}</p>;
    if (!posts) return <p className="page-note" role="status">{t("loading")}</p>;

    const remove = ({ id, title }: IPostSummary) => {
        if (window.confirm(t("post.confirmDelete", { title }))) {
            void run(() => api(`/admin/posts/${id}`, { method: "DELETE" }).then(reload));
        }
    };

    return (
        <>
            <div className="admin-bar">
                <h2>{t("tabPosts")}</h2>
                <Link className="btn btn-primary" to="/admin/posts/new">{t("post.new")}</Link>
            </div>
            {actionError && <p className="form-error" role="alert">{actionError}</p>}
            {posts.length === 0 && <p className="page-note">{t("post.empty")}</p>}
            <ul className="admin-list">
                {posts.map(post => (
                    <li key={post.id}>
                        <div className="admin-list-text">
                            <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                            <span className={`status ${post.published ? "is-shown" : ""}`}>{t(post.published ? "shown" : "post.draft")}</span>
                            <p>{t(`blog.topic_${post.topic}`, { ns: "translation" })} · {dateText(post.createdAt)}</p>
                        </div>
                        <fieldset className="admin-list-actions" disabled={busy}>
                            <Link className="btn btn-outline-primary" to={`/admin/posts/${post.id}`}>{t("edit")}</Link>
                            <button type="button" className="btn btn-outline-danger" onClick={() => remove(post)}>{t("delete")}</button>
                        </fieldset>
                    </li>
                ))}
            </ul>
        </>
    );
};

export default AdminPosts;
