import { ReactNode, useRef } from "react";
import { useInView } from "@/hooks/useInView";
import "./reveal.scss";

interface IProps {
    children: ReactNode;
    className?: string;
}

/** Content that fades in and moves up the first time it enters the screen */
const Reveal = ({ children, className = "" }: IProps) => {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, "0px 0px -8% 0px");

    return (
        <div ref={ref} className={`reveal ${inView ? "is-visible" : ""} ${className}`}>
            {children}
        </div>
    );
};

export default Reveal;
