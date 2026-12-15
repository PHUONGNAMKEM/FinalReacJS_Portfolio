import { Container } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { MdEdit } from "react-icons/md";
import { Link, useSearchParams } from "react-router-dom";
import { useApi } from "@/api/client";
import { useIsOwner } from "@/api/stores";
import { IPostPage, TOPICS, TTopic } from "@/api/types";
import { usePageTitle } from "@/hooks/usePageTitle";
import PostCard from "components/blog/post.card";
import "components/blog/blog.scss";

const addressOf = (topic?: TTopic, page = 1) => {
    const query = new URLSearchParams({ ...(topic && { topic }), ...(page > 1 && { page: String(page) }) }).toString();
    return { text: query && `?${query}`, to: `/blog${query && `?${query}`}` };
};

const BlogPage = () => {
    const { t } = useTranslation();
    const isOwner = useIsOwner();
    const [query] = useSearchParams();
    const topic = TOPICS.find(name => name === query.get("topic"));
    const page = Math.max(1, Number.parseInt(query.get("page") ?? "1") || 1);
    const { data, error, reload } = useApi<IPostPage>(`/posts${addressOf(topic, page).text}`);
    const pages = data ? Math.ceil(data.total / data.pageSize) : 0;
    usePageTitle("Blog");

    return (
        <Container className="blog-page">
            <h1 className="text-center">Blog</h1>
            <p className="text-center">{t("blog.subtitle")}</p>

            <div className="blog-bar">
                <nav className="blog-topics" aria-label={t("blog.topics")}>
                    {[undefined, ...TOPICS].map(name => (
                        <Link
                            key={name ?? "all"}
                            to={addressOf(name).to}
                            className={`btn ${name === topic ? "btn-primary" : "btn-outline-primary"}`}
                            aria-current={name === topic ? "page" : undefined}
                        >
                            {name ? t(`blog.topic_${name}`) : t("project.all")}
                        </Link>
                    ))}
                </nav>
                {isOwner && <Link className="btn btn-outline-primary" to="/admin/posts/new"><MdEdit aria-hidden="true" /> {t("blog.write")}</Link>}
            </div>

            {!data && !error && <p className="page-note" role="status">{t("blog.loading")}</p>}
            {error &&
                <div className="page-note" role="alert">
                    <p>{t("blog.loadFailed")}</p>
                    <button type="button" className="btn btn-outline-primary" onClick={reload}>{t("blog.retry")}</button>
                </div>
            }
            {data?.items.length === 0 && <p className="page-note">{t("blog.empty")}</p>}
            <div className="post-grid">
                {data?.items.map(post => <PostCard key={post.id} post={post} />)}
            </div>
            {pages > 1 &&
                <nav className="blog-pages" aria-label={t("blog.pages")}>
                    {page > 1 && <Link className="btn btn-outline-primary" to={addressOf(topic, page - 1).to}>{t("blog.newer")}</Link>}
                    <span>{page} / {pages}</span>
                    {page < pages && <Link className="btn btn-outline-primary" to={addressOf(topic, page + 1).to}>{t("blog.older")}</Link>}
                </nav>
            }
        </Container>
    );
};

export default BlogPage;
