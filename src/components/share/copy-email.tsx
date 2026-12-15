import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FaCheck, FaRegCopy } from "react-icons/fa6";
import { SITE } from "@/content/site";
import "./copy-email.scss";

const CopyEmail = () => {
    const { t } = useTranslation();
    const [copied, setCopied] = useState(false);
    const timer = useRef<number>();

    useEffect(() => () => window.clearTimeout(timer.current), []);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(SITE.EMAIL);
        } catch {
            // the browser blocked the clipboard: open the mail app instead
            window.location.href = `mailto:${SITE.EMAIL}`;
            return;
        }
        setCopied(true);
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setCopied(false), 2500);
    }

    return (
        <button type="button" className="copy-email" onClick={handleCopy}>
            <span className="copy-email-inner" aria-live="polite">
                {copied ? <FaCheck /> : <FaRegCopy />}
                {copied ? t("contact.copied") : t("contact.copy")}
            </span>
        </button>
    )
}

export default CopyEmail;
