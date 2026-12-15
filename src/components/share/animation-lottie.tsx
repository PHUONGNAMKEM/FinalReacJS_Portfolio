import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const Lottie = lazy(() => import("lottie-react"));

interface IProps {
  /** Loads the animation file only when it is needed */
  load: () => Promise<{ default: unknown }>;
  width?: string;
  /** Width / height of the animation, keeps its place before it is loaded */
  ratio?: number;
}

const AnimationLottie = ({ load, width = "95%", ratio = 1 }: IProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, "300px");
  const reducedMotion = useReducedMotion();
  const [data, setData] = useState<unknown>(null);

  useEffect(() => {
    if (!inView) return;
    let active = true;
    load().then(file => { if (active) setData(file.default); });
    return () => { active = false; };
  }, [inView, load]);

  return (
    <div ref={ref} style={{ width, aspectRatio: ratio }} aria-hidden="true">
      {data !== null &&
        <Suspense fallback={null}>
          {/* less motion: one still picture from the middle of the animation */}
          <Lottie
            key={String(reducedMotion)}
            animationData={data}
            loop={!reducedMotion}
            autoplay={!reducedMotion}
            initialSegment={reducedMotion ? [60, 61] : undefined}
          />
        </Suspense>
      }
    </div>
  );
};

export default AnimationLottie;
