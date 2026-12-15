import { Col, Row } from "react-bootstrap";
import AnimationLottie from 'components/share/animation-lottie';
import { EXPERIENCES } from '@/content/experiences'
import { useLanguage } from "@/hooks/useLanguage";
import GlowCard from "components/share/glow-card";
import { BsPersonWorkspace } from "react-icons/bs";
import blurImg from 'assets/blur-23.svg'
import { useCurrentApp } from "components/context/app.context";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import "components/sections/experience/experience.scss"

const loadAnimation = () => import('assets/lottie/code.json');

const Experience = () => {
    const { theme } = useCurrentApp();
    const { t } = useTranslation();
    const lang = useLanguage();

    return (
        <Row className="mb-5">
            <Col xs={12} className="my-3 my-md-5">
                <div className="text-center">
                    <h3>{t("experience.title")}</h3>
                </div>
            </Col>
            <Col md={6} xs={12} className="d-flex align-items-center justify-content-center">
                <AnimationLottie load={loadAnimation} ratio={300 / 225} />
            </Col>
            <Col md={6} xs={12}>
                <div className="gap-4 gap-md-5 d-flex flex-column">
                    {
                        EXPERIENCES.map(experience => (
                            <GlowCard key={experience.id} identifier={`experience-${experience.id}`}>
                                <div className="relative p-3">
                                    {theme === "dark" &&
                                        <img
                                            style={{ position: "absolute", bottom: 0, opacity: 0.8, maxWidth: "calc(100% - 4px)" }}
                                            src={blurImg}
                                            alt=""
                                            height={200}
                                        />
                                    }
                                    <div className="experience-container">
                                        <div className="duration-text">
                                            <p>{experience.duration[lang]}</p>
                                        </div>
                                        <div className="details">
                                            <div className="icon">
                                                <BsPersonWorkspace size={36} />
                                            </div>
                                            <div className="info">
                                                <p className="title">{experience.title[lang]}</p>
                                                <p className="company">
                                                    {experience.companyUrl
                                                        ? <a href={experience.companyUrl} target="_blank" rel="noopener noreferrer" className="link-company">
                                                            {experience.company[lang]}
                                                        </a>
                                                        : experience.company[lang]
                                                    }
                                                </p>
                                            </div>
                                        </div>
                                        {experience.details &&
                                            <ul className="experience-list">
                                                {experience.details[lang].map(text => <li key={text}>{text}</li>)}
                                            </ul>
                                        }
                                        {experience.projectSlug &&
                                            <Link to={`/project/${experience.projectSlug}`} className="experience-link">
                                                {t("experience.viewProject")}
                                            </Link>
                                        }
                                    </div>
                                </div>
                            </GlowCard>
                        ))
                    }
                </div>

            </Col>

        </Row >

    )
}

export default Experience;
