import { assetUrl } from "./assets";

export interface StackIcon {
  label: string;
  src: string;
}

export const stackIcons: ReadonlyArray<StackIcon> = [
  { label: ".NET", src: assetUrl("images/stack/dotnet.svg") },
  { label: "Angular", src: assetUrl("images/stack/angular.svg") },
  { label: "Azure", src: assetUrl("images/stack/azure.svg") },
  { label: "SQL Server", src: assetUrl("images/stack/sqlserver.svg") },
  { label: "Python", src: assetUrl("images/stack/python.svg") },
  { label: "FastAPI", src: assetUrl("images/stack/fastapi.svg") },
  { label: "TypeScript", src: assetUrl("images/stack/typescript.svg") },
  { label: "JavaScript", src: assetUrl("images/stack/javascript.svg") },
  { label: "Power BI", src: assetUrl("images/stack/powerbi.svg") },
  { label: "Git", src: assetUrl("images/stack/git.svg") },
  { label: "GitHub", src: assetUrl("images/stack/github.svg") },
  { label: "Postman", src: assetUrl("images/stack/postman.svg") },
];
