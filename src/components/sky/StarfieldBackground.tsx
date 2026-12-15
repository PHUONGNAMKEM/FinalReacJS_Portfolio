import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { startStarfield } from "./starfield";
import type { StarfieldOptions } from "./starfield";
import "./sky.scss";

const Starfield = ({ options }: { options?: StarfieldOptions }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    // options chỉ đọc 1 lần lúc bắt đầu; muốn đổi khi đang chạy thì đổi key của component
    const optionsRef = useRef(options);

    useEffect(() => {
        if (!canvasRef.current) return;
        return startStarfield(canvasRef.current, optionsRef.current);
    }, []);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="sky"
        />
    );
};

type Props = {
    /** Chỉ hiện khi true, vd: active={theme === "navy"} */
    active?: boolean;
    options?: StarfieldOptions;
};

/** Nền trời sao phía sau toàn bộ giao diện. Gắn 1 lần ở gốc app. */
const StarfieldBackground = ({ active = true, options }: Props) => {
    if (!active) return null;
    return createPortal(<Starfield options={options} />, document.body);
};

export default StarfieldBackground;
