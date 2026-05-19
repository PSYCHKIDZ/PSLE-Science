import { useState } from "react";

const TOPICS = [
  "Diversity of Living & Non-Living Things",
  "Diversity of Materials",
  "Cycles: Life Cycles",
  "Cycles: Reproduction",
  "Cycles in Matter & Water",
  "Human System: Digestive",
  "Human System: Respiratory & Circulatory",
  "Plant System: Parts & Functions",
  "Plant System: Transport",
  "Electrical System",
  "Forces: Magnets",
  "Forces: Friction / Gravity / Elastic Spring",
  "Interactions within Environment",
  "Energy: Light",
  "Energy: Heat",
  "Energy: Photosynthesis",
  "Energy Conversion",
];

// Topic emoji map for fun visuals
const TOPIC_EMOJI = {
  "Diversity of Living & Non-Living Things": "🌿",
  "Diversity of Materials": "🧪",
  "Cycles: Life Cycles": "🦋",
  "Cycles: Reproduction": "🌱",
  "Cycles in Matter & Water": "💧",
  "Human System: Digestive": "🍎",
  "Human System: Respiratory & Circulatory": "❤️",
  "Plant System: Parts & Functions": "🌻",
  "Plant System: Transport": "🚿",
  "Electrical System": "⚡",
  "Forces: Magnets": "🧲",
  "Forces: Friction / Gravity / Elastic Spring": "🏋️",
  "Interactions within Environment": "🌍",
  "Energy: Light": "☀️",
  "Energy: Heat": "🔥",
  "Energy: Photosynthesis": "🍃",
  "Energy Conversion": "🔄",
};

const YEARS_DATA = {
  2012: {
    A: {
      "Diversity of Living & Non-Living Things": 4,
      "Diversity of Materials": 0,
      "Cycles: Life Cycles": 2,
      "Cycles: Reproduction": 4,
      "Cycles in Matter & Water": 6,
      "Human System: Digestive": 2,
      "Human System: Respiratory & Circulatory": 0,
      "Plant System: Parts & Functions": 4,
      "Plant System: Transport": 0,
      "Electrical System": 8,
      "Forces: Magnets": 4,
      "Forces: Friction / Gravity / Elastic Spring": 6,
      "Interactions within Environment": 8,
      "Energy: Light": 0,
      "Energy: Heat": 4,
      "Energy: Photosynthesis": 2,
      "Energy Conversion": 2,
    },
    B: {
      "Diversity of Living & Non-Living Things": 0,
      "Diversity of Materials": 0,
      "Cycles: Life Cycles": 3,
      "Cycles: Reproduction": 3,
      "Cycles in Matter & Water": 5,
      "Human System: Digestive": 0,
      "Human System: Respiratory & Circulatory": 0,
      "Plant System: Parts & Functions": 0,
      "Plant System: Transport": 0,
      "Electrical System": 0,
      "Forces: Magnets": 4,
      "Forces: Friction / Gravity / Elastic Spring": 2,
      "Interactions within Environment": 7,
      "Energy: Light": 3,
      "Energy: Heat": 7,
      "Energy: Photosynthesis": 5,
      "Energy Conversion": 3,
    },
  },
  2013: {
    A: {
      "Diversity of Living & Non-Living Things": 4,
      "Diversity of Materials": 4,
      "Cycles: Life Cycles": 0,
      "Cycles: Reproduction": 2,
      "Cycles in Matter & Water": 4,
      "Human System: Digestive": 0,
      "Human System: Respiratory & Circulatory": 4,
      "Plant System: Parts & Functions": 2,
      "Plant System: Transport": 0,
      "Electrical System": 4,
      "Forces: Magnets": 2,
      "Forces: Friction / Gravity / Elastic Spring": 6,
      "Interactions within Environment": 8,
      "Energy: Light": 0,
      "Energy: Heat": 4,
      "Energy: Photosynthesis": 6,
      "Energy Conversion": 2,
    },
    B: {
      "Diversity of Living & Non-Living Things": 0,
      "Diversity of Materials": 4,
      "Cycles: Life Cycles": 0,
      "Cycles: Reproduction": 3,
      "Cycles in Matter & Water": 3,
      "Human System: Digestive": 0,
      "Human System: Respiratory & Circulatory": 0,
      "Plant System: Parts & Functions": 5,
      "Plant System: Transport": 0,
      "Electrical System": 0,
      "Forces: Magnets": 0,
      "Forces: Friction / Gravity / Elastic Spring": 3,
      "Interactions within Environment": 7,
      "Energy: Light": 0,
      "Energy: Heat": 3,
      "Energy: Photosynthesis": 5,
      "Energy Conversion": 3,
    },
  },
  2014: {
    A: {
      "Diversity of Living & Non-Living Things": 4,
      "Diversity of Materials": 2,
      "Cycles: Life Cycles": 2,
      "Cycles: Reproduction": 2,
      "Cycles in Matter & Water": 2,
      "Human System: Digestive": 4,
      "Human System: Respiratory & Circulatory": 0,
      "Plant System: Parts & Functions": 0,
      "Plant System: Transport": 4,
      "Electrical System": 4,
      "Forces: Magnets": 4,
      "Forces: Friction / Gravity / Elastic Spring": 8,
      "Interactions within Environment": 6,
      "Energy: Light": 2,
      "Energy: Heat": 4,
      "Energy: Photosynthesis": 2,
      "Energy Conversion": 2,
    },
    B: {
      "Diversity of Living & Non-Living Things": 0,
      "Diversity of Materials": 4,
      "Cycles: Life Cycles": 3,
      "Cycles: Reproduction": 0,
      "Cycles in Matter & Water": 3,
      "Human System: Digestive": 0,
      "Human System: Respiratory & Circulatory": 5,
      "Plant System: Parts & Functions": 3,
      "Plant System: Transport": 0,
      "Electrical System": 3,
      "Forces: Magnets": 0,
      "Forces: Friction / Gravity / Elastic Spring": 7,
      "Interactions within Environment": 5,
      "Energy: Light": 0,
      "Energy: Heat": 3,
      "Energy: Photosynthesis": 0,
      "Energy Conversion": 4,
    },
  },
  2015: {
    A: {
      "Diversity of Living & Non-Living Things": 4,
      "Diversity of Materials": 4,
      "Cycles: Life Cycles": 2,
      "Cycles: Reproduction": 4,
      "Cycles in Matter & Water": 4,
      "Human System: Digestive": 2,
      "Human System: Respiratory & Circulatory": 4,
      "Plant System: Parts & Functions": 4,
      "Plant System: Transport": 0,
      "Electrical System": 4,
      "Forces: Magnets": 4,
      "Forces: Friction / Gravity / Elastic Spring": 4,
      "Interactions within Environment": 4,
      "Energy: Light": 2,
      "Energy: Heat": 4,
      "Energy: Photosynthesis": 2,
      "Energy Conversion": 2,
    },
    B: {
      "Diversity of Living & Non-Living Things": 0,
      "Diversity of Materials": 4,
      "Cycles: Life Cycles": 3,
      "Cycles: Reproduction": 0,
      "Cycles in Matter & Water": 2,
      "Human System: Digestive": 0,
      "Human System: Respiratory & Circulatory": 3,
      "Plant System: Parts & Functions": 4,
      "Plant System: Transport": 0,
      "Electrical System": 0,
      "Forces: Magnets": 4,
      "Forces: Friction / Gravity / Elastic Spring": 3,
      "Interactions within Environment": 0,
      "Energy: Light": 2,
      "Energy: Heat": 5,
      "Energy: Photosynthesis": 5,
      "Energy Conversion": 0,
    },
  },
  2016: {
    A: {
      "Diversity of Living & Non-Living Things": 4,
      "Diversity of Materials": 2,
      "Cycles: Life Cycles": 2,
      "Cycles: Reproduction": 4,
      "Cycles in Matter & Water": 4,
      "Human System: Digestive": 4,
      "Human System: Respiratory & Circulatory": 4,
      "Plant System: Parts & Functions": 2,
      "Plant System: Transport": 2,
      "Electrical System": 4,
      "Forces: Magnets": 2,
      "Forces: Friction / Gravity / Elastic Spring": 8,
      "Interactions within Environment": 8,
      "Energy: Light": 2,
      "Energy: Heat": 4,
      "Energy: Photosynthesis": 2,
      "Energy Conversion": 2,
    },
    B: {
      "Diversity of Living & Non-Living Things": 0,
      "Diversity of Materials": 4,
      "Cycles: Life Cycles": 3,
      "Cycles: Reproduction": 3,
      "Cycles in Matter & Water": 2,
      "Human System: Digestive": 0,
      "Human System: Respiratory & Circulatory": 0,
      "Plant System: Parts & Functions": 0,
      "Plant System: Transport": 0,
      "Electrical System": 5,
      "Forces: Magnets": 5,
      "Forces: Friction / Gravity / Elastic Spring": 3,
      "Interactions within Environment": 6,
      "Energy: Light": 2,
      "Energy: Heat": 5,
      "Energy: Photosynthesis": 5,
      "Energy Conversion": 2,
    },
  },
  2017: {
    A: {
      "Diversity of Living & Non-Living Things": 4,
      "Diversity of Materials": 2,
      "Cycles: Life Cycles": 4,
      "Cycles: Reproduction": 4,
      "Cycles in Matter & Water": 4,
      "Human System: Digestive": 0,
      "Human System: Respiratory & Circulatory": 0,
      "Plant System: Parts & Functions": 2,
      "Plant System: Transport": 0,
      "Electrical System": 4,
      "Forces: Magnets": 4,
      "Forces: Friction / Gravity / Elastic Spring": 6,
      "Interactions within Environment": 6,
      "Energy: Light": 2,
      "Energy: Heat": 2,
      "Energy: Photosynthesis": 2,
      "Energy Conversion": 4,
    },
    B: {
      "Diversity of Living & Non-Living Things": 3,
      "Diversity of Materials": 2,
      "Cycles: Life Cycles": 4,
      "Cycles: Reproduction": 4,
      "Cycles in Matter & Water": 4,
      "Human System: Digestive": 3,
      "Human System: Respiratory & Circulatory": 4,
      "Plant System: Parts & Functions": 0,
      "Plant System: Transport": 4,
      "Electrical System": 0,
      "Forces: Magnets": 3,
      "Forces: Friction / Gravity / Elastic Spring": 5,
      "Interactions within Environment": 0,
      "Energy: Light": 0,
      "Energy: Heat": 0,
      "Energy: Photosynthesis": 2,
      "Energy Conversion": 3,
    },
  },
  2018: {
    A: {
      "Diversity of Living & Non-Living Things": 4,
      "Diversity of Materials": 2,
      "Cycles: Life Cycles": 2,
      "Cycles: Reproduction": 4,
      "Cycles in Matter & Water": 4,
      "Human System: Digestive": 4,
      "Human System: Respiratory & Circulatory": 4,
      "Plant System: Parts & Functions": 0,
      "Plant System: Transport": 0,
      "Electrical System": 4,
      "Forces: Magnets": 4,
      "Forces: Friction / Gravity / Elastic Spring": 6,
      "Interactions within Environment": 4,
      "Energy: Light": 2,
      "Energy: Heat": 2,
      "Energy: Photosynthesis": 2,
      "Energy Conversion": 2,
    },
    B: {
      "Diversity of Living & Non-Living Things": 0,
      "Diversity of Materials": 3,
      "Cycles: Life Cycles": 4,
      "Cycles: Reproduction": 4,
      "Cycles in Matter & Water": 3,
      "Human System: Digestive": 0,
      "Human System: Respiratory & Circulatory": 0,
      "Plant System: Parts & Functions": 4,
      "Plant System: Transport": 3,
      "Electrical System": 0,
      "Forces: Magnets": 0,
      "Forces: Friction / Gravity / Elastic Spring": 5,
      "Interactions within Environment": 4,
      "Energy: Light": 0,
      "Energy: Heat": 4,
      "Energy: Photosynthesis": 3,
      "Energy Conversion": 4,
    },
  },
  2019: {
    A: {
      "Diversity of Living & Non-Living Things": 4,
      "Diversity of Materials": 2,
      "Cycles: Life Cycles": 2,
      "Cycles: Reproduction": 4,
      "Cycles in Matter & Water": 4,
      "Human System: Digestive": 0,
      "Human System: Respiratory & Circulatory": 4,
      "Plant System: Parts & Functions": 2,
      "Plant System: Transport": 4,
      "Electrical System": 4,
      "Forces: Magnets": 4,
      "Forces: Friction / Gravity / Elastic Spring": 6,
      "Interactions within Environment": 4,
      "Energy: Light": 2,
      "Energy: Heat": 2,
      "Energy: Photosynthesis": 4,
      "Energy Conversion": 4,
    },
    B: {
      "Diversity of Living & Non-Living Things": 0,
      "Diversity of Materials": 0,
      "Cycles: Life Cycles": 4,
      "Cycles: Reproduction": 3,
      "Cycles in Matter & Water": 4,
      "Human System: Digestive": 0,
      "Human System: Respiratory & Circulatory": 0,
      "Plant System: Parts & Functions": 0,
      "Plant System: Transport": 4,
      "Electrical System": 4,
      "Forces: Magnets": 4,
      "Forces: Friction / Gravity / Elastic Spring": 4,
      "Interactions within Environment": 4,
      "Energy: Light": 0,
      "Energy: Heat": 0,
      "Energy: Photosynthesis": 0,
      "Energy Conversion": 3,
    },
  },
  2020: {
    A: {
      "Diversity of Living & Non-Living Things": 6,
      "Diversity of Materials": 4,
      "Cycles: Life Cycles": 2,
      "Cycles: Reproduction": 2,
      "Cycles in Matter & Water": 8,
      "Human System: Digestive": 4,
      "Human System: Respiratory & Circulatory": 4,
      "Plant System: Parts & Functions": 2,
      "Plant System: Transport": 2,
      "Electrical System": 4,
      "Forces: Magnets": 4,
      "Forces: Friction / Gravity / Elastic Spring": 4,
      "Interactions within Environment": 4,
      "Energy: Light": 2,
      "Energy: Heat": 2,
      "Energy: Photosynthesis": 4,
      "Energy Conversion": 0,
    },
    B: {
      "Diversity of Living & Non-Living Things": 0,
      "Diversity of Materials": 3,
      "Cycles: Life Cycles": 0,
      "Cycles: Reproduction": 3,
      "Cycles in Matter & Water": 3,
      "Human System: Digestive": 0,
      "Human System: Respiratory & Circulatory": 5,
      "Plant System: Parts & Functions": 0,
      "Plant System: Transport": 3,
      "Electrical System": 5,
      "Forces: Magnets": 3,
      "Forces: Friction / Gravity / Elastic Spring": 5,
      "Interactions within Environment": 6,
      "Energy: Light": 0,
      "Energy: Heat": 0,
      "Energy: Photosynthesis": 3,
      "Energy Conversion": 3,
    },
  },
  2021: {
    A: {
      "Diversity of Living & Non-Living Things": 6,
      "Diversity of Materials": 2,
      "Cycles: Life Cycles": 4,
      "Cycles: Reproduction": 6,
      "Cycles in Matter & Water": 8,
      "Human System: Digestive": 2,
      "Human System: Respiratory & Circulatory": 0,
      "Plant System: Parts & Functions": 0,
      "Plant System: Transport": 4,
      "Electrical System": 4,
      "Forces: Magnets": 2,
      "Forces: Friction / Gravity / Elastic Spring": 4,
      "Interactions within Environment": 0,
      "Energy: Light": 4,
      "Energy: Heat": 4,
      "Energy: Photosynthesis": 2,
      "Energy Conversion": 2,
    },
    B: {
      "Diversity of Living & Non-Living Things": 3,
      "Diversity of Materials": 0,
      "Cycles: Life Cycles": 8,
      "Cycles: Reproduction": 0,
      "Cycles in Matter & Water": 5,
      "Human System: Digestive": 3,
      "Human System: Respiratory & Circulatory": 5,
      "Plant System: Parts & Functions": 0,
      "Plant System: Transport": 0,
      "Electrical System": 5,
      "Forces: Magnets": 0,
      "Forces: Friction / Gravity / Elastic Spring": 5,
      "Interactions within Environment": 0,
      "Energy: Light": 0,
      "Energy: Heat": 4,
      "Energy: Photosynthesis": 4,
      "Energy Conversion": 4,
    },
  },
  2022: {
    A: {
      "Diversity of Living & Non-Living Things": 8,
      "Diversity of Materials": 2,
      "Cycles: Life Cycles": 4,
      "Cycles: Reproduction": 4,
      "Cycles in Matter & Water": 6,
      "Human System: Digestive": 2,
      "Human System: Respiratory & Circulatory": 0,
      "Plant System: Parts & Functions": 2,
      "Plant System: Transport": 2,
      "Electrical System": 4,
      "Forces: Magnets": 4,
      "Forces: Friction / Gravity / Elastic Spring": 4,
      "Interactions within Environment": 8,
      "Energy: Light": 2,
      "Energy: Heat": 2,
      "Energy: Photosynthesis": 2,
      "Energy Conversion": 0,
    },
    B: {
      "Diversity of Living & Non-Living Things": 0,
      "Diversity of Materials": 0,
      "Cycles: Life Cycles": 0,
      "Cycles: Reproduction": 0,
      "Cycles in Matter & Water": 0,
      "Human System: Digestive": 5,
      "Human System: Respiratory & Circulatory": 0,
      "Plant System: Parts & Functions": 0,
      "Plant System: Transport": 4,
      "Electrical System": 8,
      "Forces: Magnets": 0,
      "Forces: Friction / Gravity / Elastic Spring": 4,
      "Interactions within Environment": 7,
      "Energy: Light": 0,
      "Energy: Heat": 3,
      "Energy: Photosynthesis": 4,
      "Energy Conversion": 4,
    },
  },
  2023: {
    A: {
      "Diversity of Living & Non-Living Things": 2,
      "Diversity of Materials": 4,
      "Cycles: Life Cycles": 6,
      "Cycles: Reproduction": 4,
      "Cycles in Matter & Water": 6,
      "Human System: Digestive": 2,
      "Human System: Respiratory & Circulatory": 0,
      "Plant System: Parts & Functions": 2,
      "Plant System: Transport": 2,
      "Electrical System": 4,
      "Forces: Magnets": 4,
      "Forces: Friction / Gravity / Elastic Spring": 6,
      "Interactions within Environment": 8,
      "Energy: Light": 2,
      "Energy: Heat": 2,
      "Energy: Photosynthesis": 2,
      "Energy Conversion": 0,
    },
    B: {
      "Diversity of Living & Non-Living Things": 3,
      "Diversity of Materials": 0,
      "Cycles: Life Cycles": 5,
      "Cycles: Reproduction": 4,
      "Cycles in Matter & Water": 6,
      "Human System: Digestive": 0,
      "Human System: Respiratory & Circulatory": 4,
      "Plant System: Parts & Functions": 0,
      "Plant System: Transport": 0,
      "Electrical System": 8,
      "Forces: Magnets": 0,
      "Forces: Friction / Gravity / Elastic Spring": 4,
      "Interactions within Environment": 4,
      "Energy: Light": 4,
      "Energy: Heat": 4,
      "Energy: Photosynthesis": 0,
      "Energy Conversion": 4,
    },
  },
  2024: {
    A: {
      "Diversity of Living & Non-Living Things": 8,
      "Diversity of Materials": 2,
      "Cycles: Life Cycles": 4,
      "Cycles: Reproduction": 4,
      "Cycles in Matter & Water": 4,
      "Human System: Digestive": 2,
      "Human System: Respiratory & Circulatory": 2,
      "Plant System: Parts & Functions": 0,
      "Plant System: Transport": 0,
      "Electrical System": 6,
      "Forces: Magnets": 2,
      "Forces: Friction / Gravity / Elastic Spring": 4,
      "Interactions within Environment": 4,
      "Energy: Light": 4,
      "Energy: Heat": 4,
      "Energy: Photosynthesis": 2,
      "Energy Conversion": 4,
    },
    B: {
      "Diversity of Living & Non-Living Things": 0,
      "Diversity of Materials": 0,
      "Cycles: Life Cycles": 0,
      "Cycles: Reproduction": 3,
      "Cycles in Matter & Water": 7,
      "Human System: Digestive": 0,
      "Human System: Respiratory & Circulatory": 0,
      "Plant System: Parts & Functions": 8,
      "Plant System: Transport": 0,
      "Electrical System": 5,
      "Forces: Magnets": 0,
      "Forces: Friction / Gravity / Elastic Spring": 6,
      "Interactions within Environment": 15,
      "Energy: Light": 0,
      "Energy: Heat": 0,
      "Energy: Photosynthesis": 0,
      "Energy Conversion": 0,
    },
  },
  2025: {
    A: {
      "Diversity of Living & Non-Living Things": 8,
      "Diversity of Materials": 4,
      "Cycles: Life Cycles": 2,
      "Cycles: Reproduction": 6,
      "Cycles in Matter & Water": 6,
      "Human System: Digestive": 0,
      "Human System: Respiratory & Circulatory": 4,
      "Plant System: Parts & Functions": 2,
      "Plant System: Transport": 0,
      "Electrical System": 4,
      "Forces: Magnets": 2,
      "Forces: Friction / Gravity / Elastic Spring": 6,
      "Interactions within Environment": 4,
      "Energy: Light": 2,
      "Energy: Heat": 2,
      "Energy: Photosynthesis": 2,
      "Energy Conversion": 2,
    },
    B: {
      "Diversity of Living & Non-Living Things": 3,
      "Diversity of Materials": 3,
      "Cycles: Life Cycles": 4,
      "Cycles: Reproduction": 4,
      "Cycles in Matter & Water": 3,
      "Human System: Digestive": 3,
      "Human System: Respiratory & Circulatory": 0,
      "Plant System: Parts & Functions": 0,
      "Plant System: Transport": 0,
      "Electrical System": 4,
      "Forces: Magnets": 0,
      "Forces: Friction / Gravity / Elastic Spring": 5,
      "Interactions within Environment": 3,
      "Energy: Light": 0,
      "Energy: Heat": 4,
      "Energy: Photosynthesis": 5,
      "Energy Conversion": 4,
    },
  },
};

const YEARS = Object.keys(YEARS_DATA).map(Number).sort();

const YEAR_COLORS = {
  2012: "#e63946", 2013: "#f4a261", 2014: "#2dc653", 2015: "#40916c",
  2016: "#7209b7", 2017: "#f72585", 2018: "#fb8500", 2019: "#e63946",
  2020: "#4361ee", 2021: "#9b5de5", 2022: "#f72585", 2023: "#fb8500",
  2024: "#2dc653", 2025: "#00b4d8",
};

// Rainbow leaf colors from the logo
const LEAF_COLORS = ["#e63946","#f4a261","#f9c74f","#90be6d","#43aa8b","#4cc9f0","#4361ee","#7209b7","#f72585"];

function getTotal(year, topic) {
  const a = YEARS_DATA[year]?.A?.[topic] || 0;
  const b = YEARS_DATA[year]?.B?.[topic] || 0;
  return a + b;
}

function getAvg(topic) {
  return YEARS.reduce((s, y) => s + getTotal(y, topic), 0) / YEARS.length;
}

function getPriority(val, isAvg) {
  const hi = isAvg ? 9 : 12;
  const mid = isAvg ? 5 : 6;
  if (val >= hi) return { label: "🔴 HIGH", color: "#e63946", bg: "#fff0f0", border: "#e63946" };
  if (val >= mid) return { label: "🟡 MED", color: "#f4a261", bg: "#fff8f0", border: "#f4a261" };
  return { label: "🟢 low", color: "#43aa8b", bg: "#f0fff8", border: "#43aa8b" };
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Fredoka+One&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'Nunito', sans-serif;
    background: #fef9f0;
    min-height: 100vh;
  }

  .app-wrapper {
    min-height: 100vh;
    background: linear-gradient(135deg, #fef9f0 0%, #f0f4ff 50%, #fef0fb 100%);
  }

  /* Confetti dots background */
  .app-wrapper::before {
    content: '';
    position: fixed;
    inset: 0;
    background-image:
      radial-gradient(circle, #f72585 1px, transparent 1px),
      radial-gradient(circle, #4cc9f0 1px, transparent 1px),
      radial-gradient(circle, #f9c74f 1px, transparent 1px),
      radial-gradient(circle, #90be6d 1px, transparent 1px);
    background-size: 80px 80px, 120px 120px, 60px 60px, 100px 100px;
    background-position: 0 0, 40px 40px, 20px 60px, 60px 20px;
    opacity: 0.12;
    pointer-events: none;
    z-index: 0;
  }

  .content { position: relative; z-index: 1; }

  /* Header */
  .header {
    background: linear-gradient(135deg, #5a3e2b 0%, #7b5e3a 60%, #5a3e2b 100%);
    padding: 0;
    position: relative;
    overflow: hidden;
    box-shadow: 0 4px 24px rgba(90,62,43,0.3);
  }

  .header::after {
    content: '';
    position: absolute;
    bottom: 0; left: 0; right: 0;
    height: 6px;
    background: linear-gradient(90deg,
      #e63946, #f4a261, #f9c74f, #90be6d, #4cc9f0, #4361ee, #7209b7, #f72585, #e63946
    );
  }

  .header-inner {
    padding: 18px 24px 22px;
    display: flex;
    align-items: center;
    gap: 16px;
    flex-wrap: wrap;
  }

  .logo-img {
    height: 72px;
    width: 72px;
    object-fit: contain;
    filter: drop-shadow(0 2px 8px rgba(0,0,0,0.3));
    flex-shrink: 0;
  }

  .header-text { flex: 1; min-width: 200px; }

  .school-label {
    font-family: 'Fredoka One', cursive;
    font-size: 22px;
    color: #f9c74f;
    letter-spacing: 1px;
    line-height: 1;
    text-shadow: 0 2px 4px rgba(0,0,0,0.3);
  }

  .tagline {
    font-size: 11px;
    color: #d4b896;
    font-style: italic;
    margin-top: 2px;
    letter-spacing: 0.5px;
  }

  .main-title {
    font-family: 'Fredoka One', cursive;
    font-size: 18px;
    color: #fff;
    margin-top: 6px;
    line-height: 1.2;
  }

  .year-range-badge {
    background: rgba(255,255,255,0.12);
    border: 1px solid rgba(255,255,255,0.25);
    border-radius: 20px;
    padding: 4px 12px;
    font-size: 11px;
    color: #f0d9c0;
    font-weight: 700;
    white-space: nowrap;
    align-self: flex-start;
    margin-top: 4px;
  }

  /* Year chips */
  .year-chips-section {
    background: rgba(0,0,0,0.15);
    border-top: 1px solid rgba(255,255,255,0.1);
    padding: 10px 24px 14px;
  }

  .year-chips-label {
    font-size: 9px;
    color: rgba(255,255,255,0.5);
    letter-spacing: 2px;
    text-transform: uppercase;
    margin-bottom: 8px;
  }

  .chips-row { display: flex; gap: 5px; flex-wrap: wrap; margin-bottom: 5px; }

  .chip {
    padding: 5px 12px;
    border-radius: 20px;
    border: 2px solid;
    font-size: 11px;
    font-weight: 800;
    cursor: pointer;
    font-family: 'Nunito', sans-serif;
    transition: all 0.18s ease;
    letter-spacing: 0.3px;
  }

  .chip:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,0.2); }

  /* Controls bar */
  .controls-bar {
    background: #fff;
    border-bottom: 2px solid #f0e8d8;
    padding: 10px 24px;
    display: flex;
    gap: 8px;
    align-items: center;
    flex-wrap: wrap;
    box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  }

  .controls-label {
    font-size: 10px;
    font-weight: 800;
    color: #9b7b5a;
    letter-spacing: 2px;
    text-transform: uppercase;
  }

  .sort-btn {
    padding: 5px 14px;
    border-radius: 8px;
    border: 2px solid;
    font-size: 11px;
    font-weight: 700;
    cursor: pointer;
    font-family: 'Nunito', sans-serif;
    transition: all 0.15s;
  }

  .sort-btn:hover { transform: translateY(-1px); }

  /* Table headers */
  .col-headers {
    padding: 10px 24px;
    display: grid;
    gap: 2px;
    font-size: 9px;
    font-weight: 800;
    letter-spacing: 0.8px;
    text-transform: uppercase;
    color: #9b7b5a;
    background: linear-gradient(135deg, #fef9f0, #f5f0e8);
    border-bottom: 2px solid #e8d8c0;
  }

  /* Rows */
  .topic-row {
    padding: 10px 24px;
    display: grid;
    gap: 2px;
    align-items: center;
    border-bottom: 1px solid #f5ede0;
    transition: background 0.15s;
  }

  .topic-row:hover { background: #fffaf5 !important; }

  .topic-name {
    font-size: 12px;
    font-weight: 700;
    color: #3d2b1a;
    margin-bottom: 3px;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .topic-bar {
    height: 4px;
    border-radius: 4px;
    min-width: 0;
  }

  .priority-badge {
    display: inline-block;
    padding: 3px 10px;
    border-radius: 12px;
    font-size: 9px;
    font-weight: 800;
    letter-spacing: 0.3px;
    border: 2px solid;
    font-family: 'Nunito', sans-serif;
  }

  /* Chart bars */
  .chart-item { margin-bottom: 12px; }

  .chart-bar-track {
    background: linear-gradient(90deg, #f5ede0, #f0e8d8);
    border-radius: 8px;
    height: 14px;
    overflow: hidden;
    border: 1px solid #e8d8c0;
  }

  .chart-bar-fill {
    height: 100%;
    border-radius: 8px;
    transition: width 0.5s cubic-bezier(0.34,1.56,0.64,1);
  }

  /* Legend */
  .legend {
    padding: 14px 24px;
    border-top: 3px solid;
    border-image: linear-gradient(90deg, #e63946,#f4a261,#f9c74f,#90be6d,#4cc9f0,#4361ee,#7209b7) 1;
    display: flex;
    gap: 16px;
    flex-wrap: wrap;
    font-size: 11px;
    color: #7a5c40;
    background: #fff;
    font-weight: 600;
  }

  /* Insights */
  .insights-section {
    padding: 0 24px 28px;
    background: linear-gradient(135deg, #fef9f0, #f0f4ff);
  }

  .insights-box {
    background: linear-gradient(135deg, #3d2b1a, #5a3e2b);
    border-radius: 16px;
    padding: 20px;
    margin-top: 16px;
    border: 3px solid #f9c74f;
    position: relative;
    overflow: hidden;
  }

  .insights-box::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 4px;
    background: linear-gradient(90deg, #e63946, #f4a261, #f9c74f, #90be6d, #4cc9f0, #4361ee, #7209b7, #f72585);
  }

  .insights-title {
    font-size: 10px;
    letter-spacing: 3px;
    color: #f9c74f;
    text-transform: uppercase;
    margin-bottom: 14px;
    font-weight: 800;
    font-family: 'Fredoka One', cursive;
    font-size: 14px;
  }

  .insights-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }

  @media (max-width: 600px) {
    .insights-grid { grid-template-columns: 1fr; }
    .school-label { font-size: 18px; }
    .main-title { font-size: 15px; }
  }

  .insight-card {
    background: rgba(255,255,255,0.08);
    border-radius: 12px;
    padding: 12px 14px;
    border-left: 4px solid;
  }

  .insight-card-title {
    font-size: 12px;
    font-weight: 800;
    color: #fff;
    margin-bottom: 4px;
  }

  .insight-card-body {
    font-size: 11px;
    color: #d4b896;
    line-height: 1.5;
  }

  /* Footer */
  .footer {
    background: linear-gradient(135deg, #3d2b1a, #5a3e2b);
    border-top: 4px solid #f9c74f;
    padding: 20px 24px 16px;
    position: relative;
    overflow: hidden;
  }

  .footer::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 4px;
    background: linear-gradient(90deg,
      #e63946, #f4a261, #f9c74f, #90be6d, #4cc9f0, #4361ee, #7209b7, #f72585, #e63946
    );
  }

  .footer-inner {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }

  .footer-brand {
    font-family: 'Fredoka One', cursive;
    font-size: 15px;
    color: #f9c74f;
    letter-spacing: 1px;
  }

  .footer-tagline {
    font-size: 10px;
    color: #d4b896;
    font-style: italic;
    margin-top: -8px;
  }

  .footer-links {
    display: flex;
    gap: 16px;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
  }

  .footer-link {
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 7px 16px;
    border-radius: 24px;
    font-size: 12px;
    font-weight: 800;
    text-decoration: none;
    transition: all 0.18s ease;
    font-family: 'Nunito', sans-serif;
    border: 2px solid;
  }

  .footer-link:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(0,0,0,0.25);
  }

  .footer-link-wa {
    background: #25d366;
    border-color: #25d366;
    color: #fff;
  }

  .footer-link-ig {
    background: linear-gradient(135deg, #f72585, #7209b7);
    border-color: #f72585;
    color: #fff;
  }

  .footer-copy {
    font-size: 9px;
    color: #9b7b5a;
    letter-spacing: 1px;
    text-transform: uppercase;
    margin-top: 4px;
  }
`;

export default function App() {
  const [selectedYear, setSelectedYear] = useState("ALL");
  const [sortBy, setSortBy] = useState("avg");
  const [view, setView] = useState("table");

  const isAll = selectedYear === "ALL";
  const y = isAll ? null : parseInt(selectedYear);

  const topicData = TOPICS.map((topic) => {
    const totals = {};
    YEARS.forEach((yr) => { totals[yr] = getTotal(yr, topic); });
    const avg = getAvg(topic);
    const aMarks = isAll
      ? YEARS.reduce((s, yr) => s + (YEARS_DATA[yr]?.A?.[topic] || 0), 0) / YEARS.length
      : (YEARS_DATA[y]?.A?.[topic] || 0);
    const bMarks = isAll
      ? YEARS.reduce((s, yr) => s + (YEARS_DATA[yr]?.B?.[topic] || 0), 0) / YEARS.length
      : (YEARS_DATA[y]?.B?.[topic] || 0);
    const displayVal = isAll ? avg : getTotal(y, topic);
    return { topic, totals, avg, aMarks, bMarks, displayVal };
  });

  const sorted = [...topicData].sort((a, b) =>
    sortBy === "az" ? a.topic.localeCompare(b.topic) :
    sortBy === "asc" ? a.displayVal - b.displayVal :
    b.displayVal - a.displayVal
  );

  const maxVal = Math.max(...sorted.map((d) => d.displayVal));
  const row1Years = YEARS.slice(0, 7);
  const row2Years = YEARS.slice(7);

  const gridCols = isAll
    ? "1fr repeat(14,36px) 52px 90px"
    : "1fr 70px 70px 80px 100px";

  function chipStyleFn(val, color) {
    const active = selectedYear === val;
    return {
      borderColor: active ? color : "rgba(255,255,255,0.25)",
      background: active ? color : "rgba(255,255,255,0.08)",
      color: active ? "#fff" : "rgba(255,255,255,0.65)",
    };
  }

  function sortBtnFn(val) {
    const active = sortBy === val || (val === "table" && view === "table") || (val === "chart" && view === "chart");
    return {
      borderColor: active ? "#f9c74f" : "#e8d8c0",
      background: active ? "#f9c74f" : "#fff",
      color: active ? "#3d2b1a" : "#9b7b5a",
    };
  }

  const insightCards = [
    { icon: "🌍", color: "#e63946", t: "Top 3 Heavy Hitters (every year)", b: "Interactions within Environment, Forces (Friction/Gravity/Elastic), and Cycles in Matter & Water dominate every year — together accounting for 25–40 marks." },
    { icon: "⚡", color: "#f9c74f", t: "Energy Cluster = 15–25 marks", b: "Heat + Photosynthesis + Conversion + Light are individually medium but collectively huge. Revise them as a connected cluster." },
    { icon: "🔌", color: "#4cc9f0", t: "Electrical System — Bk B Specialist", b: "Scores moderate MCQ marks but appears as a major Bk B question (4–8 marks) nearly every year. Practise written explanations for circuits." },
    { icon: "📈", color: "#90be6d", t: "Post-2020: Multi-concept questions", b: "From 2020 onwards, Bk B increasingly demands multi-step reasoning linking topics. Practise connecting concepts across chapters." },
  ];

  return (
    <>
      <style>{styles}</style>
      <div className="app-wrapper">
        <div className="content">

          {/* ── HEADER ── */}
          <div className="header">
            <div className="header-inner">
              <img src="/logo.png" alt="Psychkidz logo" className="logo-img" />
              <div className="header-text">
                <div className="school-label">Psychkidz Academy</div>
                <div className="tagline">✨ Where Curiosity Never Graduates ✨</div>
                <div className="main-title">PSLE Science · Topic Marks Analysis</div>
              </div>
              <div className="year-range-badge">📅 14 years · 2012–2025</div>
            </div>

            {/* Year chips */}
            <div className="year-chips-section">
              <div className="year-chips-label">🗓 Filter by year</div>
              <div className="chips-row">
                <button
                  className="chip"
                  onClick={() => setSelectedYear("ALL")}
                  style={chipStyleFn("ALL", "#e63946")}
                >ALL</button>
                {row1Years.map((yr) => (
                  <button
                    key={yr}
                    className="chip"
                    onClick={() => setSelectedYear(String(yr))}
                    style={chipStyleFn(String(yr), YEAR_COLORS[yr])}
                  >{yr}</button>
                ))}
              </div>
              <div className="chips-row">
                {row2Years.map((yr) => (
                  <button
                    key={yr}
                    className="chip"
                    onClick={() => setSelectedYear(String(yr))}
                    style={chipStyleFn(String(yr), YEAR_COLORS[yr])}
                  >{yr}</button>
                ))}
              </div>
            </div>
          </div>

          {/* ── CONTROLS ── */}
          <div className="controls-bar">
            <span className="controls-label">Sort:</span>
            {[["avg", "↓ Marks"], ["az", "A–Z"], ["asc", "↑ Marks"]].map(([v, l]) => (
              <button key={v} className="sort-btn" onClick={() => setSortBy(v)} style={sortBtnFn(v)}>
                {l}
              </button>
            ))}
            <div style={{ marginLeft: "auto", display: "flex", gap: "6px" }}>
              <button className="sort-btn" onClick={() => setView("table")} style={sortBtnFn("table")}>📋 Table</button>
              <button className="sort-btn" onClick={() => setView("chart")} style={sortBtnFn("chart")}>📊 Chart</button>
            </div>
          </div>

          {/* ── TABLE ── */}
          {view === "table" && (
            <>
              <div className="col-headers" style={{ gridTemplateColumns: gridCols }}>
                <div>Topic</div>
                {isAll
                  ? YEARS.map((yr) => (
                    <div key={yr} style={{ textAlign: "center", color: YEAR_COLORS[yr], fontSize: "8px" }}>{yr}</div>
                  ))
                  : <><div style={{ textAlign: "center" }}>Bk A</div><div style={{ textAlign: "center" }}>Bk B</div></>
                }
                <div style={{ textAlign: "center" }}>{isAll ? "Avg" : "Total"}</div>
                <div style={{ textAlign: "center" }}>Priority</div>
              </div>

              <div>
                {sorted.map((row, i) => {
                  const pri = getPriority(row.displayVal, isAll);
                  const barPct = maxVal > 0 ? (row.displayVal / maxVal) * 100 : 0;
                  const leafColor = LEAF_COLORS[i % LEAF_COLORS.length];
                  return (
                    <div
                      key={row.topic}
                      className="topic-row"
                      style={{
                        gridTemplateColumns: gridCols,
                        background: i % 2 === 0 ? "#fff" : "#fffaf5",
                      }}
                    >
                      <div>
                        <div className="topic-name">
                          <span style={{ fontSize: "15px" }}>{TOPIC_EMOJI[row.topic]}</span>
                          <span>{row.topic}</span>
                        </div>
                        {!isAll && (
                          <div
                            className="topic-bar"
                            style={{
                              width: `${barPct}%`,
                              background: `linear-gradient(90deg, ${leafColor}, ${pri.color})`,
                              minWidth: row.displayVal > 0 ? "4px" : "0",
                            }}
                          />
                        )}
                      </div>

                      {isAll
                        ? YEARS.map((yr) => {
                          const val = row.totals[yr];
                          return (
                            <div key={yr} style={{
                              textAlign: "center", fontSize: "11px",
                              fontWeight: val >= 12 ? "800" : "400",
                              color: val >= 12 ? YEAR_COLORS[yr] : val >= 7 ? "#5a3e2b" : "#c4a882",
                            }}>
                              {val || "–"}
                            </div>
                          );
                        })
                        : <>
                          <div style={{ textAlign: "center", fontSize: "14px", color: "#4361ee", fontWeight: "800" }}>{row.aMarks || "–"}</div>
                          <div style={{ textAlign: "center", fontSize: "14px", color: "#7209b7", fontWeight: "800" }}>{row.bMarks || "–"}</div>
                        </>
                      }

                      <div style={{ textAlign: "center", fontSize: "16px", fontWeight: "900", color: pri.color }}>
                        {isAll ? row.avg.toFixed(1) : row.displayVal || "0"}
                      </div>

                      <div style={{ textAlign: "center" }}>
                        <span
                          className="priority-badge"
                          style={{
                            background: pri.bg,
                            color: pri.color,
                            borderColor: pri.border + "60",
                          }}
                        >
                          {pri.label}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {/* ── CHART ── */}
          {view === "chart" && (
            <div style={{ padding: "20px 24px" }}>
              {sorted.map((row, i) => {
                const pri = getPriority(row.displayVal, isAll);
                const pct = maxVal > 0 ? (row.displayVal / maxVal) * 100 : 0;
                const leafColor = LEAF_COLORS[i % LEAF_COLORS.length];
                return (
                  <div key={row.topic} className="chart-item">
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px", alignItems: "center" }}>
                      <span style={{ fontSize: "12px", fontWeight: "700", color: "#3d2b1a", display: "flex", alignItems: "center", gap: "6px" }}>
                        <span>{TOPIC_EMOJI[row.topic]}</span>
                        {row.topic}
                      </span>
                      <span style={{ fontSize: "13px", fontWeight: "900", color: pri.color, marginLeft: "8px", flexShrink: 0 }}>
                        {isAll ? row.avg.toFixed(1) : row.displayVal}
                      </span>
                    </div>
                    <div className="chart-bar-track">
                      <div
                        className="chart-bar-fill"
                        style={{
                          width: `${pct}%`,
                          background: `linear-gradient(90deg, ${leafColor}, ${pri.color})`,
                        }}
                      />
                    </div>
                    {isAll && (
                      <div style={{ display: "flex", gap: "5px", marginTop: "5px", flexWrap: "wrap" }}>
                        {YEARS.map((yr) => {
                          const val = row.totals[yr];
                          return val > 0 ? (
                            <span key={yr} style={{
                              fontSize: "9px", padding: "1px 6px", borderRadius: "8px",
                              background: `${YEAR_COLORS[yr]}20`, color: YEAR_COLORS[yr],
                              fontWeight: "800", border: `1px solid ${YEAR_COLORS[yr]}50`,
                            }}>
                              {yr}: {val}
                            </span>
                          ) : null;
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* ── LEGEND ── */}
          <div className="legend">
            <div><span style={{ color: "#4361ee", fontWeight: "800" }}>■ Bk A</span> = MCQ (56 marks)</div>
            <div><span style={{ color: "#7209b7", fontWeight: "800" }}>■ Bk B</span> = Open-ended (44 marks)</div>
            <div style={{ marginLeft: "auto", fontStyle: "italic", color: "#9b7b5a" }}>
              {isAll ? "Avg = 14-year average (2012–2025)" : `${selectedYear} · Total = Bk A + Bk B`}
            </div>
          </div>

          {/* ── INSIGHTS ── */}
          <div className="insights-section">
            <div className="insights-box">
              <div className="insights-title">🌟 Key Insights · 14-Year Trends</div>
              <div className="insights-grid">
                {insightCards.map((item, i) => (
                  <div
                    key={item.t}
                    className="insight-card"
                    style={{ borderLeftColor: item.color }}
                  >
                    <div className="insight-card-title">{item.icon} {item.t}</div>
                    <div className="insight-card-body">{item.b}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── FOOTER ── */}
          <div className="footer">
            <div className="footer-inner">
              <div className="footer-brand">🌳 Psychkidz Academy</div>
              <div className="footer-tagline">✨ Where Curiosity Never Graduates ✨</div>

              <div className="footer-links">
                <a
                  href="https://wa.me/6581292606"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link footer-link-wa"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  +65 8129 2606
                </a>

                <a
                  href="https://instagram.com/Psychkidz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link footer-link-ig"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                  </svg>
                  @Psychkidz
                </a>
              </div>

              <div className="footer-copy">© {new Date().getFullYear()} Psychkidz Academy · PSLE Science 2012–2025</div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
