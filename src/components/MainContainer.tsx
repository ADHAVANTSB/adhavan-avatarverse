import { PropsWithChildren, useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import About from "./About";
import Career from "./Career";
import Contact from "./Contact";
import Cursor from "./Cursor";
import Landing from "./Landing";
import Navbar from "./Navbar";
import SocialIcons from "./SocialIcons";
import TechStack from "./TechStack";
import WhatIDo from "./WhatIDo";
import Work from "./Work";
import setSplitText, { clearSplitText } from "./utils/splitText";
import { initialFX } from "./utils/initialFX";
import { smoother } from "./Navbar";

const MainContainer = ({ children }: PropsWithChildren) => {
  const [isDesktopView, setIsDesktopView] = useState<boolean>(
    window.innerWidth > 1024
  );

  useEffect(() => {
    initialFX();

    let resizeTimer: ReturnType<typeof setTimeout>;
    let cancelled = false;
    const resizeHandler = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        setIsDesktopView(window.innerWidth > 1024);
        setSplitText();
        ScrollTrigger.refresh();
      }, 150);
    };

    // Fonts change line breaks, so split only after they settle.
    document.fonts.ready
      .then(() => {
        if (cancelled) return;
        setSplitText();
        smoother?.refresh();
        ScrollTrigger.refresh();
      })
      .catch(() => {
        if (!cancelled) setSplitText();
      });
    window.addEventListener("resize", resizeHandler, { passive: true });

    return () => {
      cancelled = true;
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", resizeHandler);
      clearSplitText();
    };
  }, []);

  return (
    <div className="container-main">
      <Cursor />
      <Navbar />
      <SocialIcons />
      {isDesktopView && children}
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <div className="container-main">
            <Landing>{!isDesktopView && children}</Landing>
            <About />
            <WhatIDo />
            <Career />
            <Work />
            {isDesktopView && <TechStack />}
            <Contact />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContainer;
