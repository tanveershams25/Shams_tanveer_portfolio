export type ExperienceEntry = {
  org: string;
  role: string;
  period: string;
  description: string;
  tags: string[];
};

export const experience: ExperienceEntry[] = [
  {
    org: "SURE Trust (AICTE)",
    role: "VLSI Design Intern",
    period: "Nov 2025 – May 2026",
    description:
      "6-month internship in Physical Design (VLSI), mentored by Veeramani Sir (Staff Engineer, Synopsys). Ran the complete RTL-to-GDSII flow on PicoRV32 (RISC-V core) using OpenLane on the sky130A PDK — synthesis, floorplanning, placement, CTS, routing, and signoff — plus 4-bit and 32-bit counter exercises with custom SDC constraints.",
    tags: ["Verilog", "OpenLane", "sky130A", "TCL", "Linux"],
  },
  {
    org: "Infosys Springboard",
    role: "Intern — Internship 6.0 (B11), FoodTrends",
    period: "Dec 2025 – Feb 2026",
    description:
      "Completed \"FoodTrends: Understanding Customer Preferences in Food Business\" — a mandatory assignment-based internship program analyzing customer preference trends in the food business domain.",
    tags: ["Data Analysis", "Business Understanding"],
  },
  {
    org: "BCT Program",
    role: "Student — School Program",
    period: "2023 – 2025",
    description:
      "Hands-on program covering IoT-based projects, backend web development with Django, and database work with MongoDB.",
    tags: ["IoT", "Django", "MongoDB", "Python"],
  },
];
