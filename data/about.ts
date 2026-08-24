export const aboutParagraph = `I'm an Electronics & Instrumentation Engineering graduate who works
across the stack that hardware actually needs to matter: silicon that gets
designed and verified, and software that turns raw signal into something
useful. My work spans RTL-to-GDSII flows on open-source silicon, full-stack
web applications, and applied intelligent systems — with a growing focus on
where these worlds meet.`;

export const careerObjective =
  "Looking to build systems where hardware-level thinking and software-level intelligence solve real, physical problems — not just push pixels.";

export type TimelineEntry = {
  period: string; // e.g. "2021 – 2025"
  title: string;
  description: string;
};

export const timeline: TimelineEntry[] = [
  {
    period: "2022",
    title: "Started B.Tech, Electronics & Instrumentation Engineering",
    description: "Narula Institute of Technology, Agarpara, Kolkata.",
  },
  {
    period: "2024",
    title: "Full-stack + applied AI projects",
    description:
      "Built full-stack Django platforms — OpenGenius (AI-powered grammar correction) and Prepare Buddy (AI resume analysis & interview prep).",
  },
  {
    period: "2025",
    title: "First VLSI exposure",
    description: "Trained in RTL-to-GDSII flows at SUREPro Ed.",
  },
  {
    period: "2026",
    title: "B.Tech completed",
    description: "Graduated with a CGPA of 8.47.",
  },
];
