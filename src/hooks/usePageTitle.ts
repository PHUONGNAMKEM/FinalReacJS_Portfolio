import { useEffect } from "react";

/** Title of the browser tab while this page is open */
export const usePageTitle = (title?: string) => {
    useEffect(() => {
        if (!title) return;
        const previous = document.title;
        document.title = `${title} | iFanIT-PhuongNam`;
        return () => { document.title = previous; };
    }, [title]);
};
