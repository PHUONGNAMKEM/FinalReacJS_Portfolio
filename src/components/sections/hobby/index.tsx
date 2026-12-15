import { useTranslation } from "react-i18next";
import { HOBBIES } from "@/content/hobbies";
import { useLanguage } from "@/hooks/useLanguage";
import "./hobby.scss";

const Hobby = () => {
    const { t } = useTranslation();
    const lang = useLanguage();

    return (
        <div className="my-5">
            <h3 className="mb-4 text-center mb-md-5">{t("hobby.title")}</h3>
            <ul className="hobby-grid">
                {HOBBIES.map(({ icon: Icon, title, text }) => (
                    <li className="hobby-item" key={title.en}>
                        <Icon className="hobby-icon" size={26} aria-hidden="true" />
                        <div>
                            <p className="hobby-title">{title[lang]}</p>
                            <p className="hobby-text">{text[lang]}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Hobby;
