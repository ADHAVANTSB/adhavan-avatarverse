import { SplitText } from "gsap/SplitText";
import gsap from "gsap";
import { smoother } from "../Navbar";

export function initialFX() {
  document.body.style.overflowY = "auto";
  smoother?.paused(false);
  smoother?.refresh();
  document.querySelector("main")?.classList.add("main-active");
  gsap.to("body", {
    backgroundColor: "#0a0e17",
    duration: 0.5,
  });

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (reduceMotion) {
    gsap.set(
      [".landing-info-h2", ".header", ".icons-section", ".nav-fade"],
      { opacity: 1, y: 0, clearProps: "filter" }
    );
    return;
  }

  const heroTargets = [
    ".landing-info h3",
    ".landing-intro h2",
    ".landing-intro h1",
  ].filter((selector) => document.querySelector(selector));

  const playIntro = () => {
    if (heroTargets.length) {
      const landingText = new SplitText(heroTargets, {
        type: "chars,lines",
        linesClass: "split-line",
      });
      gsap.fromTo(
        landingText.chars,
        { opacity: 0, y: 80, filter: "blur(5px)" },
        {
          opacity: 1,
          duration: 0.9,
          filter: "blur(0px)",
          ease: "power3.inOut",
          y: 0,
          stagger: 0.02,
          delay: 0.15,
        }
      );
    }

    gsap.fromTo(
      ".landing-info-h2",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        duration: 0.9,
        ease: "power1.inOut",
        y: 0,
        delay: 0.45,
      }
    );
    gsap.fromTo(
      [".header", ".icons-section", ".nav-fade"],
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.9,
        ease: "power1.inOut",
        delay: 0.05,
      }
    );
  };

  // SplitText must measure after the self-hosted font has loaded. A short
  // timeout keeps the hero from staying hidden if the font request stalls.
  let introPlayed = false;
  const startIntro = () => {
    if (introPlayed) return;
    introPlayed = true;
    playIntro();
  };

  if (document.fonts.status === "loaded") {
    startIntro();
  } else {
    const fontFallback = window.setTimeout(startIntro, 900);
    document.fonts.ready
      .then(() => {
        clearTimeout(fontFallback);
        startIntro();
      })
      .catch(() => {
        clearTimeout(fontFallback);
        startIntro();
      });
  }
}
