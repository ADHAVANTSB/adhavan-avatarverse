import { assetUrl } from "./assets";

export const profile = {
  name: "Adhavan T S B",
  firstName: "ADHAVAN",
  lastName: "T S B",
  initials: "AT",
  role: "Full Stack Developer",
  company: "TechStar Group",
  location: "Chennai, Tamil Nadu, India",
  email: "adhavan955@gmail.com",
  phone: "+91 73584 17698",
  phoneHref: "tel:+917358417698",
  linkedin: "https://www.linkedin.com/in/adhavan-tsb/",
  linkedinLabel: "linkedin.com/in/adhavan-tsb",
  github: "https://github.com/ADHAVANTSB",
  resume: assetUrl("Adhavan_TSB_Resume.pdf"),
  about:
    "I'm Adhavan, a developer who enjoys turning complex ideas into useful applications. I work across .NET, Angular, Azure and data engineering, and I like understanding how systems fit together. I graduated in Computer Science from Velammal Institute of Technology, Anna University in 2024 with a CGPA of 8.88. Since December 2024 I've been building healthcare products at TechStar Group, and I've volunteered with Bhumi Chennai since 2020.",
  education: {
    degree: "B.E. Computer Science & Engineering",
    institution: "Velammal Institute of Technology, Anna University",
    period: "2020–2024",
    grade: "CGPA 8.88",
  },
} as const;

export const navigation = [
  { label: "ABOUT", href: "#about" },
  { label: "WORK", href: "#work" },
  { label: "CONTACT", href: "#contact" },
] as const;

export type SocialId = "github" | "linkedin" | "email";

export const socials: ReadonlyArray<{
  id: SocialId;
  label: string;
  href: string;
}> = [
  { id: "github", label: "GitHub", href: profile.github },
  { id: "linkedin", label: "LinkedIn", href: profile.linkedin },
  { id: "email", label: "Email", href: `mailto:${profile.email}` },
];
