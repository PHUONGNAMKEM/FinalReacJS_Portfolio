import { FormEvent, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { api } from "@/api/client";
import { IPost, TOPICS, TTopic } from "@/api/types";
import { TLanguage } from "@/content/types";
import { useDraft } from "@/hooks/useDraft";
import RichEditor from "components/editor/editor";
import DraftNote from "./draft.note";
import ImageField from "./image.field";
import { useAction } from "./use.action";

interface IPostForm {
    title: string;
    topic: TTopic;
    lang: TLanguage;
    excerpt: string;
    coverUrl: string;
    contentHtml: string;
}

interface IProps {
    /** Empty = a new post */
    post?: IPost;
    onDone: () => void;
}

const PostForm = ({ post, onDone }: IProps) => {
    const { t } = useTranslation("admin");
    const { value, change, restored, clear, discard } = useDraft<IPostForm>(`post:${post?.id ?? "new"}`, {
        title: post?.title ?? "",
        topic: post?.topic ?? "TECH",
        lang: post?.lang ?? "vi",
        excerpt: post?.excerpt ?? "",
        coverUrl: post?.coverUrl ?? "",
        contentHtml: post?.contentHtml ?? "",
    });
    const { busy, error, run } = useAction();
    const [editorKey, setEditorKey] = useState(0);

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const button = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
        void run(async () => {
            await api(post ? `/admin/posts/${post.id}` : "/admin/posts", {
                method: post ? "PUT" : "POST",
                body: { ...value, published: button?.value === "publish" },
            });
            clear();
            onDone();
        });
    };

    return (
        <form className="admin-form" onSubmit={submit}>
            {restored && <DraftNote onDiscard={() => { discard(); setEditorKey(key => key + 1); }} />}
            <label>
                <span className="form-label">{t("post.title")}</span>
                <input className="form-control" required maxLength={200} value={value.title} onChange={event => change({ title: event.target.value })} />
            </label>
            <div className="form-pair">
                <label>
                    <span className="form-label">{t("post.topic")}</span>
                    <select className="form-select" value={value.topic} onChange={event => change({ topic: event.target.value as TTopic })}>
                        {TOPICS.map(topic => <option key={topic} value={topic}>{t(`blog.topic_${topic}`, { ns: "translation" })}</option>)}
                    </select>
                </label>
                <label>
                    <span className="form-label">{t("post.lang")}</span>
                    <select className="form-select" value={value.lang} onChange={event => change({ lang: event.target.value as TLanguage })}>
                        <option value="vi">{t("langVi")}</option>
                        <option value="en">{t("langEn")}</option>
                    </select>
                </label>
            </div>
            <label>
                <span className="form-label">{t("post.excerpt")}</span>
                <textarea className="form-control" rows={2} maxLength={300} value={value.excerpt} placeholder={t("post.excerptHint")} onChange={event => change({ excerpt: event.target.value })} />
            </label>
            <ImageField label={t("post.cover")} value={value.coverUrl} onChange={coverUrl => change({ coverUrl })} />
            <div>
                <span className="form-label">{t("post.content")}</span>
                <RichEditor key={editorKey} label={t("post.content")} lang={value.lang} initialHtml={value.contentHtml} onChange={contentHtml => change({ contentHtml })} />
            </div>
            {error && <p className="form-error" role="alert">{error}</p>}
            <fieldset className="form-actions" disabled={busy}>
                <button type="submit" value="publish" className="btn btn-primary">{t(post?.published ? "post.save" : "post.publish")}</button>
                <button type="submit" value="draft" className="btn btn-outline-primary">{t(post?.published ? "post.unpublish" : "post.saveDraft")}</button>
                <Link className="btn btn-outline-secondary" to="/admin">{t("back")}</Link>
            </fieldset>
        </form>
    );
};

export default PostForm;
