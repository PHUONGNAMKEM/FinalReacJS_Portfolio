import { useTranslation } from "react-i18next";

/** Shown when a form opened with text that was typed before but never saved */
const DraftNote = ({ onDiscard }: { onDiscard: () => void }) => {
    const { t } = useTranslation("admin");
    return (
        <p className="note-box" role="status">
            {t("draftFound")}
            <button type="button" className="btn btn-outline-secondary" onClick={onDiscard}>{t("draftDiscard")}</button>
        </p>
    );
};

export default DraftNote;
