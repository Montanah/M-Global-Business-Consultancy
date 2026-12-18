import type { CSSProperties, ReactNode } from "react";

// Marks content for the scroll reveal in MotionLayer. The markup renders
// fully visible, so prerendered pages read the same with JavaScript off.
const Reveal = ({
  children,
  className = "",
  delay = 0,
  variant = "up",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: "up" | "fade" | "zoom" | "left" | "right";
}) => (
  <div
    className={className || undefined}
    data-reveal={variant}
    style={
      delay
        ? ({ "--reveal-delay": `${Math.round(delay * 1000)}ms` } as CSSProperties)
        : undefined
    }
  >
    {children}
  </div>
);

export default Reveal;
