import "./styles/Career.css";
import {
  experience,
  type CompactExperience,
  type ExpandedExperience,
} from "../content/experience";

const Period = ({ value }: { value: string }) => {
  const [start, end] = value.split("–");
  return end ? (
    <>
      {start}–<br />
      {end}
    </>
  ) : (
    <>{value}</>
  );
};

const ExpandedRole = ({ entry }: { entry: ExpandedExperience }) => (
  <div className="career-info-box career-info-box--expanded">
    <div className="career-info-left">
      <div className="career-role">
        <h4>{entry.role}</h4>
        <h5>{entry.company}</h5>
        <h5>{entry.location}</h5>
      </div>
      <h3>
        <Period value={entry.period} />
      </h3>
    </div>
    <div className="career-projects">
      {entry.projects.map((project) => (
        <article className="career-project" key={project.name}>
          <div className="career-project-header">
            <span className="career-project-name">{project.name}</span>
            <span className="career-project-period">{project.period}</span>
          </div>
          <ul className="career-project-points">
            {project.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  </div>
);

const CompactRole = ({ entry }: { entry: CompactExperience }) => (
  <div className="career-info-box">
    <div className="career-info-in">
      <div className="career-role">
        <h4>{entry.role}</h4>
        <h5>{entry.company}</h5>
        <h5>{entry.location}</h5>
      </div>
      <h3>{entry.period}</h3>
    </div>
    <p>{entry.summary}</p>
  </div>
);

const Career = () => {
  return (
    <section
      className="career-section section-container"
      aria-labelledby="career-title"
    >
      <div className="career-container">
        <h2 id="career-title">
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline" aria-hidden="true">
            <div className="career-dot"></div>
          </div>

          {experience.map((entry) =>
            entry.kind === "expanded" ? (
              <ExpandedRole key={`${entry.company}-${entry.role}`} entry={entry} />
            ) : (
              <CompactRole key={`${entry.company}-${entry.role}`} entry={entry} />
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default Career;
