import { useEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./styles/WhatIDo.css";
import { capabilities } from "../content/capabilities";

type Capability = (typeof capabilities)[number];

interface CardProps {
  capability: Capability;
  showTopBorder: boolean;
  setRef: (element: HTMLDivElement | null) => void;
}

const CapabilityCard = ({ capability, showTopBorder, setRef }: CardProps) => (
  <div className="what-content what-noTouch" ref={setRef}>
    <div className="what-border1">
      <svg height="100%" aria-hidden="true">
        {showTopBorder && (
          <line
            x1="0"
            y1="0"
            x2="100%"
            y2="0"
            stroke="white"
            strokeWidth="2"
            strokeDasharray="6,6"
          />
        )}
        <line
          x1="0"
          y1="100%"
          x2="100%"
          y2="100%"
          stroke="white"
          strokeWidth="2"
          strokeDasharray="6,6"
        />
      </svg>
    </div>
    <div className="what-corner"></div>
    <div className="what-content-in">
      <h3>{capability.title}</h3>
      <h4>{capability.subtitle}</h4>
      <p>{capability.description}</p>
      <h5>Skillset &amp; tools</h5>
      <div className="what-content-flex">
        {capability.tags.map((tag) => (
          <div className="what-tags" key={tag}>
            {tag}
          </div>
        ))}
      </div>
      <div className="what-arrow"></div>
    </div>
  </div>
);

const WhatIDo = () => {
  const cards = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!ScrollTrigger.isTouch) return;
    const cleanups: Array<() => void> = [];
    cards.current.forEach((card) => {
      if (!card) return;
      card.classList.remove("what-noTouch");
      const onClick = () => toggleCard(card);
      card.addEventListener("click", onClick);
      cleanups.push(() => card.removeEventListener("click", onClick));
    });
    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return (
    <section className="whatIDO" aria-labelledby="what-i-do-title">
      <div className="what-box">
        <h2 className="title" id="what-i-do-title">
          W<span className="hat-h2">HAT</span>
          <div>
            I<span className="do-h2"> DO</span>
          </div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in">
          <div className="what-border2" aria-hidden="true">
            <svg width="100%">
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
              <line
                x1="100%"
                y1="0"
                x2="100%"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
            </svg>
          </div>
          {capabilities.map((capability, index) => (
            <CapabilityCard
              key={capability.title}
              capability={capability}
              showTopBorder={index === 0}
              setRef={(element) => (cards.current[index] = element)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatIDo;

function toggleCard(card: HTMLDivElement) {
  card.classList.toggle("what-content-active");
  card.classList.remove("what-sibling");
  card.parentElement?.querySelectorAll(".what-content").forEach((sibling) => {
    if (sibling === card) return;
    sibling.classList.remove("what-content-active");
    sibling.classList.add("what-sibling");
  });
}
