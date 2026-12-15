import { useTranslation } from "react-i18next";
import { TLanguage } from "@/content/types";

/** Current language, always "vi" or "en" */
export const useLanguage = (): TLanguage => {
    const { i18n } = useTranslation();
    return i18n.resolvedLanguage === "vi" ? "vi" : "en";
}
