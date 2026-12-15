import { useEffect, useRef } from "react";
import { SKILLS_DATA } from "@/content/skills";
import { skillsImage } from "helpers/skill.image";
import DragMarquee from "components/share/drag-marquee";
import './skill.scss';
import { Col, Row } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import sql from 'assets/skills/sql.png';
import dbeaver from 'assets/skills/dbeaver.jpeg';
import nodeJS from 'assets/skills/nodejs.png';

const LOCAL_IMAGES: Record<string, string> = { "Node JS": nodeJS, SQL: sql, DBeaver: dbeaver };

const Skill = () => {
    const { t } = useTranslation();
    const ref = useRef<HTMLDivElement>(null);

    // The night sky is brighter while this section is on the screen (see sky.scss)
    useEffect(() => {
        if (!ref.current) return;
        const root = document.documentElement;
        const observer = new IntersectionObserver(
            ([entry]) => root.classList.toggle("sky-bright", entry.isIntersecting),
            { rootMargin: "-15% 0px" },
        );
        observer.observe(ref.current);
        return () => {
            observer.disconnect();
            root.classList.remove("sky-bright");
        };
    }, []);

    return (
        <Row className="skills-container" ref={ref}>
            <Col xs={12} className="my-3 my-md-5">
                <div className="text-center">
                    <h3>{t("skill.title")}</h3>
                </div>
            </Col>
            <Col xs={12} className="skills-marquee">
                <DragMarquee>
                    {SKILLS_DATA.map(skill => (
                        <div className="skill-item" key={skill}>
                            <div className="skill-card">
                                <img
                                    src={LOCAL_IMAGES[skill] || skillsImage(skill)}
                                    alt=""
                                    width={40}
                                    height={40}
                                    draggable={false}
                                />
                                <p className="skill-name">{skill}</p>
                            </div>
                        </div>
                    ))}
                </DragMarquee>
            </Col>
        </Row>
    )
}

export default Skill;
