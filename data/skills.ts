export type SkillCategory = {
  id: string;
  label: string; // rendered as a schematic component designator, e.g. "U1"
  title: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    label: "U1",
    title: "Programming",
    skills: ["C", "C++", "Python", "TCL", "Verilog", "System Verilog"],
  },
  {
    id: "web",
    label: "U2",
    title: "Web",
    skills: ["HTML", "React", "JavaScript", "Django", "Node.js", "Express"],
  },
  {
    id: "database",
    label: "U3",
    title: "Database",
    skills: ["SQL", "MongoDB"],
  },
  {
    id: "hardware",
    label: "U4",
    title: "Hardware / VLSI",
    skills: ["Verilog", "OpenLane", "RTL Design", "sky130A", "IoT", "Physical Design"],
  },
  {
    id: "tools",
    label: "U5",
    title: "Tools",
    skills: ["Git", "GitHub", "VS Code", "Jupyter", "Power BI", "OpenLane/OpenROAD"],
  },
];
