import type { KeyboardEvent } from "react";
import { MdArrowBack, MdArrowForward } from "react-icons/md";
import WorkImage from "./WorkImage";
import { useCarousel } from "../hooks/useCarousel";
import { projects } from "../content/projects";
import "./styles/Work.css";

const Work = () => {
  const { index, goTo, step } = useCarousel(projects.length);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    }
  };

  return (
    <section className="work-section" id="work" aria-labelledby="work-title">
      <div className="work-container section-container">
        <h2 id="work-title">
          My <span>Work</span>
        </h2>

        <div
          className="carousel-wrapper"
          role="region"
          aria-roledescription="carousel"
          aria-label="Selected projects"
          tabIndex={0}
          onKeyDown={onKeyDown}
        >
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={() => step(-1)}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={() => step(1)}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          <div className="carousel-track-container">
            <div
              className="carousel-track"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {projects.map((project, projectIndex) => {
                const isCurrent = projectIndex === index;
                return (
                  <div
                    className="carousel-slide"
                    key={project.title}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${projectIndex + 1} of ${projects.length}`}
                    aria-hidden={!isCurrent}
                  >
                    <div className="carousel-content">
                      <div className="carousel-info">
                        <div className="carousel-number">
                          <h3>0{projectIndex + 1}</h3>
                        </div>
                        <div className="carousel-details">
                          <h4>{project.title}</h4>
                          <p className="carousel-category">{project.category}</p>
                          <div className="carousel-tools">
                            <span className="tools-label">Tools & Features</span>
                            <p>{project.tools}</p>
                          </div>
                        </div>
                      </div>
                      <div className="carousel-image-wrapper">
                        <WorkImage
                          image={project.image}
                          alt={`${project.title} preview`}
                          link={project.link}
                          active={isCurrent}
                          priority={projectIndex === 0}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="carousel-dots">
            {projects.map((project, dotIndex) => (
              <button
                key={project.title}
                className={`carousel-dot ${
                  dotIndex === index ? "carousel-dot-active" : ""
                }`}
                onClick={() => goTo(dotIndex)}
                aria-label={`Go to project ${dotIndex + 1}`}
                aria-current={dotIndex === index ? "true" : undefined}
                data-cursor="disable"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Work;
