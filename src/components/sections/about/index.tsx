import { Col, Row } from "react-bootstrap";
import AnimationLottie from "components/share/animation-lottie";
import Divider from "components/sections/divider";
import Contact from "components/sections/contact";
import Education from "components/sections/education";
import Hobby from "components/sections/hobby";
import Reveal from "components/share/reveal";
import { Trans, useTranslation } from "react-i18next";

const loadAnimation = () => import('assets/lottie/coding.json');
const highlight = { hl: <b className="text-pink-100" /> };

const About = () => {
    const { t } = useTranslation();

    return (
        <>
            <Row>
                <Col md={6} xs={12}>
                    <h3 className="mb-4 text-center mb-md-5">
                        <Trans i18nKey="about.title" components={{ hl: <span className="brand-red" /> }} />
                    </h3>
                    <p><Trans i18nKey="about.intro" components={highlight} /></p>
                    <p>{t("about.job")}</p>
                    <p><Trans i18nKey="about.work" components={highlight} /></p>
                    <p><Trans i18nKey="about.tma" components={highlight} /></p>
                    <p>{t("about.free")}</p>
                    <div className="mt-4">
                        <p className="mb-1 text-center brand-red">"Pursuing Your Dreams Is How You Become Homeless ~.~"</p>
                        <p className="text-center brand-red">--Jimmy O Yang</p>
                    </div>
                </Col >
                <Col md={6} xs={12} className="d-flex align-items-center justify-content-center">
                    <AnimationLottie width="80%" load={loadAnimation} />
                </Col>
            </Row>

            <Reveal><Education /></Reveal>
            <Divider />
            <Reveal><Hobby /></Reveal>
            <Divider />
            <Reveal><Contact /></Reveal>
        </>
    )
}

export default About;
