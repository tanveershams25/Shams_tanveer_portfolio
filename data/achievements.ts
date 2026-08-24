export type Achievement = {
  title: string;
  issuer: string;
  date: string;
  certificateUrl?: string; // link to a viewable/downloadable certificate file
};

export const achievements: Achievement[] = [
  {
    title: "Conference Paper Presentation — Smart Agriculture IoT Monitoring",
    issuer: "UEMCOS 2023, IEM/UEM (5th Int'l Conf. on Sensors & Transducers)",
    date: "Oct 2023",
    certificateUrl: "/certificates/uemcos-2023-certificate.jpeg",
  },
  {
    title: "IHMMC 2025 — Drip 2 Sip (International Level)",
    issuer: "Asansol Engineering College, AEC Hardware Club",
    date: "Mar 2025",
    certificateUrl: "/certificates/ihmmc-drip2sip-certificate.jpeg",
  },
  {
    title: "3rd Position — Design Fusion",
    issuer: "Narula Institute of Technology",
    date: "Jan 2024",
    certificateUrl:
      "https://drive.google.com/file/d/15ahZAZm90-E2HvKhoB0BbK2bSegMcoNj/view?usp=drive_link",
  },
  {
    title: "3rd Position — Innovative Ideas, Ingenium 2024",
    issuer: "Dept. of Electronics & Computer Science, Guru Nanak Institute of Technology",
    date: "Apr 2024",
    certificateUrl: "/certificates/ingenium-2024-certificate.png",
  },
  {
    title: "NPTEL Certification — Control Systems",
    issuer: "IIT Madras (Swayam), Score: 55%",
    date: "Jul – Oct 2024",
    certificateUrl: "/certificates/nptel-control-systems.pdf",
  },
  {
    title: "NPTEL Certification — Introduction to Database Systems",
    issuer: "IIT Madras (Swayam), Score: 54%",
    date: "Jan – Apr 2025",
    certificateUrl: "/certificates/nptel-database-systems.pdf",
  },
  {
    title: "Internship 6.0 (B11) — FoodTrends",
    issuer: "Infosys Springboard",
    date: "Dec 2025 – Feb 2026",
    certificateUrl: "/certificates/infosys-springboard-internship-certificate.pdf",
  },
  {
    title: "VLSI Designing Internship",
    issuer: "SURE Trust (AICTE)",
    date: "Nov 2025 – May 2026",
    certificateUrl: "/certificates/sure-trust-aicte-offer-letter.jpeg",
  },
  {
    title: "Published Paper — IoT Based Monitoring System in Smart Agriculture",
    issuer: "American Journal of Electronics & Communication, Vol. IV(4)",
    date: "Apr 2024",
    certificateUrl: "/certificates/smart-agriculture-iot-publication.pdf",
  },
];
