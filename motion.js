const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
const compact = window.matchMedia("(max-width: 720px)");
const hero = document.querySelector(".hero");
const microphonePanel = hero.querySelector(".hero-art");
const activeReveals = new Map();
const easing = "cubic-bezier(.22, 1, .36, 1)";

function reveal(element, distance, duration, delay) {
  if (motion.matches || typeof element.animate !== "function" || element.matches(":focus-within")) {
    return;
  }

  const animation = element.animate(
    [
      { opacity: 0, transform: `translateY(${distance}px)` },
      { opacity: 1, transform: "translateY(0)" },
    ],
    { duration, delay, easing, fill: "backwards" },
  );

  activeReveals.set(element, animation);
  const remove = () => activeReveals.delete(element);
  animation.addEventListener("finish", remove, { once: true });
  animation.addEventListener("cancel", remove, { once: true });
}

hero.querySelectorAll("[data-intro]").forEach((element, index) => {
  const panel = element.classList.contains("hero-mic");
  reveal(element, panel ? 30 : 20, panel ? 760 : 630, 55 + index * 64);
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    let delay = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;

      observer.unobserve(entry.target);
      reveal(entry.target, compact.matches ? 14 : 22, 620, delay);
      delay = Math.min(delay + 65, 195);
    }
  }, { threshold: 0.1 });

  document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
}

document.addEventListener("focusin", (event) => {
  const element = event.target.closest("[data-intro], [data-reveal]");
  activeReveals.get(element)?.cancel();
});

const clamp = (value) => Math.min(1, Math.max(0, value));
let frame;

function updateScrollMotion() {
  frame = undefined;

  const heroBounds = hero.getBoundingClientRect();
  const panelBounds = microphonePanel.getBoundingClientRect();
  const mobile = compact.matches;
  const textProgress = clamp(-heroBounds.top / heroBounds.height);
  const panelStart = mobile ? window.innerHeight * 0.52 : 0;
  const micProgress = clamp((panelStart - panelBounds.top) / (panelBounds.height + panelStart));

  hero.style.setProperty("--hero-text-y", `${textProgress * (mobile ? 0 : 32)}px`);
  hero.style.setProperty("--mic-y", `${micProgress * (mobile ? 16 : 57)}px`);
  hero.style.setProperty("--mic-angle", `${micProgress * (mobile ? -2 : -7)}deg`);
  hero.style.setProperty("--mic-scale", 1 + micProgress * (mobile ? 0.02 : 0.08));
}

function requestScrollMotion() {
  if (!motion.matches && frame === undefined) {
    frame = window.requestAnimationFrame(updateScrollMotion);
  }
}

function updateMotionPreference() {
  if (!motion.matches) {
    window.addEventListener("scroll", requestScrollMotion, { passive: true });
    requestScrollMotion();
    return;
  }

  window.removeEventListener("scroll", requestScrollMotion);
  if (frame !== undefined) window.cancelAnimationFrame(frame);
  frame = undefined;
  for (const property of ["--hero-text-y", "--mic-y", "--mic-angle", "--mic-scale"]) {
    hero.style.removeProperty(property);
  }
  for (const animation of activeReveals.values()) {
    animation.cancel();
  }
}

motion.addEventListener("change", updateMotionPreference);
window.addEventListener("resize", requestScrollMotion);
window.addEventListener("pageshow", requestScrollMotion);
updateMotionPreference();
