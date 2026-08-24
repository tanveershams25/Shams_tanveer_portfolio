# Shams Tanveer — Portfolio Master Reference
*Consolidated from all files/messages provided as of this export. Use this file in any new chat — just upload it and say "use this to build/update my portfolio."*

---

## 1. Identity

- **Name:** Shams Tanveer
- **Headline:** Electronics & Instrumentation Engineer building at the intersection of Hardware, Software & Intelligent Systems.
- **Email:** tanveershams25@gmail.com
- **GitHub:** https://github.com/tanveershams25
- **LinkedIn:** https://www.linkedin.com/in/shams-tanveer-j25/
- **Degree:** B.Tech, Electronics and Instrumentation Engineering (EIE), Narula Institute of Technology, 81 Nilgunj Road, Agarpara, Kolkata 700109
- **Expected graduation:** May 2026

---

## 2. Skills
- **Programming:** C, C++, Python
- **Web:** React, JavaScript, Django, Node.js, Express
- **Database:** SQL, MongoDB
- **Hardware/VLSI:** Verilog, OpenLane, RTL, sky130A
- **Tools:** Git, GitHub, VS Code, Jupyter, Power BI

---

## 3. Projects

### 3.1 PicoRV32 — VLSI Implementation (RTL to GDSII, OpenLane / sky130A)
Full physical design flow for the PicoRV32 open-source RISC-V core (RV32I), taken from RTL through synthesis, floorplanning, placement, CTS, routing, and signoff using OpenLane on the sky130A PDK. Also built and implemented a simpler 4-bit up/down counter and a 32-bit up/down counter as intermediate learning exercises with the same flow.

**PicoRV32 key results (default/baseline run, 20 ns / 50 MHz signoff):**
- Worst setup slack: +10.71 ns (critical path delay ≈ 9.3 ns)
- Max fanout violations: 108 (non-fatal, no timing failures)
- No hold violations
- LVS/DRC: clean

**PicoRV32 max frequency sweep (clock period vs result):**
| Period (ns) | Freq (MHz) | WNS (ns) | Result |
|---|---|---|---|
| 10.0 | 100.00 | 0.00 | Pass |
| 8.0 | 125.00 | 0.00 | Pass |
| 7.0 | 142.86 | 0.00 | Pass |
| 6.8 | 147.06 | 0.00 (+0.01 setup slack) | Pass (true Fmax) |
| 6.7 | 149.25 | -0.10 | Fail |
| 6.0 | 166.67 | -0.79 | Fail |

**PicoRV32 area/floorplan (with assignment-specific constraints — 20ns, 60% util, 0.7 aspect ratio):**
- Core: 535.44 × 372.64 µm (199,531.16 µm²)
- Die: 546.55 × 396.615 µm
- Chip/cell area (from synthesis): 100,370.0128 µm²
- Actual utilization: 50.30%
- Aspect ratio achieved: 0.70 (target 0.7)
- Core ring: enabled
- Pin placement: inputs one side, outputs opposite side, on Metal4
- Clock skew (post-CTS): 0.10–0.11 ns (well under 1.0 ns / 5% target)
- Routing: signal routing primarily met1/met2; clock routing primarily met3
- Routing stage added 7 new buffers, 0 new inverters vs CTS stage

**32-bit up/down counter (secondary exercise) key results:**
- Clock period: 6 ns; CTS target skew 0.3 ns (5%); derate ±3%
- Core ring enabled; two columns of tap cells inserted
- Design area grew from ~2301 µm² (placement) to ~3059 µm² (routing), utilization 62%→83%

**4-bit up/down counter (learning exercise) key results:**
- Fmax = 315.46 MHz (Tmin = 3.17 ns critical path delay from 10ns clock, 6.83ns setup slack)
- Timing verification table: passes cleanly down to 4 ns (250 MHz); fails at 3 ns (333 MHz, -0.17ns)
- Total routed wire length: 483 µm (88.31 µm clock, 394.69 µm signal)
- Final area: 353 µm² (up from 257.75 µm² at synthesis), 28% utilization
- Power: rises from 4.74×10⁻⁵ W (synthesis) to 1.15×10⁻⁴ W (signoff), mainly due to CTS clock buffer insertion
- IR drop: 0.00039V (0.0217% degradation) — negligible

**Common ground:** sky130A PDK, OpenLane flow, Verilog, TCL scripting, Docker-based toolchain, Linux (grep/awk/sort used extensively for report analysis)

**VLSI Internship context:** SURE Trust (Innovation & Entrepreneurship Hub for Educated Rural Youth), mentor Veeramani Sir (Staff Engineer, Synopsys), domain "Physical Design (VLSI)," Nov 4 2025 – ~May 2026 (6 months, per official AICTE/SURE Trust offer letter).

---

### 3.2 Wearable Embedded AI System for Eye and Head Movement Analysis (Major/Final Year Project)
**Team:** Amit Kumar, Ashutosh Bhardwaj, Sonu Kumar Modi, Rahul Roy, **Shams Tanveer** — guided by Dr. Bikas Mondal (HOD, Dept. of ECS), Narula Institute of Technology, submitted May 2026.

**What it does:** A low-cost wearable biomedical monitoring system combining Electrooculography (EOG), infrared sensing, inertial sensing, computer vision (OpenCV), and machine learning to analyze eye movement, blinking, gaze direction, and head movement in real time — for healthcare, assistive tech, fatigue detection, and neurological monitoring.

**Hardware:** Ag/AgCl hydrogel EOG electrodes (placed around eyes) → AD8232 signal acquisition/amplification module → ESP32 microcontroller (central processing, Wi-Fi/Bluetooth). 4× TCRT5000 IR reflective sensors for blink detection (2 per eye). MPU6050 (I2C) for head orientation/motion. Powered by 3.7V Li-ion battery + TP4056 charging/protection module. All mounted on a spectacle-type wearable frame.

**Software/AI:** OpenCV via laptop webcam for real-time face/eye/pupil detection, gaze direction, blink, fixation. Machine learning classifies eye/head movement patterns into normal/abnormal — detecting fatigue, reduced attention, unstable gaze, irregular movement. Data transmitted wirelessly to a **Django-based real-time monitoring dashboard** showing EOG waveforms, blink rate, head pose (pitch/yaw/roll), Eye Aspect Ratio (EAR) graph.

**Demonstrated case study:** Tested on a patient reporting irregular eye movement and blurred vision post-accident — system detected abnormal blink patterns and gaze instability, correctly flagging for professional follow-up (proof of concept for clinical screening use).

**Your contribution:** Conceived and led the project idea; worked with a 4-person team to build it.

**Tech stack tags:** ESP32, EOG, OpenCV, Machine Learning, MPU6050, Django, Embedded Systems, Biomedical Signal Processing

---

### 3.3 Development of IoT Based Monitoring System in Smart Agriculture (Published Paper)
**Authors:** Jinnat Saba, **Shams Tanveer** (2nd author), Soumyata Singh, Sanghamitra Layek, Bikas Mondal. Published in *American Journal of Electronics & Communication*, Vol. IV(4), pp. 9–16, April 2024, © SMART SOCIETY.

**What it covers:** Survey + proposed IoT smart agriculture monitoring system. Sensors: humidity (DHT11), temperature (LM35), soil moisture (LM393), pH (0–14), light sensor, all connected to a microprocessor controller with ESP8266 Wi-Fi module → cloud storage → web application. Also drives a relay/motor for auto-irrigation (turns on below 40% moisture) and auto-lighting at night via light sensor. Output shown on LCD.

**Presented at:** UEMCOS 2023 — 5th International Conference on Sensors & Transducers, organized by IEM/UEM, Oct 11–13 2023 (virtual). Certificate of Participation awarded to Shams Tanveer, Jinnat Saba, and Soumyata Singh.

**Tech stack tags:** ESP8266, DHT11, LM35, Soil Moisture Sensor, IoT, Cloud, Django/Web Dashboard (implied), Arduino/embedded C

---

### 3.4 Air Quality Enhancing System in a Natural Way with IoT
**Authors:** Jinnat Saba, **Shams Tanveer** (2nd author), Soumyata Singh, Ashutosh Bhardwaj, Sanghamitra Layek, Bikas Mondal.

**What it does:** Modifies traditional car air filters by adding activated charcoal powder for better pollutant/gas capture, combined with air-purifying plants (natural filtration) and a real-time IoT monitoring system using MQ135 (general air quality), MQ7 (CO), MQ2 (LPG/smoke), and DHT11 (temp/humidity) sensors on an Arduino Uno, with LCD display and threshold-based alerts.

**Results (before → after filtration, ppm):**
- MQ135: ~475 → ~243
- MQ2: ~9465 → ~7450
- MQ7: ~9461 → ~7500

**Your role:** likely this is the same underlying project referenced as "Organic Air Purifier & Monitoring System" in your original portfolio brief — recommend merging/renaming to this real title.

**Tech stack tags:** Arduino Uno, MQ135, MQ7, MQ2, DHT11, Embedded C, Air Filtration, IoT

---

### 3.5 Drip 2 Sip — Sustainable AC Condensate–Based Drinking Water Purification System
**Authors:** Jinnat Saba, **Shams Tanveer** (2nd author, corresponding: tanveershams25@gmail.com), Soumyata Singh, Ashutosh Bhardwaj, Amit Kumar, Anuska Bharati, Sanghamitra Layek, Bikas Mondal.

**What it does:** Captures AC condensate runoff (normally wasted) and purifies it into safe drinking water through: spun filter (5–10 micron, debris) → activated carbon (organics/odor/taste) → chalk/limestone filter (remineralization — restores calcium/magnesium, corrects pH) → UV sterilization (kills microbes) → continuous sensor monitoring (TDS, pH, turbidity, temperature, flow). Zero water wastage (unlike RO, which wastes 50–60%) and very low power consumption (only UV lamp + sensors run on electricity; rest is gravity-fed).

**Real water quality results:**
| Parameter | Before | After | BIS/WHO Limit |
|---|---|---|---|
| TDS (ppm) | 35 | 120 | ≤500 |
| pH | 5.8 | 7.2 | 6.5–8.5 |
| Turbidity (NTU) | 3.2 | 0.5 | ≤1 |
| Total Coliforms | Present | Absent (0) | 0 |
| E. coli | Present | Absent (0) | 0 |

**Cost comparison vs RO purifier:**
- Maintenance: ₹850–1050/year (Drip 2 Sip) vs ₹4000–6000/year (RO)
- Cost per gallon: ₹0.5 (Drip 2 Sip) vs ₹3–5 (RO)
- Water wastage: 0% (Drip 2 Sip) vs 50–60% (RO)

**Award:** Innovative Hardware Model Making Competition (IHMMC) 2025, International Level, organized by AEC Hardware Club at Asansol Engineering College, March 6–7 2025. Certificate of Participation presented to Shams Tanveer (3rd year, Dept. of EIE, Narula Institute of Technology) for the project "Drip2Sip."

**Tech stack tags:** TDS Sensor, pH Sensor, Turbidity Sensor, UV Sterilization, Embedded Systems, Water Treatment, Sustainability

---

### 3.6 Fire Extinguisher Bot — "A Wheeled Fire Fighting Robot with a Fire-Extinguishing and Ball-Shooting Turret"
**Team name:** THE DECIDERS

**What it does:** An autonomous wheeled robot for firefighting in hazardous/inaccessible areas. Detects fire via 3× flame sensors (UV signal detection, ~0.2 micron wavelength) and a DS18B20 digital temperature sensor (auto-activates system above 60°C). Navigates toward the fire using an ultrasonic sensor for obstacle avoidance, stops at a safe distance, and fires CO2 balls at the fire from a turret until it's controlled. If surrounded by fire, it can create a defensive CO2 foam blanket around itself. A PIR sensor detects fainted/injured persons near the fire and reports their location to a cloud-connected help team for tracking.

**Power management:** Solar-charged during daylight (prioritized), switches to LiFePO4 (lithium iron phosphate) battery at night/low light, with sleep modes to conserve energy.

**Strengths (from the project deck):** automatic activation, efficient fire detection, effective fire suppression via CO2 balls, safety measures (foam blanket), person detection & reporting, comprehensive fire response.

**Your contribution:** Conceived and led the project idea as part of team "THE DECIDERS."

**Reference paper cited:** https://www.mdpi.com/2075-1702/11/4/492

**Tech stack tags:** Ultrasonic Sensor, Flame Sensor, DS18B20, PIR Sensor, Solar Power, LiFePO4, Robotics, Embedded Systems

---

### 3.7 OpenGenius — AI-Powered Grammar Correction Platform
**What it does:** Grammar correction platform built with Django + API.
**Your contribution:** Built the Django backend end-to-end. [Further detail welcome: which API/NLP approach is used, correction pipeline design, any accuracy metrics.]
**GitHub:** https://github.com/tanveershams25/Opengenius
**Tech stack tags:** Django, Python, API, NLP

---

### 3.8 Prepare Buddy — AI Resume Analysis & Interview Prep Platform
**What it does:** Interview preparation platform built with Django + API. Functions as a resume parser/analyzer ("resume praiser") and generates interview questions based on resume content.
**Your contribution:** Built the Django backend end-to-end. [Further detail welcome: how resume parsing works, question-generation approach, any usage metrics.]
**GitHub:** https://github.com/tanveershams25/Prepare_Buddy
**Tech stack tags:** Django, Python, API, Resume Parsing, NLP

---

### 3.9 Tx_Rx — RTL Transmitter/Receiver
**GitHub:** https://github.com/tanveershams25/Tx_Rx
**What it does:** RTL transmitter/receiver design built to determine a birthday date and a hit count.
**Tech stack tags:** RTL, Verilog, Digital Design

---

## 4. Experience / Internships

### 4.1 VLSI Design Internship — SURE Trust (AICTE)
- **Org:** SURE Trust – Skill Upgradation for Rural Youth Empowerment (Innovation & Entrepreneurship Hub for Educated Rural Youth, IERY), Puttaparthi
- **Role:** Intern, VLSI Designing domain
- **Duration:** Nov 4, 2025 – ~May 2026 (6 months), per official AICTE internship offer letter
- **Mentor:** Veeramani Sir (Staff Engineer, Synopsys); reporting to SURE ProED
- **Work:** Full RTL-to-GDSII physical design flow using OpenLane on sky130A PDK — synthesis, floorplanning, placement, CTS, routing, STA, signoff — on PicoRV32 (RISC-V core) plus 4-bit and 32-bit up/down counter exercises. Linux/Docker environment, TCL scripting for automation, extensive use of grep/awk for report analysis (timing, power, IR drop, wire length).
- **Deliverables:** 3 assignments submitted covering Linux commands/OpenLane environment setup, up/down counter implementation, and full PicoRV32 implementation with detailed signoff analysis.

### 4.2 Infosys Springboard — Internship 6.0 (B 11) FoodTrends
- **Program:** "FoodTrends: Understanding Customer Preferences in Food Business" — Internship 6.0, Batch B11
- **Duration:** Dec 22, 2025 – Feb 25, 2026
- **Certificate issued:** April 8, 2026, signed by Satheesha B. Nanjappa (SVP & Head, Education Training and Assessment, Infosys Limited)
- **Note:** This corrects an earlier assumption — this is NOT a "Data Visualization" internship as originally guessed; it's a FoodTrends/customer-preference analysis program via Infosys Springboard.

### 4.3 Django / BCT Program
- **Status:** Confirmed as a separate program from the Infosys FoodTrends internship (4.2). Dates, provider, and content still needed.

---

## 5. Achievements / Certifications

1. **UEMCOS 2023** — Certificate of Participation for presenting a paper ("Development of IoT Based Monitoring System in Smart Agriculture") at the 5th International Conference on Sensors & Transducers, organized by IEM/UEM, Oct 11–13, 2023 (virtual mode). Co-presenters: Jinnat Saba, Soumyata Singh. Linked: `/certificates/uemcos-2023-certificate.jpeg`.

2. **IHMMC 2025 (Innovative Hardware Model Making Competition)** — International Level — Certificate of Participation for the project "Drip2Sip," Asansol Engineering College (organized by AEC Hardware Club), March 6–7, 2025.

3. **Infosys Springboard — Internship 6.0 (B11) FoodTrends** — Certificate of Completion, Dec 22, 2025 – Feb 25, 2026 (issued April 8, 2026). Linked: `/certificates/infosys-springboard-internship-certificate.pdf`.

4. **SURE Trust / AICTE — VLSI Designing Internship** — official offer letter (Nov 4, 2025 start, 6 months); completion certificate pending at time of writing (issued after internship evaluation, per offer letter terms). Linked: `/certificates/sure-trust-aicte-offer-letter.jpeg` (offer letter — swap for the completion certificate once issued).

5. **Publication:** "Development of IoT Based Monitoring System in Smart Agriculture" — *American Journal of Electronics & Communication*, Vol. IV(4), pp. 9–16, April 2024. Linked: `/certificates/smart-agriculture-iot-publication.pdf`.

6. **Design Fusion** — 3rd Position, Narula Institute of Technology, Jan 30, 2024. Linked: Google Drive certificate.

**Document links added to project cards:** Drip 2 Sip → the full paper write-up (`drip2sip-paper.pdf`, converted from the submitted .docx) rather than the IHMMC certificate, since the award proof already lives on the Achievements entry above. Air Quality Enhancing System → its paper write-up (`air-quality-enhancing-paper.pdf`). Smart Agriculture IoT → the published paper PDF.

---

## 6. Still Missing / Open Items

- [x] Fire Bot — presentation deck linked as the project's supporting document (Google Slides link, `documentUrl` on the `fire-extinguisher-bot` card). GitHub repo / live demo still not available.
- [x] Wearable Eye/Head Movement AI System — added as a featured project card (`eye-head-movement-ai`), with the write-up doc linked as `documentUrl` (Google Docs link).
- [x] PicoRV32 VLSI — cross-checked against Assignment-3 (full signoff report with constraint verification, floorplan/placement/CTS/routing GUI exploration, standard-cell dimensions). All headline metrics already reflected in section 3.1 above and in `data/vlsi.ts` project card; no numeric changes needed.
- [ ] OpenGenius — which API/NLP approach powers correction, and any accuracy metrics
- [ ] Prepare Buddy — resume parsing method, question-gen approach, any usage metrics
- [ ] Django/BCT program — dates + description (confirmed distinct from Infosys FoodTrends)
- [x] Resume PDF — added at `/public/resume.pdf`, generated from this reference doc (one-page, Education/Skills/Experience/Projects/Achievements). `site.resumeUrl` already pointed here; Hero and Contact "Download Resume" buttons now work.
- [x] Codebase TODO sweep (per README checklist) — `data/projects.ts`, `data/vlsi.ts`, `data/experience.ts`, `data/achievements.ts`, `data/about.ts` all confirmed filled with real content (not placeholders). `app/layout.tsx` `metadataBase` set to a Vercel-style placeholder (`https://shams-tanveer-portfolio.vercel.app`) pending your actual deployed URL.
- [x] Project screenshots — removed. They didn't suit the card design, so `ProjectCard.tsx` no longer renders an image on the front face; cards are text/metrics only now. `screenshotUrl` stays on the `Project` type/data as a dead, unused field (safe to ignore or delete later); the actual image files are still sitting in `/public/projects/` if ever wanted back.
- [x] Project card flip behavior (touch) — fixed. Tap flips a card to its back; tapping the back face flips it back to the front **except** tapping the small document icon, which opens the document in a new tab instead of flipping. Previously the whole back face was a link, so any tap on it both opened the document and flipped the card — now only the icon is a link, and `pointerEvents` is toggled per-face off `isFlipped` so the hidden face can't steal taps on mobile.
- [x] SURE Trust / AICTE VLSI internship — remains an offer letter (completion cert still pending). The Google Drive link provided is actually a different achievement — see below.
- [x] Design Fusion — 3rd Position, Narula Institute of Technology, Jan 2024. Added as a new achievement entry with the Google Drive certificate link.
- [ ] Decision: swap "Organic Air Purifier" project slot for the real "Air Quality Enhancing System" paper (recommended — same project)
- [ ] Decision: whether IoT Smart Agriculture paper gets its own project card or just an "achievements/publications" mention (recommended: its own card, since it's a peer-reviewed publication)

---

*End of reference. To use in a new chat: upload this file and say "use this to update my portfolio codebase" — Claude will read it and apply everything directly to the data files without needing you to re-paste anything.*
