import { useTranslation } from "react-i18next";
import { FaAward, FaGraduationCap } from "react-icons/fa6";
import { SITE } from "@/content/site";
import "./education.scss";

const Education = () => {
    const { t } = useTranslation();

    return (
        <div className="my-5">
            <h3 className="mb-4 text-center mb-md-5">{t("education.title")}</h3>
            <div className="education-grid">
                <article className="education-card">
                    <FaGraduationCap size={36} aria-hidden="true" />
                    <div>
                        <p className="education-name">{t("education.degree")}</p>
                        <p>{t("education.major")}</p>
                        <p>{t("education.school")}, 2022 - 2026</p>
                        <a className="education-link" href={SITE.DEGREE_URL} target="_blank" rel="noopener noreferrer">
                            {t("education.viewDegree")}
                        </a>
                    </div>
                </article>

                <article className="education-card">
                    <FaAward size={36} aria-hidden="true" />
                    <div>
                        <p className="education-name">IELTS 6.0</p>
                        <p>{t("education.ielts")}</p>
                        <a className="education-link" href={SITE.IELTS_URL} target="_blank" rel="noopener noreferrer">
                            {t("education.viewCertificate")}
                        </a>
                    </div>
                </article>
            </div>
        </div>
    )
}

export default Education;
