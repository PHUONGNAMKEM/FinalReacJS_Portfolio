import { FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api, useApi } from "@/api/client";
import { refreshSections } from "@/api/stores";
import { ISection, ISectionItem } from "@/api/types";
import { useDraft } from "@/hooks/useDraft";
import DraftNote from "./draft.note";
import ImageField from "./image.field";
import { DisplayFields, LocalizedField } from "./fields";
import { adminErrorText } from "helpers/admin.error";
import { useAction } from "./use.action";

// `key` only lives in the form: it keeps the fields of an item together when the order changes
type TFormItem = ISectionItem & { key: string };
type TForm = Pick<ISection, "published" | "sortOrder" | "title" | "description"> & { items: TFormItem[] };

const EMPTY = { vi: "", en: "" };
const newItem = (): TFormItem => ({ key: `${Date.now()}-${Math.random()}`, title: "", description: EMPTY, url: "", imageUrl: "" });

const toForm = (section?: ISection): TForm => ({
    published: section?.published ?? true,
    sortOrder: section?.sortOrder ?? 0,
    title: section?.title ?? EMPTY,
    description: section?.description ?? EMPTY,
    items: section?.items?.map(item => ({ ...item, key: String(item.id) })) ?? [newItem()],
});

const SectionForm = ({ section }: { section?: ISection }) => {
    const { t } = useTranslation("admin");
    const navigate = useNavigate();
    const { busy, error, run } = useAction();
    const { value, change, restored, clear, discard } = useDraft<TForm>(`section:${section?.id ?? "new"}`, toForm(section));
    const { items } = value;

    const changeItem = (key: string, part: Partial<ISectionItem>) =>
        change({ items: items.map(item => item.key === key ? { ...item, ...part } : item) });
    const move = (index: number, by: number) => {
        const next = [...items];
        [next[index], next[index + by]] = [next[index + by], next[index]];
        change({ items: next });
    };

    const submit = (event: FormEvent) => {
        event.preventDefault();
        void run(async () => {
            await api(section ? `/admin/sections/${section.id}` : "/admin/sections", { method: section ? "PUT" : "POST", body: value });
            clear();
            await refreshSections();
            navigate("/admin/sections");
        });
    };

    return (
        <form className="admin-form" onSubmit={submit}>
            {restored && <DraftNote onDiscard={discard} />}
            <LocalizedField label={t("section.name")} value={value.title} maxLength={100} onChange={title => change({ title })} />
            <LocalizedField label={t("section.description")} optional value={value.description} maxLength={500} rows={2} onChange={description => change({ description })} />
            <DisplayFields published={value.published} sortOrder={value.sortOrder} onChange={change} />

            {items.map((item, index) => (
                <fieldset className="form-group-box" key={item.key}>
                    <legend className="form-label">{t("section.item", { number: index + 1 })}</legend>
                    <label>
                        <span className="form-label">{t("section.itemName")}</span>
                        <input className="form-control" required maxLength={150} value={item.title} onChange={event => changeItem(item.key, { title: event.target.value })} />
                    </label>
                    <label>
                        <span className="form-label">{t("section.itemLink")}</span>
                        <input className="form-control" type="url" value={item.url ?? ""} placeholder="https://" onChange={event => changeItem(item.key, { url: event.target.value.trim() })} />
                    </label>
                    <LocalizedField label={t("section.itemText")} optional value={item.description} maxLength={1000} rows={3} onChange={description => changeItem(item.key, { description })} />
                    <ImageField label={t("section.itemImage")} value={item.imageUrl ?? ""} onChange={imageUrl => changeItem(item.key, { imageUrl })} />
                    <div className="form-actions">
                        <button type="button" className="btn btn-outline-secondary" disabled={index === 0} onClick={() => move(index, -1)}>{t("section.up")}</button>
                        <button type="button" className="btn btn-outline-secondary" disabled={index === items.length - 1} onClick={() => move(index, 1)}>{t("section.down")}</button>
                        <button type="button" className="btn btn-outline-danger" onClick={() => change({ items: items.filter(other => other.key !== item.key) })}>{t("section.removeItem")}</button>
                    </div>
                </fieldset>
            ))}
            <div className="form-actions">
                <button type="button" className="btn btn-outline-primary" onClick={() => change({ items: [...items, newItem()] })}>{t("section.addItem")}</button>
            </div>

            {error && <p className="form-error" role="alert">{error}</p>}
            <fieldset className="form-actions" disabled={busy}>
                <button type="submit" className="btn btn-primary">{t("section.save")}</button>
                <Link className="btn btn-outline-secondary" to="/admin/sections">{t("back")}</Link>
            </fieldset>
        </form>
    );
};

const AdminSectionEdit = () => {
    const { t } = useTranslation("admin");
    const { id } = useParams();
    const { data: sections, error } = useApi<ISection[]>(id ? "/admin/sections" : null);

    if (error) return <p className="form-error" role="alert">{adminErrorText(error, t)}</p>;
    if (id && !sections) return <p className="page-note" role="status">{t("loading")}</p>;
    const section = sections?.find(item => String(item.id) === id);
    if (id && !section) return <p className="page-note">{t("section.notFound")}</p>;
    return (
        <>
            <div className="admin-bar"><h2>{t(id ? "section.editTitle" : "section.add")}</h2></div>
            <SectionForm key={id ?? "new"} section={section} />
        </>
    );
};

export default AdminSectionEdit;
