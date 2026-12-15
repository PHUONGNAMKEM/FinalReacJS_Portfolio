import { RefObject, useEffect, useState } from "react";

/** True once the element has been close to the screen */
export const useInView = (ref: RefObject<Element>, rootMargin = "0px") => {
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const element = ref.current;
        if (!element || inView) return;
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) setInView(true); },
            { rootMargin },
        );
        observer.observe(element);
        return () => observer.disconnect();
    }, [ref, rootMargin, inView]);

    return inView;
};
