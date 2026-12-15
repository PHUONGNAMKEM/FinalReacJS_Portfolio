import { Link } from "react-router-dom";
import { IPostSummary } from "@/api/types";
import Reveal from "components/share/reveal";
import PostMeta from "./post.meta";

const PostCard = ({ post }: { post: IPostSummary }) => (
    <Reveal className="post-card-wrap">
        <article className="post-card">
            {post.coverUrl && <img className="post-card-cover" src={post.coverUrl} alt="" loading="lazy" />}
            <div className="post-card-body">
                <h2 lang={post.lang}>
                    <Link to={`/blog/${post.slug}`} className="stretched-link">{post.title}</Link>
                </h2>
                <p className="post-card-text" lang={post.lang}>{post.excerpt}</p>
                <PostMeta post={post} />
            </div>
        </article>
    </Reveal>
);

export default PostCard;
