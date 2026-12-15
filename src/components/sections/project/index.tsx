import { Col, Row, Button } from "react-bootstrap"
import ProjectCard from "./project.card";
import { useProjects } from "@/api/stores";
import { useLanguage } from "@/hooks/useLanguage";
import { Trans, useTranslation } from "react-i18next";
import { useMemo, useState } from "react";
import { BsSearch } from "react-icons/bs";
import { IProject } from "@/content/types";
import { toSearchText } from "helpers/search.text";
import "./project.scss"

// Both languages, so "ban sach" also works on the English page
const searchTextOf = ({ title, summary, type, techStack }: IProject) =>
    toSearchText([title, summary, type].flatMap(text => [text.vi, text.en]).concat(techStack).join(" "));

const Project = () => {
    const { t } = useTranslation();
    const lang = useLanguage();
    const { projects } = useProjects();
    // Danh sách loại dự án, không trùng nhau, theo thứ tự của dự án
    const categories = useMemo(() => [...new Map(projects.map(project => [project.type.en, project.type])).values()], [projects]);
    const searchTexts = useMemo(() => new Map(projects.map(project => [project.slug, searchTextOf(project)])), [projects]);
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

    const [keyword, setKeyword] = useState("");

    // Lọc theo loại đã chọn và từ khoá: dự án phải có đủ các từ
    const words = toSearchText(keyword).split(/\s+/).filter(Boolean);
    const filteredProjects = projects.filter(project =>
        (!selectedCategory || project.type.en === selectedCategory)
        && words.every(word => searchTexts.get(project.slug)!.includes(word))
    );

    return (
        <>
            <Row>
                <Col xs={12}>
                    <h3 className="text-center">
                        <Trans i18nKey="project.title" components={{ hl: <span className="brand-red" /> }} />
                    </h3>
                    <h6 className="mb-2 text-center mb-md-5">{t("project.subtitle")}</h6>
                </Col>
            </Row>

            <Row className="mb-3 gy-3 align-items-center">
                <Col xs={12} lg={4} className="order-lg-2">
                    <label className="project-search">
                        <BsSearch aria-hidden="true" />
                        <input
                            type="search"
                            className="form-control"
                            value={keyword}
                            onChange={event => setKeyword(event.target.value)}
                            placeholder={t("project.search")}
                            aria-label={t("project.search")}
                        />
                    </label>
                </Col>
                <Col xs={12} lg={8} className="gap-2 overflow-auto d-flex flex-nowrap horizontal-scroll">
                    <Button
                        className="custom-btn"
                        variant={selectedCategory === null ? "primary" : "outline-primary"}
                        onClick={() => setSelectedCategory(null)}
                    >
                        {t("project.all")}
                    </Button>
                    {categories.map(category => (
                        <Button
                            key={category.en}
                            className="custom-btn"
                            variant={selectedCategory === category.en ? "primary" : "outline-primary"}
                            onClick={() => setSelectedCategory(category.en)}
                        >
                            {category[lang]}
                        </Button>
                    ))}
                </Col>
            </Row>
            <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
                {filteredProjects.map(project => (
                    <Col md={6} lg={4} className="project-card" key={project.slug}>
                        <ProjectCard project={project} />
                    </Col>
                ))}
            </Row>
            <p className="project-empty" role="status">
                {filteredProjects.length === 0 && t("project.empty")}
            </p>
        </>
    )
}

export default Project;
