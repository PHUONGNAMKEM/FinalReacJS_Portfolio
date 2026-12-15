import { Container } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { useApi } from "@/api/client";
import { ISection } from "@/api/types";
import { useLanguage } from "@/hooks/useLanguage";
import { usePageTitle } from "@/hooks/usePageTitle";
import Reveal from "components/share/reveal";
import NotFoundPage from "pages/not.found";
import "components/blog/blog.scss";

/** A section made in the admin page, e.g. "Good apps" */
const SectionPage = () => {
    const { slug } = useParams();
    const { t } = useTranslation();
    const lang = useLanguage();
    const { data: section, error } = useApi<ISection>(`/sections/${encodeURIComponent(slug!)}`);
    usePageTitle(section?.title[lang]);

    if (error && error.status >= 400 && error.status < 500) return <NotFoundPage />;
    return (
        <Container className="blog-page">
            {error && <p className="page-note" role="alert">{t("blog.loadFailed")}</p>}
            {!section && !error && <p className="page-note" role="status">{t("blog.loading")}</p>}
            {section && <>
                <h1 className="text-center">{section.title[lang]}</h1>
                <p className="text-center">{section.description[lang]}</p>
                <div className="post-grid">
                    {section.items?.map(item => (
                        <Reveal key={item.id} className="post-card-wrap">
                            <article className="post-card">
                                {item.imageUrl && <img className="post-card-cover" src={item.imageUrl} alt="" loading="lazy" />}
                                <div className="post-card-body">
                                    <h2>
                                        {item.url
                                            ? <a className="stretched-link" href={item.url} target="_blank" rel="noopener noreferrer">{item.title}</a>
                                            : item.title}
                                    </h2>
                                    <p className="section-item-text">{item.description[lang]}</p>
                                </div>
                            </article>
                        </Reveal>
                    ))}
                </div>
                {section.items?.length === 0 && <p className="page-note">{t("blog.sectionEmpty")}</p>}
            </>}
        </Container>
    );
};

export default SectionPage;
