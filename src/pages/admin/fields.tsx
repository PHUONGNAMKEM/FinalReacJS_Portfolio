import { useTranslation } from "react-i18next";
import { Localized, TLanguage } from "@/content/types";

const LANGUAGES: { lang: TLanguage; label: string }[] = [{ lang: "vi", label: "langVi" }, { lang: "en", label: "langEn" }];

interface ILocalizedProps {
    label: string;
    value: Localized;
    onChange: (value: Localized) => void;
    maxLength: number;
    rows?: number;
    optional?: boolean;
}

/** One text in two languages */
export const LocalizedField = ({ label, value, onChange, maxLength, rows, optional = false }: ILocalizedProps) => {
    const { t } = useTranslation("admin");
    return (
        <div className="form-pair">
            {LANGUAGES.map(({ lang, label: language }) => {
                const props = {
                    className: "form-control", value: value[lang], required: !optional, maxLength, lang,
                    onChange: (event: { target: { value: string } }) => onChange({ ...value, [lang]: event.target.value }),
                };
                return (
                    <label key={lang}>
                        <span className="form-label">{label} ({t(language)})</span>
                        {rows ? <textarea rows={rows} {...props} /> : <input {...props} />}
                    </label>
                );
            })}
        </div>
    );
};

interface IDisplayProps {
    published: boolean;
    sortOrder: number;
    onChange: (value: { published?: boolean; sortOrder?: number }) => void;
}

export const DisplayFields = ({ published, sortOrder, onChange }: IDisplayProps) => {
    const { t } = useTranslation("admin");
    return (
        <div className="form-pair">
            <label className="form-check-row">
                <input type="checkbox" checked={published} onChange={event => onChange({ published: event.target.checked })} />
                {t("showOnSite")}
            </label>
            <label>
                <span className="form-label">{t("order")}</span>
                <input className="form-control" type="number" required min={-10000} max={10000} value={sortOrder} onChange={event => onChange({ sortOrder: Math.trunc(Number(event.target.value)) })} />
            </label>
        </div>
    );
};
