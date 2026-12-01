import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { SplitText } from "gsap/SplitText";

interface SplitTarget extends HTMLElement {
  anim?: gsap.core.Animation;
  split?: SplitText;
}

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

const targets: SplitTarget[] = [];

export function clearSplitText() {
  targets.forEach((target) => {
    target.anim?.kill();
    target.split?.revert();
    delete target.anim;
    delete target.split;
  });
  targets.length = 0;
}

export default function setSplitText() {
  clearSplitText();
  ScrollTrigger.config({ ignoreMobileResize: true });

  if (
    window.innerWidth < 900 ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const paras = document.querySelectorAll<SplitTarget>(".para");
  const titles = document.querySelectorAll<SplitTarget>(".title");
  const triggerStart = window.innerWidth <= 1024 ? "top 60%" : "20% 60%";
  const toggleActions = "play pause resume reverse";

  paras.forEach((para) => {
    para.classList.add("visible");
    const split = new SplitText(para, {
      type: "lines,words",
      linesClass: "split-line",
    });
    const anim = gsap.fromTo(
      split.words,
      { autoAlpha: 0, y: 80 },
      {
        autoAlpha: 1,
        scrollTrigger: {
          trigger: para.parentElement?.parentElement,
          toggleActions,
          start: triggerStart,
        },
        duration: 1,
        ease: "power3.out",
        y: 0,
        stagger: 0.02,
      }
    );
    targets.push(Object.assign(para, { split, anim }));
  });

  titles.forEach((title) => {
    const split = new SplitText(title, {
      type: "chars,lines",
      linesClass: "split-line",
    });
    const anim = gsap.fromTo(
      split.chars,
      { autoAlpha: 0, y: 80, rotate: 10 },
      {
        autoAlpha: 1,
        scrollTrigger: {
          trigger: title.parentElement?.parentElement,
          toggleActions,
          start: triggerStart,
        },
        duration: 0.8,
        ease: "power2.inOut",
        y: 0,
        rotate: 0,
        stagger: 0.03,
      }
    );
    targets.push(Object.assign(title, { split, anim }));
  });
}
