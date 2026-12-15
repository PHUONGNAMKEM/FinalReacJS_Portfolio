import { Container } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { MdArrowBack, MdEdit } from "react-icons/md";
import { Link, useParams } from "react-router-dom";
import { useApi } from "@/api/client";
import { useIsOwner } from "@/api/stores";
import { IPost } from "@/api/types";
import { usePageTitle } from "@/hooks/usePageTitle";
import PostMeta from "components/blog/post.meta";
import RichText from "components/editor/rich.text";
import NotFoundPage from "pages/not.found";
import "components/blog/blog.scss";

const BlogPostPage = () => {
    const { slug } = useParams();
    const { t } = useTranslation();
    const isOwner = useIsOwner();
    const { data: post, error } = useApi<IPost>(`/posts/${encodeURIComponent(slug!)}`);
    usePageTitle(post?.title);

    if (error && error.status >= 400 && error.status < 500) return <NotFoundPage />;
    return (
        <Container className="post-page">
            <div className="post-bar">
                <Link to="/blog" className="back-link"><MdArrowBack size={20} /> {t("blog.back")}</Link>
                {isOwner && post && <Link className="btn btn-outline-primary" to={`/admin/posts/${post.id}`}><MdEdit aria-hidden="true" /> {t("blog.edit")}</Link>}
            </div>
            {error && <p className="page-note" role="alert">{t("blog.loadFailed")}</p>}
            {!post && !error && <p className="page-note" role="status">{t("blog.loading")}</p>}
            {post &&
                <article>
                    {!post.published && <p className="note-box" role="status">{t("blog.preview")}</p>}
                    <h1 lang={post.lang}>{post.title}</h1>
                    <PostMeta post={post} />
                    {post.coverUrl && <img className="post-cover" src={post.coverUrl} alt="" />}
                    <div lang={post.lang}><RichText html={post.contentHtml} /></div>
                </article>
            }
        </Container>
    );
};

export default BlogPostPage;
