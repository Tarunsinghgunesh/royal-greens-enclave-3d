// Spatial scale: 1 Three.js world unit = 5 feet (0.2 units per foot)
export const FT_TO_UNIT = 0.2;

// X-shift to center the entire township cleanly around world origin (0, 0, 0)
const X_OFFSET = 8;

function rect(x1, x2, z1, z2) {
  const xMin = x1 + X_OFFSET;
  const xMax = x2 + X_OFFSET;
  return {
    x: (xMin + xMax) / 2,
    z: (z1 + z2) / 2,
    width: xMax - xMin,
    depth: z2 - z1,
  };
}

/**
 * Exact architectural master-plan coordinates for all 32 plots numbered sequentially 1..32
 * starting directly from the Main Entrance Gate (East) inward block-by-block.
 */
export const PLOT_LAYOUT_MAP = {
  // === BLOCK A (GATE SECTOR: Plots 1–9) ===
  1: rect(38, 46, -22, -12),     // 40x50 North-East corner right beside Main Gate
  2: rect(38, 46, -10, -4),      // 30x40 East
  3: rect(38, 46, -4, 2),        // 30x40 East
  4: rect(38, 46, 8, 14),        // 30x40 East
  5: rect(32, 37, 19, 27),       // 25x40 South -> 6.0M WIDE ROAD
  6: rect(28, 34, 8, 18),        // 30x50 North -> 30 FT Internal Road
  7: rect(22, 28, 8, 18),        // 30x50 North -> 30 FT Internal Road
  8: rect(20, 28, -4, 2),        // 30x40 West
  9: rect(20, 28, -10, -4),      // 30x40 West

  // === BLOCK B (CENTRAL PARK SECTOR: Plots 10–17) ===
  10: rect(6, 14, -22, -12),     // 40x50 North-East -> 40 FT Main Boulevard
  11: rect(6, 14, -10, -4),      // 30x40 East
  12: rect(6, 14, -4, 2),        // 30x40 East
  13: rect(6, 14, 18, 24),       // 30x40 East
  14: rect(3, 10, 8, 17),        // 35x45 North -> 30 FT Internal Road
  15: rect(-4, 3, 8, 17),        // 35x45 North -> 30 FT Internal Road
  16: rect(-12, -4, 11, 17),     // 30x40 West
  17: rect(-12, -4, 17, 23),     // 30x40 West

  // === BLOCK C (WEST AVENUE SECTOR: Plots 18–32) ===
  18: rect(-26, -18, -22, -12),  // 40x50 North-East -> 40 FT Main Boulevard
  19: rect(-34, -28, 8, 18),     // 30x50 North -> 30 FT Internal Road
  20: rect(-50, -42, -22, -12),  // 40x50 North-East -> 40 FT Main Boulevard
  21: rect(-56, -50, -22, -12),  // 30x50 North -> 40 FT Main Boulevard
  22: rect(-62, -56, -22, -12),  // 30x50 North -> 40 FT Main Boulevard
  23: rect(-50, -42, -10, -4),   // 30x40 East
  24: rect(-50, -42, -4, 2),     // 30x40 East
  25: rect(-50, -42, 8, 14),     // 30x40 East
  26: rect(-50, -42, 14, 20),    // 30x40 East
  27: rect(-50, -42, 20, 26),    // 30x40 East
  28: rect(-57, -52, 19, 27),    // 25x40 South -> 6.0M WIDE ROAD
  29: rect(-62, -57, 19, 27),    // 25x40 South -> 6.0M WIDE ROAD
  30: rect(-62, -54, 8, 14),     // 30x40 West
  31: rect(-62, -54, -4, 2),     // 30x40 West
  32: rect(-62, -54, -10, -4),   // 30x40 West
};

export function getPlotPlacement(plot, fallbackIndex = 0) {
  const num = Number(plot.plotNoNum || plot.plot_no);
  if (PLOT_LAYOUT_MAP[num]) {
    return PLOT_LAYOUT_MAP[num];
  }
  const col = fallbackIndex % 6;
  const row = Math.floor(fallbackIndex / 6);
  const width = (plot.frontageNum || 30) * FT_TO_UNIT;
  const depth = (plot.depthNum || 40) * FT_TO_UNIT;
  return {
    x: -30 + col * 12,
    z: 38 + row * 12,
    width,
    depth,
  };
}

export const ROADS = [
  {
    id: 'main-boulevard',
    ...rect(-68, 56, -30, -22),
    orientation: 'ew',
    label: '40 FT',
    labelPositions: [-32, 0, 32],
    widthFeet: 40,
  },
  {
    id: 'internal-mid',
    ...rect(-68, 52, 2, 8),
    orientation: 'ew',
    label: '30 FT',
    labelPositions: [-28, 12, 36],
    widthFeet: 30,
  },
  {
    id: 'south-road',
    ...rect(-68, 52, 27, 31.8),
    orientation: 'ew',
    label: '6.0M WIDE ROAD',
    labelPositions: [-36, 0, 32],
    widthFeet: 24,
  },
  {
    id: 'ns-0',
    ...rect(-68, -62, -22, 27),
    orientation: 'ns',
    label: '30 FT',
    labelPositions: [-8, 16],
    widthFeet: 30,
  },
  {
    id: 'ns-1',
    ...rect(-42, -36, -22, 27),
    orientation: 'ns',
    label: '6.0M WIDE ROAD',
    labelPositions: [-8, 16],
    widthFeet: 30,
  },
  {
    id: 'ns-2',
    ...rect(-18, -12, -22, 27),
    orientation: 'ns',
    label: '30 FT',
    labelPositions: [-8, 16],
    widthFeet: 30,
  },
  {
    id: 'ns-3',
    ...rect(14, 20, -22, 27),
    orientation: 'ns',
    label: '6.0M WIDE ROAD',
    labelPositions: [-8, 16],
    widthFeet: 30,
  },
  {
    id: 'ns-4',
    ...rect(46, 52, -22, 27),
    orientation: 'ns',
    label: '30 FT',
    labelPositions: [-8, 16],
    widthFeet: 30,
  },
];

export const CENTRAL_PARK = rect(-12, 5.5, -21.5, 1.5);
export const POCKET_PARK_WEST = rect(-35.5, -18.5, -11.5, 1.5);
export const POCKET_PARK_EAST = rect(20.5, 37.5, -21.5, -11.5);

export const GATE_POSITION = {
  x: 54 + X_OFFSET,
  z: -26,
};

export const TOWNSHIP_BOUNDS = {
  xMin: -70 + X_OFFSET,
  xMax: 55 + X_OFFSET,
  zMin: -33,
  zMax: 34.5,
};
