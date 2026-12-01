import { useState, useCallback } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward } from "react-icons/md";

const projects = [
  {
    title: "Dial Care",
    category: "Healthcare Appointment & Patient Booking Platform",
    tools:
      "C#, ASP.NET Core Web API, Angular, TypeScript, SQL Server, Entity Framework, JWT, Azure Functions, Blob Storage",
    image: "/images/work/dial-care.svg",
  },
  {
    title: "ADF to Fabric Migration",
    category: "Data Engineering & Cloud Migration",
    tools: "Azure Data Factory, Microsoft Fabric, Azure SQL, Data Pipelines",
    image: "/images/work/adf-fabric.svg",
  },
  {
    title: "Document Extraction API",
    category: "Intelligent Document Processing",
    tools:
      "Python, FastAPI, Azure Document Intelligence, Azure Form Recognizer",
    image: "/images/work/document-extraction.svg",
  },
  {
    title: "Aval Speak & Listen",
    category: "AI Voice Assistant — English & Tamil",
    tools:
      "React, TypeScript, Tailwind CSS, AI voice interaction, browser speech APIs",
    image: "/images/work/aval.svg",
    link: "https://github.com/ADHAVANTSB/aval-speak-listen-do",
  },
  {
    title: "E-Commerce Website",
    category: "Full-Stack Web Application",
    tools:
      "Full-stack development, REST API integration, Database operations",
    image: "/images/work/ecommerce.svg",
  },
  {
    title: "IoT Child Tracker",
    category: "IoT & Child Safety",
    tools: "IoT sensors, Location tracking, Web dashboard",
    image: "/images/work/iot-tracker.svg",
  },
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="carousel-wrapper">
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          <div className="carousel-track-container">
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {projects.map((project, index) => (
                <div className="carousel-slide" key={index}>
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number">
                        <h3>0{index + 1}</h3>
                      </div>
                      <div className="carousel-details">
                        <h4>{project.title}</h4>
                        <p className="carousel-category">
                          {project.category}
                        </p>
                        <div className="carousel-tools">
                          <span className="tools-label">Tools & Features</span>
                          <p>{project.tools}</p>
                        </div>
                      </div>
                    </div>
                    <div className="carousel-image-wrapper">
                      <WorkImage
                        image={project.image}
                        alt={project.title}
                        link={project.link}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="carousel-dots">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${index === currentIndex ? "carousel-dot-active" : ""
                  }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to project ${index + 1}`}
                data-cursor="disable"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
