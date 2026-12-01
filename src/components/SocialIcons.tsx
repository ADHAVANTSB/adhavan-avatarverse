import { FaEnvelope, FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { TbNotes } from "react-icons/tb";
import { useEffect } from "react";
import HoverLinks from "./HoverLinks";
import "./styles/SocialIcons.css";
import { profile, socials, type SocialId } from "../content/profile";

const icons: Record<SocialId, JSX.Element> = {
  github: <FaGithub />,
  linkedin: <FaLinkedinIn />,
  email: <FaEnvelope />,
};

const SocialIcons = () => {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const social = document.getElementById("social");
    if (!social) return;

    const items = Array.from(social.querySelectorAll("span")).flatMap((span) => {
      const link = span.querySelector<HTMLElement>("a");
      return link
        ? [{ span: span as HTMLElement, link, x: 0, y: 0, targetX: 0, targetY: 0 }]
        : [];
    });
    if (!items.length) return;

    const onMouseMove = (event: MouseEvent) => {
      items.forEach((item) => {
        const rect = item.span.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const isNear = x > 10 && x < 40 && y > 5 && y < 40;
        item.targetX = isNear ? x : rect.width / 2;
        item.targetY = isNear ? y : rect.height / 2;
      });
    };

    let frame = 0;
    const animate = () => {
      items.forEach((item) => {
        item.x += (item.targetX - item.x) * 0.1;
        item.y += (item.targetY - item.y) * 0.1;
        item.link.style.setProperty("--siLeft", `${item.x}px`);
        item.link.style.setProperty("--siTop", `${item.y}px`);
      });
      frame = requestAnimationFrame(animate);
    };

    document.addEventListener("mousemove", onMouseMove, { passive: true });
    frame = requestAnimationFrame(animate);
    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="icons-section">
      <div className="social-icons" data-cursor="icons" id="social">
        {socials.map((social) => (
          <span key={social.id}>
            <a
              href={social.href}
              target={social.id === "email" ? undefined : "_blank"}
              rel={social.id === "email" ? undefined : "noreferrer"}
              aria-label={social.label}
            >
              {icons[social.id]}
            </a>
          </span>
        ))}
      </div>
      <a
        className="resume-button"
        href={profile.resume}
        target="_blank"
        rel="noreferrer"
        aria-label="Open résumé (PDF)"
      >
        <HoverLinks text="RESUME" />
        <span>
          <TbNotes />
        </span>
      </a>
    </div>
  );
};

export default SocialIcons;
