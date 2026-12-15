import { Col, Row } from 'react-bootstrap';
import Tilt from "react-parallax-tilt";
import oldPhoto from "assets/avt.png";
import Photo from "components/share/photo";
import { ABOUT_PHOTOS } from "@/content/site";
import './introduction.scss';
import { Trans, useTranslation } from 'react-i18next';

const highlight = { hl: <b className='text-pink-100' /> };
const photos = [...ABOUT_PHOTOS, oldPhoto];

const Introduction = () => {
    const { t } = useTranslation();

    return (
        <section className='my-5 introduction-section my-md-7' style={{ position: "relative" }}>
            <Row className="align-items-center gy-4">
                <Col xs={12} md={8}>
                    <h2 className='mb-4 text-center text-md-start'>
                        <Trans i18nKey="introSection.title" components={{ hl: <span className='text-pink-100' /> }} />
                    </h2>
                    <p><Trans i18nKey="about.intro" components={highlight} /></p>
                    <p><Trans i18nKey="about.work" components={highlight} /></p>
                </Col>
                <Col xs={12} md={4}>
                    <Tilt className="about-photo" tiltMaxAngleX={10} tiltMaxAngleY={10} transitionSpeed={800}>
                        <Photo sources={photos} alt={t("introSection.photoAlt")} />
                    </Tilt>
                </Col>
            </Row>
            <div className="about-container d-none d-xl-flex" aria-hidden="true">
                <span className="about-label">{t("introSection.about")}</span>
                <span className="vertical-line"></span>
            </div>
        </section >
    )
}

export default Introduction;
