import { ReactNode } from "react";
import { Container } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { MdArrowBack } from "react-icons/md";
import { Link, useParams } from "react-router-dom";
import ImageZoom from "components/share/image-zoom";
import ProjectLinks from "components/sections/project/project.links";
import { useProjects } from "@/api/stores";
import { useLanguage } from "@/hooks/useLanguage";
import { usePageTitle } from "@/hooks/usePageTitle";
import RichText from "components/editor/rich.text";
import NotFoundPage from "pages/not.found";
import "components/sections/project/project.scss";
import "./project.detail.scss";

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
    <section className="detail-section">
        <h2>{title}</h2>
        {children}
    </section>
)

const ProjectDetailPage = () => {
    const { slug } = useParams();
    const { t } = useTranslation();
    const lang = useLanguage();
    const { projects, loaded } = useProjects();
    const project = projects.find(item => item.slug === slug);
    const title = project?.title[lang];

    usePageTitle(title);

    if (!project) {
        // Maybe a project of the admin page: wait for the API before saying it does not exist
        return loaded ? <NotFoundPage /> : <p className="py-5 text-center" role="status">{t("blog.loading")}</p>;
    }

    return (
        <Container as="article" className="project-detail">
            <Link to="/project" className="detail-back">
                <MdArrowBack size={20} /> {t("project.back")}
            </Link>

            <header>
                <p className="detail-type">{project.type[lang]}</p>
                <h1>{title}</h1>
                <p className="detail-summary">{project.summary[lang]}</p>
                <ProjectLinks project={project} />
                {project.demoAccount &&
                    <div className="detail-account">
                        <p><strong>{t("project.demoAccount")}</strong></p>
                        <p>Username: <code>{project.demoAccount.username}</code></p>
                        <p>Password: <code>{project.demoAccount.password}</code></p>
                        <p>{project.demoAccount.note[lang]}</p>
                    </div>
                }
            </header>

            <img className="detail-cover" src={project.cover} alt={title} />

            {!project.body &&
                <Section title={t("project.overview")}>
                    {project.overview[lang].map(text => <p key={text}>{text}</p>)}
                </Section>
            }

            <Section title={t("project.role")}>
                <p>{project.role[lang]}</p>
                {project.period?.[lang] && <p className="detail-period">{project.period[lang]}</p>}
            </Section>

            {project.techStack.length > 0 &&
                <Section title={t("project.techStack")}>
                    <ul className="detail-tags">
                        {project.techStack.map(tech => <li key={tech}>{tech}</li>)}
                    </ul>
                </Section>
            }

            {project.body
                ? <div className="detail-body"><RichText html={project.body[lang]} /></div>
                : <Section title={t("project.features")}>
                    <ul className="detail-list">
                        {project.features[lang].map(text => <li key={text}>{text}</li>)}
                    </ul>
                </Section>
            }

            {project.lessons &&
                <Section title={t("project.lessons")}>
                    <ul className="detail-list">
                        {project.lessons[lang].map(text => <li key={text}>{text}</li>)}
                    </ul>
                </Section>
            }

            {project.gallery.length > 0 &&
                <Section title={t("project.gallery")}>
                    <div className="detail-gallery">
                        {project.gallery.map(image => {
                            const alt = image.alt[lang];
                            return (
                                <figure key={image.src}>
                                    <ImageZoom label={alt} image={<img src={image.src} alt={alt} />}>
                                        <img src={image.src} alt={alt} loading="lazy" />
                                    </ImageZoom>
                                    <figcaption>{alt}</figcaption>
                                </figure>
                            )
                        })}
                    </div>
                </Section>
            }
        </Container>
    )
}

export default ProjectDetailPage;
