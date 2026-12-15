import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Editor, EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import { TextAlign } from "@tiptap/extension-text-align";
import { FontFamily, FontSize, TextStyle } from "@tiptap/extension-text-style";
import { Placeholder } from "@tiptap/extensions";
import { ApiError } from "@/api/client";
import { TLanguage } from "@/content/types";
import { adminErrorText } from "helpers/admin.error";
import { uploadImage } from "helpers/upload.image";
import EditorToolbar from "./editor.toolbar";
import "./fonts.scss";
import "./rich.text.scss";
import "./editor.scss";

interface IProps {
    /** Only read when the editor opens. Give the component another `key` to load other text */
    initialHtml: string;
    onChange: (html: string) => void;
    label: string;
    /** Language of the text, for the templates */
    lang: TLanguage;
}

const imagesOf = (data: DataTransfer | null) => [...(data?.files ?? [])].filter(file => file.type.startsWith("image/"));

/** A text editor like Word. The HTML is filtered by the server when it is saved. */
const RichEditor = ({ initialHtml, onChange, label, lang }: IProps) => {
    const { t } = useTranslation("admin");
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState<ApiError | null>(null);
    // the handlers below are created once, before the editor exists
    const editorRef = useRef<Editor | null>(null);
    const placeholder = useRef("");
    placeholder.current = t("editor.placeholder");

    const insertImages = async (files: File[], position?: number) => {
        setError(null);
        setUploading(true);
        try {
            for (const file of files) {
                const src = await uploadImage(file);
                const chain = editorRef.current?.chain().focus();
                if (position === undefined) chain?.setImage({ src, alt: "" }).run();
                else chain?.insertContentAt(position, { type: "image", attrs: { src, alt: "" } }).run();
            }
        } catch (reason) {
            setError(reason as ApiError);
        } finally {
            setUploading(false);
        }
    };

    const editor = useEditor({
        extensions: [
            StarterKit.configure({
                heading: { levels: [2, 3, 4] },
                link: { openOnClick: false, defaultProtocol: "https", protocols: ["mailto"] },
            }),
            TextAlign.configure({ types: ["heading", "paragraph"] }),
            Image.configure({ resize: { enabled: true, alwaysPreserveAspectRatio: true, minWidth: 80, minHeight: 40 } }),
            Placeholder.configure({ placeholder: () => placeholder.current }),
            TextStyle, FontFamily, FontSize,
        ],
        content: initialHtml,
        onUpdate: ({ editor: current }) => onChange(current.isEmpty ? "" : current.getHTML()),
        editorProps: {
            attributes: { class: "rich-text editor-text", role: "textbox", "aria-multiline": "true", "aria-label": label, lang },
            handlePaste: (_view, event) => {
                const files = imagesOf(event.clipboardData);
                // Text copied from Word also carries a picture of itself: then the text wins
                if (files.length === 0 || event.clipboardData?.types.includes("text/html")) return false;
                void insertImages(files);
                return true;
            },
            handleDrop: (view, event, _slice, moved) => {
                const files = moved ? [] : imagesOf(event.dataTransfer);
                if (files.length === 0) return false;
                event.preventDefault();
                void insertImages(files, view.posAtCoords({ left: event.clientX, top: event.clientY })?.pos);
                return true;
            },
        },
    });
    editorRef.current = editor;

    if (!editor) return null;

    return (
        <div className="editor">
            <EditorToolbar editor={editor} lang={lang} uploading={uploading} onPickImages={files => void insertImages(files)} />
            {error && <p className="editor-error" role="alert">{adminErrorText(error, t)}</p>}
            <EditorContent editor={editor} />
        </div>
    );
};

export default RichEditor;
