import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

// Appears once the reader is well down a page and starts heading back up.
const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const delta = y - lastY;
      if (y < window.innerHeight * 1.2) setVisible(false);
      else if (delta < -8) setVisible(true);
      else if (delta > 8) setVisible(false);
      if (Math.abs(delta) > 8) lastY = y;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  const scrollUp = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" });
    // The button hides once at the top, so hand keyboard focus to the logo.
    document
      .querySelector<HTMLElement>(".site-header a")
      ?.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      className={`back-to-top${visible ? " is-visible" : ""}`}
      onClick={scrollUp}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
    >
      <ArrowUp size={18} />
    </button>
  );
};

export default BackToTop;
