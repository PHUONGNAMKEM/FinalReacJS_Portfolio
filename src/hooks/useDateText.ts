import { useLanguage } from "./useLanguage";

/** "2026-12-15T…" -> "Dec 15, 2026" or "15 thg 12, 2026" */
const dateText = (date: string, lang: string) => new Intl.DateTimeFormat(lang, { dateStyle: "medium" }).format(new Date(date));

/** In the language of the visitor */
export const useDateText = () => {
    const lang = useLanguage();
    return (date: string) => dateText(date, lang);
};
