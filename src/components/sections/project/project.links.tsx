import { Button } from "react-bootstrap";
import { BsGithub } from "react-icons/bs";
import { CgWebsite } from "react-icons/cg";
import { useTranslation } from "react-i18next";
import { IProject } from "@/content/types";

interface IProps {
    project: IProject;
    /** Card: one GitHub button. Detail page: one for each repository */
    compact?: boolean;
}

const ProjectLinks = ({ project, compact = false }: IProps) => {
    const { t } = useTranslation();
    const repos = compact ? project.github.slice(0, 1) : project.github;

    return (
        <div className="project-links">
            {project.demoDisabled
                ? <Button variant="secondary" disabled>
                    <CgWebsite /> {t("project.demoDown")}
                </Button>
                : project.demoLink && <Button variant="primary" href={project.demoLink} target="_blank" rel="noopener noreferrer">
                    <CgWebsite /> Demo
                </Button>
            }
            {repos.map(repo => (
                <Button
                    key={repo.url}
                    variant="outline-primary"
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <BsGithub /> {repos.length === 1 ? "GitHub" : `GitHub ${repo.label}`}
                </Button>
            ))}
        </div>
    )
}

export default ProjectLinks;
