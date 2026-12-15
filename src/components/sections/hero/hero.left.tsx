import Typewriter from "typewriter-effect";
import SocialMedia from "components/sections/social.media";
import { useTranslation } from "react-i18next";
import './hero.scss';
import ResizeButton from "components/sections/resize.button";
import { SITE } from '@/content/site';
import { openInNewTab } from 'helpers/open.tab';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { MdFileDownload } from "react-icons/md";
import { AiFillFire } from "react-icons/ai";
import { AiFillHeart } from "react-icons/ai";


interface IProps {
    scrollToSkillSection: () => void;
}

const HeroLeft = (props: IProps) => {

    const { t } = useTranslation();
    const reducedMotion = useReducedMotion();

    return (
        <div className='hero-left'>
            <h3>
                Hi There!{" "}
                <span className="wave" role="img" aria-labelledby="wave">
                    👋🏻
                </span>
            </h3>
            <h3 style={{ paddingTop: 10, paddingBottom: 5 }}>
                I'M &nbsp;
                <strong className="brand-red">{t("appHeader.brand")}</strong>
            </h3>
            {reducedMotion
                ? <span className="brand-green">Software Engineer</span>
                : <Typewriter
                    options={{
                        strings: [
                            "Software Engineer",
                            "FrontEnd Developer",
                            "MERN Stack Developer",
                            "Open Source Contributor",
                        ],
                        autoStart: true,
                        loop: true,
                        deleteSpeed: 50,
                        wrapperClassName: "brand-green"
                    }}
                />
            }
            <div
                className="mt-3 mb-2 mt-md-6 mb-md-5"
            >
                <SocialMedia />
            </div>
            <div className="flex-wrap gap-3 gap-xl-4 d-md-flex">
                <ResizeButton onClick={props.scrollToSkillSection}
                    btnText={t("heroSection.exp")}
                    btnIcons={<AiFillFire style={{ color: "orange" }} />}
                    btnStyle={{
                        background: "unset",
                        border: "1px solid var(--border-hero-right)",
                        color: "var(--bs-body-color)"
                    }}
                />
                <ResizeButton
                    btnText={t("heroSection.eng")}
                    btnIcons={<AiFillHeart />}
                    onClick={() => openInNewTab(SITE.IELTS_URL)}
                />
                <ResizeButton
                    btnText={t("heroSection.cv")}
                    btnIcons={<MdFileDownload />}
                    onClick={() => openInNewTab(SITE.CV_URL)}
                />
            </div>

        </div>
    )
}

export default HeroLeft;