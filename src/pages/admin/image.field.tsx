import { useId, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ApiError } from "@/api/client";
import { adminErrorText } from "helpers/admin.error";
import { ACCEPTED_IMAGES, uploadImage } from "helpers/upload.image";

interface IProps {
    label: string;
    value: string;
    onChange: (url: string) => void;
}

/** Pick a picture: it is made smaller, uploaded, and its address goes to onChange. An address can be typed too */
const ImageField = ({ label, value, onChange }: IProps) => {
    const { t } = useTranslation("admin");
    const id = useId();
    const input = useRef<HTMLInputElement>(null);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState<ApiError | null>(null);

    const pick = async (file?: File) => {
        if (!file) return;
        setError(null);
        setUploading(true);
        try {
            onChange(await uploadImage(file));
        } catch (reason) {
            setError(reason as ApiError);
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="image-field" role="group" aria-labelledby={id}>
            <span id={id} className="form-label">{label}</span>
            {value && <img src={value} alt="" />}
            <div className="image-field-actions">
                <button type="button" className="btn btn-outline-primary" disabled={uploading} onClick={() => input.current?.click()}>
                    {t(uploading ? "image.uploading" : "image.pick")}
                </button>
                {value && <button type="button" className="btn btn-outline-secondary" onClick={() => onChange("")}>{t("image.remove")}</button>}
            </div>
            <input className="form-control" value={value} placeholder={t("image.orPaste")} aria-label={t("image.address", { label })} onChange={event => onChange(event.target.value)} />
            <input ref={input} type="file" hidden accept={ACCEPTED_IMAGES} onChange={event => {
                void pick(event.target.files?.[0]);
                event.target.value = "";
            }} />
            {error && <p className="form-error" role="alert">{adminErrorText(error, t)}</p>}
        </div>
    );
};

export default ImageField;
