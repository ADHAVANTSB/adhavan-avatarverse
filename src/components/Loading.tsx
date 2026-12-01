import { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import "./styles/Loading.css";
import { useLoading } from "../context/LoadingProvider";

type Phase = "loading" | "welcome" | "revealing";

const Loading = ({ percent }: { percent: number }) => {
  const { setIsLoading } = useLoading();
  const [phase, setPhase] = useState<Phase>("loading");

  // Never let the brand moment hold the site hostage while 3D assets load.
  useEffect(() => {
    const timer = setTimeout(() => {
      setPhase((current) => (current === "loading" ? "welcome" : current));
    }, 1400);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (percent < 100) return;
    const timer = setTimeout(() => {
      setPhase((current) => (current === "loading" ? "welcome" : current));
    }, 500);
    return () => clearTimeout(timer);
  }, [percent]);

  useEffect(() => {
    if (phase !== "welcome") return;
    const timer = setTimeout(() => setPhase("revealing"), 250);
    return () => clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== "revealing") return;
    const timer = setTimeout(() => setIsLoading(false), 650);
    return () => clearTimeout(timer);
  }, [phase, setIsLoading]);

  function handleMouseMove(event: React.MouseEvent<HTMLElement>) {
    const target = event.currentTarget;
    const rect = target.getBoundingClientRect();
    target.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
    target.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
  }

  const loaded = phase !== "loading";
  const clicked = phase === "revealing";
  const shownPercent = Math.min(percent, 100);

  return (
    <>
      <div className="loading-header">
        <a href="/#" className="loader-title" data-cursor="disable">
          AT
        </a>
        <div
          className={`loaderGame ${clicked ? "loader-out" : ""}`}
          aria-hidden="true"
        >
          <div className="loaderGame-container">
            <div className="loaderGame-in">
              {[...Array(27)].map((_, index) => (
                <div className="loaderGame-line" key={index}></div>
              ))}
            </div>
            <div className="loaderGame-ball"></div>
          </div>
        </div>
      </div>
      <div className={`loading-screen ${clicked ? "loading-screen-clicked" : ""}`}>
        <div className="loading-cover" aria-hidden="true"></div>
        <div className="loading-marquee" aria-hidden="true">
          <Marquee>
            <span> Full Stack Developer</span> <span>Data Engineer</span>
            <span> Full Stack Developer</span> <span>Data Engineer</span>
          </Marquee>
        </div>
        <div
          className={`loading-wrap ${clicked ? "loading-clicked" : ""}`}
          onMouseMove={handleMouseMove}
        >
          <div className="loading-hover"></div>
          <div className={`loading-button ${loaded ? "loading-complete" : ""}`}>
            <div
              className="loading-container"
              role="progressbar"
              aria-label="Loading portfolio"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={shownPercent}
            >
              <div className="loading-content">
                <div className="loading-content-in">
                  Loading <span>{shownPercent}%</span>
                </div>
              </div>
              <div className="loading-box"></div>
            </div>
            <div className="loading-content2">
              <span>Welcome</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Loading;

export const setProgress = (setLoading: (value: number) => void) => {
  let percent = 0;

  const interval = setInterval(() => {
    if (percent <= 50) {
      percent = Math.min(50, percent + Math.round(Math.random() * 5));
    } else {
      percent = Math.min(91, percent + Math.round(Math.random()));
    }
    setLoading(percent);
    if (percent >= 91) clearInterval(interval);
  }, 180);

  function clear() {
    clearInterval(interval);
    setLoading(100);
  }

  function loaded() {
    return new Promise<number>((resolve) => {
      clearInterval(interval);
      const progressTimer = setInterval(() => {
        if (percent < 100) {
          percent++;
          setLoading(percent);
        } else {
          clearInterval(progressTimer);
          resolve(percent);
        }
      }, 2);
    });
  }

  return { loaded, percent, clear };
};
