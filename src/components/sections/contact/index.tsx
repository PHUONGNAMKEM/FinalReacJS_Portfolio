import { useTranslation } from "react-i18next";
import CopyEmail from "components/share/copy-email";
import SocialMedia from "components/sections/social.media";
import { SITE } from "@/content/site";
import "./contact.scss";

const Contact = () => {
    const { t } = useTranslation();

    return (
        <div className="contact-card">
            <h3>{t("contact.title")}</h3>
            <p>{t("contact.text")}</p>
            <CopyEmail />
            <a className="contact-email" href={`mailto:${SITE.EMAIL}`}>{SITE.EMAIL}</a>
            <SocialMedia />
        </div>
    )
}

export default Contact;
