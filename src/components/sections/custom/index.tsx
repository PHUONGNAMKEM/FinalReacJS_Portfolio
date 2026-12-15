import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { useSections } from "@/api/stores";
import { useLanguage } from "@/hooks/useLanguage";
import Reveal from "components/share/reveal";
import "components/sections/hobby/hobby.scss";

/** Links to the sections made in the admin page. Nothing when there are none */
const CustomSections = () => {
    const { t } = useTranslation();
    const lang = useLanguage();
    const sections = useSections();

    if (sections.length === 0) return null;
    return (
        <Reveal>
            <div className="my-5">
                <h3 className="mb-4 text-center mb-md-5">{t("blog.moreTitle")}</h3>
                <ul className="hobby-grid">
                    {sections.map(section => (
                        <li className="hobby-item position-relative" key={section.slug}>
                            <div>
                                <p className="hobby-title">
                                    <Link to={`/section/${section.slug}`} className="stretched-link highlight">{section.title[lang]}</Link>
                                </p>
                                <p className="hobby-text">{section.description[lang]}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </Reveal>
    );
};

export default CustomSections;
