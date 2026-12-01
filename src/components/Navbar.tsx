import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import "./styles/Navbar.css";
import { navigation, profile } from "../content/profile";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);
export let smoother: ScrollSmoother | undefined;

const Navbar = () => {
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: reduceMotion ? 0 : 1.7,
      speed: reduceMotion ? 0 : 1.7,
      effects: true,
      autoResize: true,
      ignoreMobileResize: true,
    });

    smoother.scrollTop(0);
    smoother.paused(true);

    const onLinkClick = (event: Event) => {
      if (window.innerWidth <= 1024) return;
      const link = event.currentTarget as HTMLAnchorElement;
      const section = link.getAttribute("data-href");
      if (!section) return;
      event.preventDefault();
      smoother?.scrollTo(section, true, "top top");
    };
    const links = Array.from(
      document.querySelectorAll<HTMLAnchorElement>(".header ul a")
    );
    links.forEach((link) => link.addEventListener("click", onLinkClick));

    const onResize = () => ScrollSmoother.refresh(true);
    window.addEventListener("resize", onResize);

    return () => {
      links.forEach((link) => link.removeEventListener("click", onLinkClick));
      window.removeEventListener("resize", onResize);
      smoother?.kill();
      smoother = undefined;
    };
  }, []);

  return (
    <>
      <header className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          {profile.initials}
        </a>
        <a
          href={profile.linkedin}
          className="navbar-connect"
          data-cursor="disable"
          target="_blank"
          rel="noreferrer"
        >
          {profile.linkedinLabel}
        </a>
        <nav aria-label="Primary">
          <ul>
            {navigation.map((item) => (
              <li key={item.href}>
                <a data-href={item.href} href={item.href}>
                  <HoverLinks text={item.label} />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <div className="landing-circle1" aria-hidden="true"></div>
      <div className="landing-circle2" aria-hidden="true"></div>
      <div className="nav-fade" aria-hidden="true"></div>
    </>
  );
};

export default Navbar;
