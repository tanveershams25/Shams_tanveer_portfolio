export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  contribution: string;
  metrics?: string[];
  githubUrl?: string;
  liveUrl?: string;
  documentUrl?: string; // link to a supporting document (certificate, paper, write-up)
  screenshotUrl?: string; // path under /public/projects/, e.g. "/projects/picorv32-vlsi.png"
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "eye-head-movement-ai",
    name: "Wearable Embedded AI — Eye & Head Movement Analysis",
    tagline: "EOG + OpenCV + ML biomedical monitoring system",
    description:
      "A low-cost wearable system combining Electrooculography (EOG), infrared sensing, inertial sensing, computer vision, and machine learning to analyze eye movement, blinking, gaze, and head motion in real time — for fatigue detection, assistive tech, and neurological screening. Final-year major project, team of 5.",
    stack: ["ESP32", "EOG", "OpenCV", "Machine Learning", "MPU6050", "Django"],
    contribution:
      "Conceived and led the project idea; worked with a 4-person team to bring it to life.",
    metrics: [
      "5-sensor hybrid pipeline (EOG + IR + IMU + vision + ML)",
      "Real-time Django dashboard",
      "Validated on live patient case study",
    ],
    githubUrl: undefined,
    liveUrl: undefined,
    documentUrl:
      "https://docs.google.com/document/d/1kntqlf1TOEr6zdXmYp8b-XGZ9xBkjWt2/edit?usp=sharing&ouid=106309303396506269134&rtpof=true&sd=true",
    screenshotUrl: "/projects/eye-head-movement-ai.png",
    featured: true,
  },
  {
    slug: "picorv32-vlsi",
    name: "PicoRV32 — VLSI Implementation",
    tagline: "RTL-to-GDSII flow on OpenLane / sky130A",
    description:
      "Full physical design flow for the PicoRV32 open-source RISC-V core, taken from RTL through synthesis, floorplanning, placement, clock-tree synthesis, routing, and signoff using the OpenLane flow on the sky130A open PDK.",
    stack: ["Verilog", "OpenLane", "sky130A", "RTL", "TCL"],
    contribution:
      "Ran the complete RTL-to-GDSII flow end-to-end during a 6-month VLSI internship at SURE Trust — including custom SDC constraints, pin placement, core-ring PDN, and full signoff analysis using Linux/awk-based report parsing.",
    metrics: [
      "Fmax 147.06 MHz (Tmin 6.8 ns)",
      "Signed off at 50 MHz with +10.71 ns setup slack",
      "50.30% core utilization, 0.70 aspect ratio",
    ],
    githubUrl: undefined,
    liveUrl: undefined,
    documentUrl: "/certificates/picorv32-assignment-3.pdf",
    screenshotUrl: undefined, // TODO: add "/projects/picorv32-vlsi.png"
    featured: true,
  },
  {
    slug: "drip-to-sip",
    name: "Drip 2 Sip",
    tagline: "AC condensate water purification — zero waste, zero groundwater use",
    description:
      "Captures normally-wasted AC condensate runoff and purifies it into safe drinking water via spun filtration, activated carbon, chalk-based remineralization, UV sterilization, and continuous TDS/pH/turbidity monitoring — unlike RO, with zero water wastage.",
    stack: ["TDS Sensor", "pH Sensor", "Turbidity Sensor", "UV Sterilization", "Embedded Systems"],
    contribution:
      "Co-authored the system design and sensor monitoring circuit; corresponding author for the paper.",
    metrics: [
      "TDS 35→120 ppm, pH 5.8→7.2, turbidity 3.2→0.5 NTU",
      "Zero coliforms/E. coli after treatment",
      "₹0.5/gallon vs ₹3–5/gallon for RO",
    ],
    githubUrl: undefined,
    liveUrl: undefined,
    documentUrl: "/certificates/drip2sip-paper.pdf",
    screenshotUrl: "/projects/drip-to-sip.png",
    featured: true,
  },
  {
    slug: "air-quality-enhancing-system",
    name: "Air Quality Enhancing System",
    tagline: "Home air purifier — activated-charcoal filters + air-purifying plants + IoT monitoring",
    description:
      "A home air-purification unit built by modifying standard home air filters with activated charcoal for improved pollutant capture, combined with air-purifying plants and real-time gas monitoring (MQ135, MQ7, MQ2, DHT11) with threshold-based alerts.",
    stack: ["Arduino Uno", "MQ135", "MQ7", "MQ2", "DHT11", "Embedded C"],
    contribution: "Co-authored the system design and sensor integration.",
    metrics: [
      "MQ135: ~475→243 ppm",
      "MQ2: ~9465→7450 ppm",
      "MQ7: ~9461→7500 ppm",
    ],
    githubUrl: undefined,
    liveUrl: undefined,
    documentUrl: "/certificates/air-quality-enhancing-paper.pdf",
    screenshotUrl: "/projects/air-quality-enhancing-system.png",
    featured: true,
  },
  {
    slug: "smart-agriculture-iot",
    name: "IoT Based Monitoring System in Smart Agriculture",
    tagline: "Published paper — sensor-driven precision farming",
    description:
      "Published research on an IoT smart agriculture system using humidity, temperature, soil moisture, pH, and light sensors connected via ESP8266 to cloud storage and a web dashboard, with automated irrigation and lighting control.",
    stack: ["ESP8266", "DHT11", "LM35", "Soil Moisture Sensor", "IoT", "Cloud"],
    contribution:
      "2nd author — contributed to system design and sensor integration. Presented at UEMCOS 2023 (5th International Conference on Sensors & Transducers).",
    metrics: [
      "Published: American Journal of Electronics & Communication, Vol. IV(4), 2024",
      "Auto-irrigation trigger at <40% soil moisture",
    ],
    githubUrl: undefined,
    liveUrl: undefined,
    documentUrl: "/certificates/smart-agriculture-iot-publication.pdf",
    screenshotUrl: undefined, // TODO: add "/projects/smart-agriculture-iot.png"
    featured: true,
  },
  {
    slug: "fire-extinguisher-bot",
    name: "Fire Extinguisher Bot",
    tagline: "Wheeled firefighting robot with CO2 turret",
    description:
      "\"A Wheeled Fire Fighting Robot with a Fire-Extinguishing and Ball-Shooting Turret.\" Detects fire via flame sensors and temperature threshold, navigates to the fire using ultrasonic obstacle avoidance, and fires CO2 balls until the fire is controlled. Includes a PIR-based person-detection and reporting system for injured individuals near the fire, and solar/LiFePO4 power management.",
    stack: ["Ultrasonic Sensor", "Flame Sensor", "DS18B20", "PIR Sensor", "LiFePO4", "Robotics"],
    contribution:
      "Conceived and led the project idea as part of team \"THE DECIDERS.\"",
    metrics: [
      "Auto-activates above 60°C",
      "CO2 foam self-defense blanket",
      "Solar-first power management",
    ],
    githubUrl: undefined,
    liveUrl: undefined,
    documentUrl:
      "https://docs.google.com/presentation/d/1itb2wZkWn-xWOZPnlhDsIFNLGmi9Fa83/edit?usp=sharing&ouid=106309303396506269134&rtpof=true&sd=true",
    screenshotUrl: "/projects/fire-extinguisher-bot.png",
    featured: true,
  },
  {
    slug: "opengenius",
    name: "OpenGenius",
    tagline: "AI-powered grammar correction platform",
    description:
      "A grammar correction platform built with Django and an API-driven correction pipeline that flags and fixes grammatical errors in real time.",
    stack: ["Django", "Python", "API", "NLP"],
    contribution: "Built the Django backend end-to-end.",
    metrics: undefined,
    githubUrl: "https://github.com/tanveershams25/Opengenius",
    liveUrl: undefined,
    screenshotUrl: undefined, // TODO: add "/projects/opengenius.png"
    featured: true,
  },
  {
    slug: "prepare-buddy",
    name: "Prepare Buddy",
    tagline: "AI interview prep — resume analysis & question generation",
    description:
      "An interview preparation platform built with Django and an API-driven pipeline — parses and analyzes resumes, then generates relevant interview questions based on their content.",
    stack: ["Django", "Python", "API", "Resume Parsing", "NLP"],
    contribution: "Built the Django backend end-to-end.",
    metrics: undefined,
    githubUrl: "https://github.com/tanveershams25/Prepare_Buddy",
    liveUrl: undefined,
    screenshotUrl: undefined, // TODO: add "/projects/prepare-buddy.png"
    featured: true,
  },
  {
    slug: "tx-rx",
    name: "Tx_Rx",
    tagline: "RTL transmitter–receiver — birthday date & hit count",
    description:
      "An RTL transmitter/receiver design built to determine a birthday date and a hit count.",
    stack: ["RTL", "Verilog", "Digital Design"],
    contribution: "Designed and implemented the RTL transmitter and receiver logic.",
    metrics: undefined,
    githubUrl: "https://github.com/tanveershams25/Tx_Rx",
    liveUrl: undefined,
    screenshotUrl: undefined, // TODO: add "/projects/tx-rx.png"
    featured: true,
  },
];
