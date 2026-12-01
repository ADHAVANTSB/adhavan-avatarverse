export interface ExperienceProject {
  name: string;
  period: string;
  points: ReadonlyArray<string>;
}

interface ExperienceBase {
  role: string;
  company: string;
  location: string;
  period: string;
}

export interface ExpandedExperience extends ExperienceBase {
  kind: "expanded";
  projects: ReadonlyArray<ExperienceProject>;
}

export interface CompactExperience extends ExperienceBase {
  kind: "compact";
  summary: string;
}

export type Experience = ExpandedExperience | CompactExperience;

export const experience: ReadonlyArray<Experience> = [
  {
    kind: "expanded",
    role: "Software Engineer",
    company: "TechStar Group",
    location: "Chennai, India",
    period: "2024–Now",
    projects: [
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
    ],
  },
  {
    kind: "compact",
    role: "GenAI Trainee",
    company: "PALGenie Technologies",
    location: "Chennai, India",
    period: "2024",
    summary:
      "May 2024 – November 2024. Built a Document Extraction API with Python, FastAPI and Azure Form Recognizer, and a dashboard authentication API using ASP.NET Core .NET 8, C#, MySQL and JWT.",
  },
  {
    kind: "compact",
    role: "Web Development Intern",
    company: "Sirus Technology",
    location: "Chennai, India",
    period: "Intern",
    summary:
      "Worked on web development fundamentals and front-end implementation as part of the internship programme.",
  },
  {
    kind: "expanded",
    role: "Zonal President",
    company: "Bhumi Chennai",
    location: "Chennai, India",
    period: "2020–Now",
    projects: [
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
    ],
  },
];
