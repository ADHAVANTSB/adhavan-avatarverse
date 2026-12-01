import "./styles/Career.css";

const techstarProjects = [
  {
    name: "Dial Care – Healthcare Appointment Platform",
    period: "Dec 2024 – Present",
    points: [
      "Develop backend services with C# and ASP.NET Core Web API for appointment booking and patient management.",
      "Build responsive Angular interfaces with TypeScript and Angular Material, backed by SQL Server and Entity Framework.",
      "Implement JWT authentication and authorization, and integrate Azure Functions and Azure Blob Storage.",
      "Test APIs with Postman and work closely with QA and business teams on debugging, maintenance and enhancements.",
    ],
  },
  {
    name: "ADF to Microsoft Fabric Migration",
    period: "Recent",
    points: [
      "Assessed existing Azure Data Factory pipelines and documented a migration approach towards Microsoft Fabric.",
      "Mapped sources, activities and dependencies across Azure data services to support the migration.",
    ],
  },
];

const bhumiProjects = [
  {
    name: "Volunteer Journey",
    period: "2020 – Present",
    points: [
      "Progressed through Volunteer, Coordinator, City Lead – Volunteer Management and CST Overall HR to Zonal President.",
      "Lead volunteer teams and coordinate education and community initiatives across Chennai.",
    ],
  },
  {
    name: "Ignite Fest",
    period: "2024",
    points: [
      "Reached 25+ shelter and community homes with 900+ participants.",
      "Helped mobilise volunteers and coordinate the event across the city.",
    ],
  },
  {
    name: "Daan Utsav & Community Drives",
    period: "Ongoing",
    points: [
      "Raised ₹30,000 and organised food distribution for 500 people.",
      "Daan Utsav: 450+ people fed.",
      "Eye check-ups for 50+ children and 100 trees planted.",
    ],
  },
];

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>

          <div className="career-info-box career-info-box--expanded">
            <div className="career-info-left">
              <div className="career-role">
                <h4>Software Engineer</h4>
                <h5>TechStar Group</h5>
                <h5>Chennai, India</h5>
              </div>
              <h3>2024–<br />Now</h3>
            </div>
            <div className="career-projects">
              {techstarProjects.map((project) => (
                <div className="career-project" key={project.name}>
                  <div className="career-project-header">
                    <span className="career-project-name">{project.name}</span>
                    <span className="career-project-period">{project.period}</span>
                  </div>
                  <ul className="career-project-points">
                    {project.points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>GenAI Trainee</h4>
                <h5>PALGenie Technologies</h5>
                <h5>Chennai, India</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              May 2024 – November 2024. Built a Document Extraction API with
              Python, FastAPI and Azure Form Recognizer, and a dashboard
              authentication API using ASP.NET Core .NET 8, C#, MySQL and JWT.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Web Development Intern</h4>
                <h5>Sirus Technology</h5>
                <h5>Chennai, India</h5>
              </div>
              <h3>Intern</h3>
            </div>
            <p>
              Worked on web development fundamentals and front-end
              implementation as part of the internship programme.
            </p>
          </div>

          <div className="career-info-box career-info-box--expanded">
            <div className="career-info-left">
              <div className="career-role">
                <h4>Zonal President</h4>
                <h5>Bhumi Chennai</h5>
                <h5>Chennai, India</h5>
              </div>
              <h3>2020–<br />Now</h3>
            </div>
            <div className="career-projects">
              {bhumiProjects.map((project) => (
                <div className="career-project" key={project.name}>
                  <div className="career-project-header">
                    <span className="career-project-name">{project.name}</span>
                    <span className="career-project-period">{project.period}</span>
                  </div>
                  <ul className="career-project-points">
                    {project.points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
