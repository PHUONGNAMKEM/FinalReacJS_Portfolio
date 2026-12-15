import { Col, Container, Row } from "react-bootstrap";
import HeroLeft from "components/sections/hero/hero.left";
import HeroRight from "components/sections/hero/hero.right";
import { MdFileDownload } from "react-icons/md";
import bg from "assets/section.svg";
import Introduction from "components/sections/introduction";
import ResizeButton from "components/sections/resize.button";
import { useTranslation } from "react-i18next";
import Divider from "components/sections/divider";
import Experience from "components/sections/experience";
import Skill from "components/sections/skill";
import Project from "components/sections/project";
import Hobby from "components/sections/hobby";
import Contact from "components/sections/contact";
import CustomSections from "components/sections/custom";
import { SITE } from "@/content/site";
import { openInNewTab } from "helpers/open.tab";
import Reveal from "components/share/reveal";
import { useRef } from "react";

const HomePage = () => {
  const { t } = useTranslation();

  const skillRef = useRef<HTMLElement>(null);
  const scrollToSkillSection = () => {
    skillRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="homepage-screen">
      <div
        style={{
          backgroundImage: `url(${bg})`,
          width: "100%",
          height: 500,
          position: "absolute",
          top: 0,
          backgroundRepeat: "no-repeat",
          zIndex: 0,
        }}
      ></div>
      <section className="mt-2 mt-md-7">
        <Container style={{ position: "relative" }}>
          <Row>
            <Col className="d-none d-md-block" md={6}>
              <HeroLeft scrollToSkillSection={scrollToSkillSection} />
            </Col>
            <Col md={6}>
              <HeroRight />
            </Col>
            <Col
              xs={12}
              className="mt-4 d-md-none d-flex justify-content-center"
            >
              <ResizeButton
                btnText={t("heroSection.cv")}
                btnIcons={<MdFileDownload />}
                onClick={() => openInNewTab(SITE.CV_URL)}
              />
            </Col>
          </Row>
        </Container>
      </section>
      <section>
        <Container>
          <Reveal><Introduction /></Reveal>
        </Container>
      </section>
      <Divider />
      <section className="pt-5">
        <Container>
          <Project />
        </Container>
      </section>
      <Divider />

      <section>
        <Container>
          <Experience />
        </Container>
      </section>
      <Divider />
      <section ref={skillRef} className="scroll-target">
        <Container>
          <Skill />
        </Container>
      </section>
      <Divider />
      <section>
        <Container>
          <Reveal><Hobby /></Reveal>
          <CustomSections />
          <Reveal><Contact /></Reveal>
        </Container>
      </section>
    </div>
  );
};

export default HomePage;
