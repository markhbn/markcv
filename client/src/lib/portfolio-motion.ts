/*
 * Editorial Orbit style note:
 * Motion should feel physical and editorial: short reveal transitions, gentle
 * pointer tilt, and scroll progress that helps users understand where they are.
 * Every non-essential effect has a reduced-motion fallback.
 */

export function initPortfolioMotion(): () => void {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const root = document.documentElement;
  const cursorOrb = document.querySelector<HTMLElement>(".cursor-orb");
  const railFill = document.querySelector<HTMLElement>(".rail-fill");
  const railLabels = Array.from(
    document.querySelectorAll<HTMLElement>(".rail-label")
  );
  const sections = Array.from(
    document.querySelectorAll<HTMLElement>("[data-section]")
  );
  const reveals = Array.from(
    document.querySelectorAll<HTMLElement>("[data-reveal]")
  );
  const tilts = Array.from(
    document.querySelectorAll<HTMLElement>("[data-tilt]")
  );

  let frame = 0;

  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const element = entry.target as HTMLElement;
        const delay = Number(element.dataset.delay ?? 0) * 60;
        element.style.setProperty("--reveal-delay", `${delay}ms`);
        element.classList.add("is-visible");
        revealObserver.unobserve(element);
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -10% 0px" }
  );

  reveals.forEach(element => revealObserver.observe(element));

  const setActiveSection = (id: string) => {
    railLabels.forEach(label => {
      label.classList.toggle(
        "is-active",
        label.getAttribute("href") === `#${id}`
      );
    });
  };

  const sectionObserver = new IntersectionObserver(
    entries => {
      const visible = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible)
        setActiveSection(
          (visible.target as HTMLElement).dataset.section ?? "home"
        );
    },
    { threshold: [0.2, 0.45, 0.7], rootMargin: "-15% 0px -55% 0px" }
  );

  sections.forEach(section => sectionObserver.observe(section));

  const updateScroll = () => {
    frame = 0;
    const maxScroll = Math.max(
      document.documentElement.scrollHeight - window.innerHeight,
      1
    );
    const progress = Math.min(window.scrollY / maxScroll, 1);
    root.style.setProperty("--page-progress", `${progress}`);
    root.style.setProperty(
      "--hero-scroll",
      `${Math.min(window.scrollY / 720, 1)}`
    );
    if (railFill)
      railFill.style.transform = `scaleY(${Math.max(progress, 0.04)})`;
  };

  const onScroll = () => {
    if (!frame) frame = window.requestAnimationFrame(updateScroll);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  updateScroll();

  const onPointerMove = (event: PointerEvent) => {
    if (reducedMotion) return;
    const x = event.clientX;
    const y = event.clientY;
    if (cursorOrb) {
      cursorOrb.style.transform = `translate3d(${x - 10}px, ${y - 10}px, 0)`;
    }
  };

  window.addEventListener("pointermove", onPointerMove, { passive: true });

  const tiltCleanups = tilts.map(element => {
    if (reducedMotion) return () => undefined;

    const onMove = (event: PointerEvent) => {
      const bounds = element.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      element.style.setProperty("--tilt-x", `${y * -5}deg`);
      element.style.setProperty("--tilt-y", `${x * 7}deg`);
      element.style.setProperty("--shine-x", `${(x + 0.5) * 100}%`);
      element.style.setProperty("--shine-y", `${(y + 0.5) * 100}%`);
      element.classList.add("is-tilting");
    };

    const onLeave = () => {
      element.style.setProperty("--tilt-x", "0deg");
      element.style.setProperty("--tilt-y", "0deg");
      element.style.setProperty("--shine-x", "50%");
      element.style.setProperty("--shine-y", "50%");
      element.classList.remove("is-tilting");
    };

    element.addEventListener("pointermove", onMove);
    element.addEventListener("pointerleave", onLeave);
    return () => {
      element.removeEventListener("pointermove", onMove);
      element.removeEventListener("pointerleave", onLeave);
    };
  });

  return () => {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("pointermove", onPointerMove);
    revealObserver.disconnect();
    sectionObserver.disconnect();
    if (frame) window.cancelAnimationFrame(frame);
    tiltCleanups.forEach(cleanup => cleanup());
  };
}
