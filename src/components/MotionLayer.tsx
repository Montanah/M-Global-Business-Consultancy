import { useEffect } from "react";

/*
 * Site-wide motion, applied as progressive enhancement on top of the
 * prerendered HTML. Without JavaScript, or with reduced motion requested,
 * every element stays exactly where and how the server rendered it.
 *
 * - Scroll reveals that replay in both directions: content scrolled back
 *   into view from above settles downwards, content from below rises up.
 * - Scroll-linked parallax on the hero and portrait photography.
 * - Pointer effects (spotlight, tilt, magnetic buttons) on fine pointers.
 * - Count-up figures in the impact panel.
 */

// Elements revealed without needing <Reveal> in their page's markup.
const AUTO_REVEAL: Array<[selector: string, variant: string]> = [
  [".client-wordmarks > a", "up"],
  [".project-card", "up"],
  [".portfolio-more", "fade"],
  [".design-work > *", "up"],
  [".team-photo", "zoom"],
  [".project-page img.shadow-2xl", "zoom"],
  [".project-page .prose > *", "up"],
  [".footer-top > *", "up"],
];

type Parallax = {
  selector: string;
  // Share of scroll distance the element lags behind by (0.2 = 20%).
  speed: number;
  // Fade out as the element scrolls away from its starting position.
  fade?: boolean;
  // Largest shift, as a share of the element's height.
  max?: number;
};

const PARALLAX: Parallax[] = [
  { selector: ".hero-copy", speed: 0.18, fade: true },
  { selector: ".orbital-visual", speed: 0.32 },
  { selector: ".inner-hero .site-container", speed: 0.16, fade: true },
  { selector: ".team-photo img", speed: -0.06, max: 0.06 },
];

const SPOTLIGHT =
  ".service-item, .process-step, .value-card, .impact-panel, .studio-note";
const TILT = ".project-visual";
const MAGNETIC = ".button-brand, .header-cta";
const COUNT_UP = ".impact-stats strong";

const STAGGER_MS = 85;
const MAX_STAGGER_STEPS = 5;

const MotionLayer = () => {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    const tracked = new WeakSet<Element>();
    const viewportHeight = () => window.innerHeight;

    /* ---------- Reveals ---------- */

    // Shown once an element is a little way into the viewport…
    const enterObserver = new IntersectionObserver(
      (entries) => {
        const entering = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => entry.target as HTMLElement)
          .filter((el) => !el.hasAttribute("data-inview"));
        entering.sort((a, b) => {
          const ra = a.getBoundingClientRect();
          const rb = b.getBoundingClientRect();
          return ra.top - rb.top || ra.left - rb.left;
        });
        entering.forEach((el, index) => {
          const step = Math.min(index, MAX_STAGGER_STEPS);
          el.style.setProperty("--reveal-stagger", `${step * STAGGER_MS}ms`);
          el.setAttribute("data-inview", "");
        });
      },
      { rootMargin: "-4% 0px -9% 0px" },
    );
    // …and hidden again only once it is entirely out of sight, remembering
    // which edge it left by so it returns from the same side.
    const leaveObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.dataset.from =
          entry.boundingClientRect.top < 0 ? "above" : "below";
        el.style.removeProperty("--reveal-stagger");
        el.removeAttribute("data-inview");
      }
    });

    /* ---------- Parallax ---------- */

    type ParallaxItem = { el: HTMLElement; config: Parallax; base: number };
    const parallaxItems: ParallaxItem[] = [];
    let parallaxFrame = 0;

    const pageTop = (el: HTMLElement) => {
      // Measure without our own transform skewing the result.
      const previous = el.style.transform;
      el.style.transform = "";
      const rect = el.getBoundingClientRect();
      el.style.transform = previous;
      return { center: rect.top + window.scrollY + rect.height / 2, height: rect.height };
    };

    const measureParallax = (item: ParallaxItem) => {
      const { center } = pageTop(item.el);
      // Elements visible on load stay put at the top of the page and drift
      // from there; the rest are at rest when centred in the viewport.
      item.base = center < viewportHeight() ? center - viewportHeight() / 2 : 0;
    };

    const renderParallax = () => {
      parallaxFrame = 0;
      const vh = viewportHeight();
      for (const item of parallaxItems) {
        if (!item.el.isConnected) continue;
        const rect = item.el.getBoundingClientRect();
        if (rect.bottom < -vh || rect.top > vh * 2) continue;
        const current = parseFloat(item.el.dataset.parallaxShift ?? "0");
        const centre = rect.top - current + rect.height / 2 - vh / 2;
        const travelled = item.base - centre;
        let shift = travelled * item.config.speed;
        if (item.config.max != null) {
          const limit = rect.height * item.config.max;
          shift = Math.max(-limit, Math.min(limit, shift));
        }
        item.el.dataset.parallaxShift = shift.toFixed(2);
        item.el.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0)`;
        if (item.config.fade) {
          const progress = Math.max(0, travelled) / (rect.height * 0.9);
          item.el.style.opacity = String(Math.max(0, 1 - progress).toFixed(3));
        }
      }
    };
    const scheduleParallax = () => {
      if (!parallaxFrame) parallaxFrame = requestAnimationFrame(renderParallax);
    };

    /* ---------- Count-up figures ---------- */

    const countObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          countObserver.unobserve(el);
          const match = (el.textContent ?? "").match(/^(\d+)(.*)$/);
          if (!match) continue;
          const target = Number(match[1]);
          const suffix = match[2];
          const start = performance.now();
          const duration = 1400;
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = `${Math.round(target * eased)}${suffix}`;
            if (t < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.6 },
    );

    /* ---------- Discovering elements ---------- */

    const scan = (initial = false) => {
      for (const [selector, variant] of AUTO_REVEAL) {
        document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
          if (!el.dataset.reveal) el.dataset.reveal = variant;
        });
      }
      const vh = viewportHeight();
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        if (tracked.has(el)) return;
        tracked.add(el);
        // On first paint, anything already on screen stays visible so the
        // prerendered page never flashes empty.
        if (initial) {
          const rect = el.getBoundingClientRect();
          if (rect.top < vh && rect.bottom > 0) el.setAttribute("data-inview", "");
          else el.dataset.from = rect.top < 0 ? "above" : "below";
        }
        enterObserver.observe(el);
        leaveObserver.observe(el);
      });
      for (const config of PARALLAX) {
        document.querySelectorAll<HTMLElement>(config.selector).forEach((el) => {
          if (tracked.has(el)) return;
          tracked.add(el);
          const item = { el, config, base: 0 };
          measureParallax(item);
          parallaxItems.push(item);
        });
      }
      for (let i = parallaxItems.length - 1; i >= 0; i--) {
        if (!parallaxItems[i].el.isConnected) parallaxItems.splice(i, 1);
      }
      document.querySelectorAll<HTMLElement>(COUNT_UP).forEach((el) => {
        if (tracked.has(el)) return;
        tracked.add(el);
        countObserver.observe(el);
      });
      scheduleParallax();
    };

    scan(true);
    // Let the browser commit the "already visible" marks before the hidden
    // state starts applying to everything else.
    requestAnimationFrame(() => root.classList.add("motion-ready"));

    // Lazy routes, tab switches and "view all" add elements after load.
    let scanFrame = 0;
    const mutationObserver = new MutationObserver(() => {
      if (!scanFrame)
        scanFrame = requestAnimationFrame(() => {
          scanFrame = 0;
          scan();
        });
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    const onResize = () => {
      parallaxItems.forEach(measureParallax);
      scheduleParallax();
    };
    window.addEventListener("scroll", scheduleParallax, { passive: true });
    window.addEventListener("resize", onResize);

    /* ---------- Pointer effects ---------- */

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let tilted: HTMLElement | null = null;
    let magnet: HTMLElement | null = null;

    const releaseTilt = () => {
      if (!tilted) return;
      tilted.style.removeProperty("--tilt-x");
      tilted.style.removeProperty("--tilt-y");
      tilted.removeAttribute("data-tilting");
      tilted = null;
    };
    const releaseMagnet = () => {
      if (!magnet) return;
      magnet.style.removeProperty("translate");
      magnet = null;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!finePointer.matches || event.pointerType !== "mouse") return;
      const target = event.target as Element | null;
      if (!target?.closest) return;

      const spot = target.closest<HTMLElement>(SPOTLIGHT);
      if (spot) {
        const rect = spot.getBoundingClientRect();
        spot.style.setProperty("--mx", `${event.clientX - rect.left}px`);
        spot.style.setProperty("--my", `${event.clientY - rect.top}px`);
      }

      const tilt = target.closest<HTMLElement>(TILT);
      if (tilt !== tilted) releaseTilt();
      if (tilt) {
        const rect = tilt.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        tilt.style.setProperty("--tilt-x", `${(-y * 5).toFixed(2)}deg`);
        tilt.style.setProperty("--tilt-y", `${(x * 7).toFixed(2)}deg`);
        tilt.setAttribute("data-tilting", "");
        tilted = tilt;
      }

      const pull = target.closest<HTMLElement>(MAGNETIC);
      if (pull !== magnet) releaseMagnet();
      if (pull) {
        const rect = pull.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        pull.style.translate = `${(dx * 0.22).toFixed(1)}px ${(dy * 0.3).toFixed(1)}px`;
        magnet = pull;
      }
    };
    const onPointerLeave = () => {
      releaseTilt();
      releaseMagnet();
    };
    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);

    return () => {
      enterObserver.disconnect();
      leaveObserver.disconnect();
      countObserver.disconnect();
      mutationObserver.disconnect();
      cancelAnimationFrame(parallaxFrame);
      cancelAnimationFrame(scanFrame);
      window.removeEventListener("scroll", scheduleParallax);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      root.classList.remove("motion-ready");
    };
  }, []);

  return null;
};

export default MotionLayer;
