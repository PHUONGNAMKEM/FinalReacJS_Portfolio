import Card from "react-bootstrap/Card";
import { Link } from "react-router-dom";
import { IProject } from "@/content/types";
import { useLanguage } from "@/hooks/useLanguage";
import Reveal from "components/share/reveal";
import ProjectLinks from "./project.links";

const ProjectCard = ({ project }: { project: IProject }) => {
    const lang = useLanguage();

    return (
        <Reveal className="project-press">
            <Card className="project-card-view">
                <Card.Img
                    variant="top"
                    src={project.thumb}
                    alt=""
                    loading="lazy"
                    className="project-card-img"
                />
                <Card.Body className="d-flex flex-column">
                    <Card.Title as="h5">
                        {/* stretched-link: a click anywhere on the card opens the detail page */}
                        <Link to={`/project/${project.slug}`} className="stretched-link project-card-title">
                            {project.title[lang]}
                        </Link>
                    </Card.Title>
                    <Card.Text className="flex-grow-1">{project.summary[lang]}</Card.Text>
                    <ProjectLinks project={project} compact />
                </Card.Body>
            </Card>
        </Reveal>
    );
}

export default ProjectCard;
