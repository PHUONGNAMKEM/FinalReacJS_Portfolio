import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import { useApi } from "@/api/client";
import { IPost } from "@/api/types";
import { adminErrorText } from "helpers/admin.error";
import PostForm from "./post.form";

const AdminPostEdit = () => {
    const { t } = useTranslation("admin");
    const { id } = useParams();
    const navigate = useNavigate();
    const { data: post, error } = useApi<IPost>(id ? `/admin/posts/${id}` : null);

    if (error) return <p className="form-error" role="alert">{adminErrorText(error, t)}</p>;
    if (id && !post) return <p className="page-note" role="status">{t("loading")}</p>;
    return (
        <>
            <div className="admin-bar"><h2>{t(id ? "post.editTitle" : "post.new")}</h2></div>
            <PostForm key={id ?? "new"} post={post} onDone={() => navigate("/admin")} />
        </>
    );
};

export default AdminPostEdit;
