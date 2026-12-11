/*
  PROJECTS.JS
  -----------
  To add a new project, copy one object below (including the curly braces),
  paste it at the top of the PROJECTS array, and edit the fields.

  {
    id: "unique-slug",                         // lowercase, no spaces
    category: "Hardware & PCB",                 // must match a category used below,
                                                 // or a brand new one (it becomes a filter pill automatically)
    badge: "Short recognition or role label",   // optional, shown on the card - leave "" to skip
    date: "Month Year - Present",
    title: "Project Title",
    summary: "One or two sentence summary shown on the card.",
    details: [
      "First technical bullet point for the modal.",
      "Second technical bullet point for the modal."
    ],
    tech: ["Tech 1", "Tech 2", "Tech 3"],
    github: "https://github.com/B0UNDLE55",     // leave "" to hide the GitHub link
    image: ""                                   // e.g. "./assets/project-name.jpg" - leave "" for the placeholder
  }

  That's it - script.js reads this array and builds everything else automatically.
*/

const PROJECTS = [
  {
    id: "biomist",
    category: "Hardware & PCB",
    badge: "2x Award Winner: Master Pitcher & Innovate to Impact Catalyst Award",
    date: "Sep 2026 - Present",
    title: "Automated Bioenzymatic Odour Control System (Biomist)",
    summary: "Autonomous, solar-powered hardware prototype that detects and neutralizes high-traffic public waste odours using closed-loop gas sensing and micro-pump actuation.",
    details: [
      "Engineered an off-grid solar harvesting and power-regulation pipeline (6V 5W solar panel, TP4056 Li-Ion charge protection, 3000mAh 18650 cell, MT3608 5-6V boost rail for pump actuation, and regulated 3.3V logic rail).",
      "Designed PCB schematics in KiCad integrating a Bosch BME688 AI gas sensor (I2C) and an IRLZ44N low-side MOSFET pump driver with 1N4007 flyback diode protection.",
      "Modeled custom 3D enclosures, fluid reservoirs, and precision spray nozzle mounts in Onshape, and programmed threshold-based microcontroller firmware on ESP32-C3."
    ],
    tech: ["Python", "Embedded C", "ESP32-C3", "KiCad", "Onshape", "BME688 Sensor"],
    github: "https://github.com/B0UNDLE55",
    image: ""
  },
  {
    id: "metrocketry-avionics",
    category: "Hardware & PCB",
    badge: "TMU Rocketry Design Team",
    date: "Sep 2026 - Present",
    title: "MetRocketry: Avionics & Flight Controller PCB",
    summary: "Multi-layer schematic capture and PCB layout interfacing a 3-axis magnetometer with an STM32 microcontroller for rocket flight telemetry.",
    details: [
      "Designed multi-layer schematics and PCB layouts in KiCad to interface an MMC5983MA 3-axis magnetometer with an STM32 microcontroller over high-speed serial communication protocols.",
      "Collaborated across payload and flight software sub-teams to define telemetry data rate limits, signal integrity constraints, and avionics sensor integration requirements."
    ],
    tech: ["KiCad", "STM32", "SolidWorks", "SPI / I2C", "Avionics", "GitHub"],
    github: "https://github.com/B0UNDLE55",
    image: ""
  },
  {
    id: "helionav",
    category: "Software & Data",
    badge: "Aerospace Data & ML Pipeline",
    date: "Aug 2026 - Present",
    title: "HelioNav: Orbital Debris Risk & Trajectory Predictor",
    summary: "Automated Python ETL pipeline and probabilistic collision-risk engine tracking high-risk Low Earth Orbit (LEO) space debris for safe launch trajectory planning.",
    details: [
      "Engineered an automated Python ETL data pipeline to ingest live Two-Line Element (TLE) satellite telemetry via the Space-Track API for real-time orbital tracking of 25-75+ large, fast-moving debris objects.",
      "Implemented the Kessler machine learning framework with NumPy and Pandas to run probabilistic inference on spacecraft conjunction events and map high-density debris zones in LEO."
    ],
    tech: ["Python", "Kessler ML", "NumPy", "Pandas", "Space-Track API", "ETL"],
    github: "https://github.com/B0UNDLE55",
    image: ""
  },
  {
    id: "wakey-wakey",
    category: "Embedded & Firmware",
    badge: "Embedded Hardware Prototype",
    date: "2026",
    title: "Wakey-Wakey: Smart Bed-Occupancy Hardware Alarm",
    summary: "Closed-loop ultrasonic occupancy-sensing alarm system programmed to stay active until the user physically leaves bed.",
    details: [
      "Built an embedded hardware prototype using an Elegoo Uno R3 (Arduino), ultrasonic distance sensor, and passive buzzer.",
      "Programmed real-time distance filtering and state-machine logic so the alarm triggers during scheduled wake windows and cannot be silenced until bed occupancy clears."
    ],
    tech: ["C / C++", "Arduino (Elegoo Uno R3)", "Ultrasonic Sensor", "Hardware Prototyping"],
    github: "https://github.com/B0UNDLE55",
    image: ""
  }
];
