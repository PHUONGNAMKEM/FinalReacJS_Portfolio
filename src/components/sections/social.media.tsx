import { FaFacebook } from "react-icons/fa6";
import { SiGithub, SiYoutubeshorts } from "react-icons/si";
import { FaTiktok } from "react-icons/fa";
import { SITE } from "@/content/site";

const LINKS = [
    { name: "YouTube", url: SITE.YOUTUBE_URL, icon: SiYoutubeshorts },
    { name: "TikTok", url: SITE.TIKTOK_URL, icon: FaTiktok },
    { name: "GitHub", url: SITE.GITHUB_URL, icon: SiGithub },
    { name: "Facebook", url: SITE.FACEBOOK_URL, icon: FaFacebook },
];

const SocialMedia = () => (
    <div className="my-3 d-flex social-media">
        {LINKS.map(({ name, url, icon: Icon }) => (
            <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="highlight" title={name} aria-label={name}>
                <Icon size={30} />
            </a>
        ))}
    </div>
)

export default SocialMedia;
