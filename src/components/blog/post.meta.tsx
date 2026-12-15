import { useTranslation } from "react-i18next";
import { IPostSummary } from "@/api/types";
import { useDateText } from "@/hooks/useDateText";

const PostMeta = ({ post }: { post: IPostSummary }) => {
    const { t } = useTranslation();
    const dateText = useDateText();

    return (
        <p className="post-meta">
            <span className="post-tag">{t(`blog.topic_${post.topic}`)}</span>
            {post.publishedAt && <time dateTime={post.publishedAt}>{dateText(post.publishedAt)}</time>}
            <span>{t(`blog.lang_${post.lang}`)}</span>
        </p>
    );
};

export default PostMeta;
