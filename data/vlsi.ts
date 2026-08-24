export type FlowStage = {
  code: string;
  name: string;
  description: string;
};

export const flowStages: FlowStage[] = [
  { code: "RTL", name: "RTL Design", description: "Verilog description of PicoRV32 core logic." },
  { code: "SYN", name: "Synthesis", description: "RTL mapped to sky130A standard cells." },
  { code: "FP", name: "Floorplan", description: "Core/die area, utilization, and I/O planning." },
  { code: "PL", name: "Placement", description: "Standard cells placed to minimize wirelength." },
  { code: "CTS", name: "Clock Tree Synthesis", description: "Balanced clock distribution, skew control." },
  { code: "RT", name: "Routing", description: "Detailed + global routing of all nets." },
  { code: "SO", name: "Signoff", description: "STA, DRC, LVS, and power/area signoff checks." },
];

export type SignoffMetric = {
  label: string;
  value: string;
  unit?: string;
};

// Real PicoRV32 signoff numbers from the OpenLane run (SURE Trust VLSI internship, Nov 2025 - May 2026).
export const signoffMetrics: SignoffMetric[] = [
  { label: "Max Frequency", value: "147.06", unit: "MHz" },
  { label: "Worst Slack (Setup)", value: "+10.71", unit: "ns" },
  { label: "Signoff Clock", value: "50", unit: "MHz" },
  { label: "Core Area", value: "199,531", unit: "µm²" },
  { label: "Utilization", value: "50.30", unit: "%" },
  { label: "Aspect Ratio", value: "0.70", unit: "" },
];

export const pdkNode = "sky130A"; // SkyWater 130nm open-source PDK
