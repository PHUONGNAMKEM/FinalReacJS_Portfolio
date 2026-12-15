import { PointerEvent, ReactNode, useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import "./drag-marquee.scss";

interface IProps {
    children: ReactNode;
    /** Pixels per second when nobody touches it */
    speed?: number;
}

const DRAG_THRESHOLD = 6; // px, so a click is not a drag
const INERTIA = 450; // ms, how slowly it goes back to the normal speed
const MAX_VELOCITY = 4000; // px/s

/**
 * A row that runs by itself and can be dragged with the mouse or a finger.
 * The content is shown twice, and one copy must be wider than the screen.
 */
const DragMarquee = ({ children, speed = 80 }: IProps) => {
    const reducedMotion = useReducedMotion();
    const rootRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    // Changes on every frame, so it stays out of React state
    const motion = useRef({ x: 0, velocity: 0, pointerId: -1, dragging: false, hover: false, startX: 0, lastX: 0, lastTime: 0 });

    useEffect(() => {
        const root = rootRef.current;
        const track = trackRef.current;
        if (!root || !track) return;

        const state = motion.current;
        let frame = 0;
        let last = 0;
        let width = 0; // one copy of the content

        const tick = (now: number) => {
            const dt = Math.max(0, Math.min(now - last, 50));
            last = now;

            if (state.pointerId === -1) {
                const target = reducedMotion ? 0 : -speed * (state.hover ? 0.35 : 1);
                // the drag speed slowly becomes the normal speed
                state.velocity = reducedMotion ? 0 : target + (state.velocity - target) * Math.exp(-dt / INERTIA);
                state.x += state.velocity * dt / 1000;
            }

            if (width) state.x = ((state.x % width) - width) % width;
            track.style.transform = `translate3d(${state.x}px, 0, 0)`;
            frame = requestAnimationFrame(tick);
        };

        // Only run while the row is on the screen
        const observer = new IntersectionObserver(([entry]) => {
            cancelAnimationFrame(frame);
            if (!entry.isIntersecting) return;
            last = performance.now();
            frame = requestAnimationFrame(tick);
        });
        observer.observe(root);
        const sizeObserver = new ResizeObserver(() => { width = track.offsetWidth / 2; });
        sizeObserver.observe(track);

        return () => {
            observer.disconnect();
            sizeObserver.disconnect();
            cancelAnimationFrame(frame);
        };
    }, [reducedMotion, speed]);

    const onPointerDown = (event: PointerEvent) => {
        if (event.button !== 0 || motion.current.pointerId !== -1) return;
        Object.assign(motion.current, {
            pointerId: event.pointerId, dragging: false, velocity: 0,
            startX: event.clientX, lastX: event.clientX, lastTime: event.timeStamp,
        });
    };

    const onPointerMove = (event: PointerEvent) => {
        const state = motion.current;
        if (event.pointerId !== state.pointerId) return;

        if (!state.dragging) {
            if (Math.abs(event.clientX - state.startX) < DRAG_THRESHOLD) return;
            state.dragging = true;
            rootRef.current?.setPointerCapture(event.pointerId);
            rootRef.current?.classList.add("is-dragging");
        }

        const distance = event.clientX - state.lastX;
        const time = Math.max(event.timeStamp - state.lastTime, 1);
        const velocity = Math.max(-MAX_VELOCITY, Math.min(MAX_VELOCITY, distance / time * 1000));
        state.x += distance;
        state.velocity = state.velocity * 0.6 + velocity * 0.4;
        state.lastX = event.clientX;
        state.lastTime = event.timeStamp;
    };

    // pointercancel also comes here: the browser took the finger for a vertical scroll
    const onPointerEnd = (event: PointerEvent) => {
        const state = motion.current;
        if (event.pointerId !== state.pointerId) return;
        if (event.timeStamp - state.lastTime > 100) state.velocity = 0; // it stopped before the release
        state.pointerId = -1;
        state.dragging = false;
        rootRef.current?.classList.remove("is-dragging");
    };

    return (
        <div
            ref={rootRef}
            className="drag-marquee"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerEnd}
            onPointerCancel={onPointerEnd}
            onPointerEnter={event => { motion.current.hover = event.pointerType === "mouse"; }}
            onPointerLeave={event => {
                motion.current.hover = false;
                // left with the button down, before it became a drag
                if (!motion.current.dragging) onPointerEnd(event);
            }}
            onDragStart={event => event.preventDefault()}
        >
            <div ref={trackRef} className="drag-marquee-track">
                <div className="drag-marquee-group">{children}</div>
                <div className="drag-marquee-group" aria-hidden="true">{children}</div>
            </div>
        </div>
    );
};

export default DragMarquee;
