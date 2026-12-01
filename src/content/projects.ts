import { assetUrl } from "./assets";

export interface Project {
  title: string;
  category: string;
  tools: string;
  image: string;
  link?: string;
}

export const projects: ReadonlyArray<Project> = [
  {
    title: "Dial Care",
    category: "Healthcare Appointment & Patient Booking Platform",
    tools:
      "C#, ASP.NET Core Web API, Angular, TypeScript, SQL Server, Entity Framework, JWT, Azure Functions, Blob Storage",
    image: assetUrl("images/work/dial-care.svg"),
  },
  {
    title: "ADF to Fabric Migration",
    category: "Data Engineering & Cloud Migration",
    tools: "Azure Data Factory, Microsoft Fabric, Azure SQL, Data Pipelines",
    image: assetUrl("images/work/adf-fabric.svg"),
  },
  {
    title: "Document Extraction API",
    category: "Intelligent Document Processing",
    tools:
      "Python, FastAPI, Azure Document Intelligence, Azure Form Recognizer",
    image: assetUrl("images/work/document-extraction.svg"),
  },
  {
    title: "Aval Speak & Listen",
    category: "AI Voice Assistant — English & Tamil",
    tools:
      "React, TypeScript, Tailwind CSS, AI voice interaction, browser speech APIs",
    image: assetUrl("images/work/aval.svg"),
    link: "https://github.com/ADHAVANTSB/aval-speak-listen-do",
  },
  {
    title: "E-Commerce Website",
    category: "Full-Stack Web Application",
    tools:
      "Full-stack development, REST API integration, Database operations",
    image: assetUrl("images/work/ecommerce.svg"),
  },
  {
    title: "IoT Child Tracker",
    category: "IoT & Child Safety",
    tools: "IoT sensors, Location tracking, Web dashboard",
    image: assetUrl("images/work/iot-tracker.svg"),
  },
];
