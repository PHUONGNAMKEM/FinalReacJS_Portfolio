import { ReactNode, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Editor, useEditorState } from "@tiptap/react";
import {
    MdCode, MdFormatAlignCenter, MdFormatAlignJustify, MdFormatAlignLeft, MdFormatAlignRight, MdFormatBold, MdFormatClear,
    MdFormatItalic, MdFormatListBulleted, MdFormatListNumbered, MdFormatQuote, MdFormatUnderlined, MdHorizontalRule,
    MdImage, MdLink, MdRedo, MdStrikethroughS, MdUndo,
} from "react-icons/md";
import { PiCodeBlock } from "react-icons/pi";
import { TLanguage } from "@/content/types";
import { useLanguage } from "@/hooks/useLanguage";
import { ACCEPTED_IMAGES } from "helpers/upload.image";
import { changeCase, TCase } from "./change.case";
import { FONT_GROUPS } from "./fonts";
import { TEMPLATES } from "./templates";

const SIZES = [14, 16, 18, 20, 24, 30, 36];
const ALIGNS = [
    { name: "left", label: "alignLeft", icon: <MdFormatAlignLeft /> },
    { name: "center", label: "alignCenter", icon: <MdFormatAlignCenter /> },
    { name: "right", label: "alignRight", icon: <MdFormatAlignRight /> },
    { name: "justify", label: "alignJustify", icon: <MdFormatAlignJustify /> },
];

interface IProps {
    editor: Editor;
    /** Language of the templates */
    lang: TLanguage;
    uploading: boolean;
    onPickImages: (files: File[]) => void;
}

const EditorToolbar = ({ editor, lang, uploading, onPickImages }: IProps) => {
    const { t } = useTranslation("admin");
    const menuLang = useLanguage();
    const fileInput = useRef<HTMLInputElement>(null);
    const [link, setLink] = useState<string | null>(null);

    // Read again after every change of the text or the cursor
    const state = useEditorState({
        editor,
        selector: ({ editor: current }) => ({
            bold: current.isActive("bold"),
            italic: current.isActive("italic"),
            underline: current.isActive("underline"),
            strike: current.isActive("strike"),
            code: current.isActive("code"),
            link: current.isActive("link"),
            bulletList: current.isActive("bulletList"),
            orderedList: current.isActive("orderedList"),
            blockquote: current.isActive("blockquote"),
            codeBlock: current.isActive("codeBlock"),
            image: current.isActive("image"),
            alt: (current.getAttributes("image").alt as string) ?? "",
            heading: [2, 3, 4].find(level => current.isActive("heading", { level })) ?? 0,
            align: ALIGNS.find(({ name }) => current.isActive({ textAlign: name }))?.name ?? "left",
            font: ((current.getAttributes("textStyle").fontFamily as string) ?? "").replace(/["']/g, ""),
            size: (current.getAttributes("textStyle").fontSize as string) ?? "",
            noSelection: current.state.selection.empty,
            canUndo: current.can().undo(),
            canRedo: current.can().redo(),
        }),
    });
    const chain = () => editor.chain().focus();

    const button = (label: string, icon: ReactNode, onClick: () => void, { active, disabled }: { active?: boolean; disabled?: boolean } = {}) => (
        <button
            type="button"
            className="editor-button"
            title={label}
            aria-label={label}
            aria-pressed={active}
            disabled={disabled}
            onMouseDown={event => event.preventDefault()} // keep the text selected
            onClick={onClick}
        >
            {icon}
        </button>
    );

    const setHeading = (level: number) =>
        level === 0 ? chain().setParagraph().run() : chain().setHeading({ level: level as 2 | 3 | 4 }).run();

    const saveLink = () => {
        const typed = link!.trim();
        const href = typed && !/^(https?:|mailto:)/i.test(typed) ? `https://${typed}` : typed;
        if (!href) chain().extendMarkRange("link").unsetLink().run();
        else if (state.noSelection && !state.link) chain().insertContent({ type: "text", text: typed, marks: [{ type: "link", attrs: { href } }] }).run();
        else chain().extendMarkRange("link").setLink({ href }).run();
        setLink(null);
    };

    return (
        <div className="editor-toolbar" role="toolbar" aria-label={t("editor.toolbar")}>
            <div className="editor-row">
                {button(t("editor.undo"), <MdUndo />, () => chain().undo().run(), { disabled: !state.canUndo })}
                {button(t("editor.redo"), <MdRedo />, () => chain().redo().run(), { disabled: !state.canRedo })}

                <select className="editor-select" aria-label={t("editor.style")} value={state.heading} onChange={event => setHeading(Number(event.target.value))}>
                    <option value={0}>{t("editor.paragraph")}</option>
                    {[2, 3, 4].map(level => <option key={level} value={level}>{t("editor.heading")} {level - 1}</option>)}
                </select>

                <select className="editor-select" aria-label={t("editor.font")} value={state.font}
                    onChange={event => event.target.value ? chain().setFontFamily(event.target.value).run() : chain().unsetFontFamily().run()}>
                    <option value="">{t("editor.font")}</option>
                    {FONT_GROUPS.map(({ label, fonts }) => (
                        <optgroup key={label} label={t(`editor.${label}`)}>
                            {fonts.map(({ name, value }) => <option key={name} value={value} style={{ fontFamily: value }}>{name}</option>)}
                        </optgroup>
                    ))}
                </select>
                <select className="editor-select" aria-label={t("editor.size")} value={state.size}
                    onChange={event => event.target.value ? chain().setFontSize(event.target.value).run() : chain().unsetFontSize().run()}>
                    <option value="">{t("editor.size")}</option>
                    {SIZES.map(size => <option key={size} value={`${size}px`}>{size}</option>)}
                </select>

                {button(t("editor.bold"), <MdFormatBold />, () => chain().toggleBold().run(), { active: state.bold })}
                {button(t("editor.italic"), <MdFormatItalic />, () => chain().toggleItalic().run(), { active: state.italic })}
                {button(t("editor.underline"), <MdFormatUnderlined />, () => chain().toggleUnderline().run(), { active: state.underline })}
                {button(t("editor.strike"), <MdStrikethroughS />, () => chain().toggleStrike().run(), { active: state.strike })}

                <select className="editor-select" aria-label={t("editor.changeCase")} title={t("editor.changeCase")} value="" disabled={state.noSelection}
                    onChange={event => changeCase(editor, event.target.value as TCase)}>
                    <option value="" disabled>Aa</option>
                    <option value="upper">{t("editor.upper")}</option>
                    <option value="lower">{t("editor.lower")}</option>
                    <option value="title">{t("editor.titleCase")}</option>
                </select>

                {ALIGNS.map(({ name, label, icon }) => (
                    <span key={name}>{button(t(`editor.${label}`), icon, () => chain().setTextAlign(name).run(), { active: state.align === name })}</span>
                ))}

                {button(t("editor.bulletList"), <MdFormatListBulleted />, () => chain().toggleBulletList().run(), { active: state.bulletList })}
                {button(t("editor.orderedList"), <MdFormatListNumbered />, () => chain().toggleOrderedList().run(), { active: state.orderedList })}
                {button(t("editor.quote"), <MdFormatQuote />, () => chain().toggleBlockquote().run(), { active: state.blockquote })}
                {button(t("editor.code"), <MdCode />, () => chain().toggleCode().run(), { active: state.code })}
                {button(t("editor.codeBlock"), <PiCodeBlock />, () => chain().toggleCodeBlock().run(), { active: state.codeBlock })}
                {button(t("editor.link"), <MdLink />, () => setLink(link === null ? editor.getAttributes("link").href ?? "" : null), { active: state.link })}
                {button(t("editor.image"), <MdImage />, () => fileInput.current?.click(), { disabled: uploading })}
                {button(t("editor.line"), <MdHorizontalRule />, () => chain().setHorizontalRule().run())}
                {button(t("editor.clear"), <MdFormatClear />, () => chain().unsetAllMarks().clearNodes().run())}

                <select className="editor-select" aria-label={t("editor.template")} value="" onChange={event => chain().insertContent(TEMPLATES[Number(event.target.value)].html[lang]).run()}>
                    <option value="" disabled>{t("editor.template")}</option>
                    {TEMPLATES.map(({ name }, index) => <option key={name.en} value={index}>{name[menuLang]}</option>)}
                </select>
            </div>

            <input ref={fileInput} type="file" hidden multiple accept={ACCEPTED_IMAGES} onChange={event => {
                const files = [...(event.target.files ?? [])];
                event.target.value = ""; // the same file can be picked again
                if (files.length > 0) onPickImages(files);
            }} />

            {uploading && <p className="editor-note" role="status">{t("editor.uploading")}</p>}

            {link !== null &&
                <div className="editor-extra"> {/* not a <form>: the editor is already inside one */}
                    <input
                        className="form-control"
                        autoFocus
                        value={link}
                        placeholder="https://"
                        aria-label={t("editor.linkAddress")}
                        onChange={event => setLink(event.target.value)}
                        onKeyDown={event => {
                            if (event.key === "Escape") setLink(null);
                            if (event.key !== "Enter") return;
                            event.preventDefault();
                            saveLink();
                        }}
                    />
                    <button type="button" className="btn btn-primary" onClick={saveLink}>{t("editor.ok")}</button>
                </div>
            }
            {state.image &&
                <label className="editor-extra">
                    <span>{t("editor.alt")}</span>
                    <input className="form-control" value={state.alt} onKeyDown={event => { if (event.key === "Enter") event.preventDefault(); }} onChange={event => editor.commands.updateAttributes("image", { alt: event.target.value })} />
                </label>
            }
        </div>
    );
};

export default EditorToolbar;
