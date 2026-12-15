import { IconType } from "react-icons";
import { FaBookOpen, FaGamepad, FaHeadphones, FaLanguage, FaPenNib, FaVideo } from "react-icons/fa6";
import { Localized } from "./types";

interface IHobby {
    icon: IconType;
    title: Localized;
    text: Localized;
}

export const HOBBIES: IHobby[] = [
    {
        icon: FaPenNib,
        title: { vi: "Thiết kế UI", en: "UI design" },
        text: { vi: "Mình thích những màn hình đẹp và dễ dùng.", en: "I like screens that look good and are easy to use." },
    },
    {
        icon: FaGamepad,
        title: { vi: "Chơi game", en: "Games" },
        text: { vi: "Mình chơi game, và cũng tự làm một game mê cung nhỏ.", en: "I play games, and I made a small maze game too." },
    },
    {
        icon: FaHeadphones,
        title: { vi: "Nghe nhạc", en: "Music" },
        text: { vi: "Một cách nghỉ ngơi đơn giản.", en: "A simple way to relax." },
    },
    {
        icon: FaVideo,
        title: { vi: "Làm video", en: "Making videos" },
        text: { vi: "Mình có kênh YouTube và TikTok.", en: "I have a YouTube and a TikTok channel." },
    },
    {
        icon: FaBookOpen,
        title: { vi: "Đọc sách", en: "Reading" },
        text: { vi: "Đọc một chút sau giờ làm.", en: "A few pages after work." },
    },
    {
        icon: FaLanguage,
        title: { vi: "Học tiếng Anh", en: "Learning English" },
        text: { vi: "Chủ yếu học qua video YouTube.", en: "Mostly with YouTube videos." },
    },
]
