import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./styles/Cursor.css";

const Cursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (
      !window.matchMedia("(pointer: fine)").matches ||
      window.innerWidth < 600
    ) {
      return;
    }
    const cursor = cursorRef.current;
    if (!cursor) return;

    const mouse = { x: 0, y: 0 };
    const position = { x: 0, y: 0 };
    let hovering = false;
    let frame = 0;
    const ease = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 1
      : 0.18;

    const onPointerMove = (event: PointerEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    };

    const animate = () => {
      if (!hovering) {
        position.x += (mouse.x - position.x) * ease;
        position.y += (mouse.y - position.y) * ease;
        gsap.set(cursor, { x: position.x, y: position.y });
      }
      frame = requestAnimationFrame(animate);
    };

    const onOver = (event: MouseEvent) => {
      const element = (event.target as Element).closest<HTMLElement>(
        "[data-cursor]"
      );
      if (!element) return;
      if (element.dataset.cursor === "icons") {
        const rect = element.getBoundingClientRect();
        cursor.classList.add("cursor-icons");
        cursor.style.setProperty("--cursorH", `${rect.height}px`);
        hovering = true;
      } else if (element.dataset.cursor === "disable") {
        cursor.classList.add("cursor-disable");
      }
    };

    const onOut = (event: MouseEvent) => {
      const element = (event.target as Element).closest<HTMLElement>(
        "[data-cursor]"
      );
      if (!element) return;
      if (element.contains(event.relatedTarget as Node | null)) return;
      cursor.classList.remove("cursor-disable", "cursor-icons");
      hovering = false;
    };

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);
    frame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
    };
  }, []);

  return <div className="cursor-main" ref={cursorRef} aria-hidden="true" />;
};

export default Cursor;
