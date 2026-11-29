import React from 'react';

function formatRoadBanner(roadAccess = '') {
  const trimmed = roadAccess.trim();
  if (/^9\s*m/i.test(trimmed)) return '9.0M WIDE ROAD';
  return trimmed.toUpperCase();
}

function fmtFtIn(feetFloat) {
  const whole = Math.floor(feetFloat);
  const inches = Math.round((feetFloat - whole) * 12);
  if (inches === 12) return `${whole + 1}'0"`;
  return `${whole}'${inches}"`;
}

export default function FloorPlanSvg({ plot }) {
  const frontage = plot?.frontageNum || 30;
  const depth = plot?.depthNum || 40;
  const roadLabel = formatRoadBanner(plot?.road_access || '9 m - East');

  const masterDim = `${fmtFtIn(frontage * 0.42)} × ${fmtFtIn(depth * 0.34)}`;
  const bed2Dim = `${fmtFtIn(frontage * 0.36)} × ${fmtFtIn(depth * 0.32)}`;
  const bathDim = `${fmtFtIn(frontage * 0.22)} × ${fmtFtIn(depth * 0.22)}`;
  const livingDim = `${fmtFtIn(frontage * 0.48)} × ${fmtFtIn(depth * 0.36)}`;
  const diningDim = `${fmtFtIn(frontage * 0.32)} × ${fmtFtIn(depth * 0.28)}`;
  const kitchenDim = `${fmtFtIn(frontage * 0.32)} × ${fmtFtIn(depth * 0.25)}`;

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-[#F7F5F0]/80 p-3">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
          Architectural CAD Blueprint
        </span>
        <span className="rounded-full border border-[#D4AF37]/40 bg-[#090D16] px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-[#D4AF37]">
          {plot?.floor_plan_type || '2BHK Standard'}
        </span>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-300/80 bg-[#FAF9F6] p-1.5 shadow-inner">
        <svg
          viewBox="0 0 380 285"
          className="h-auto w-full"
          role="img"
          aria-label={`Architectural CAD blueprint for ${plot?.plot_no}`}
        >
          <defs>
            <pattern id="cadGrid" width="14" height="14" patternUnits="userSpaceOnUse">
              <path
                d="M 14 0 L 0 0 0 14"
                fill="none"
                stroke="#cbd5e1"
                strokeWidth="0.4"
                strokeOpacity="0.45"
              />
            </pattern>
            <pattern id="wallHatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="4" stroke="#0F172A" strokeWidth="1.3" />
            </pattern>
          </defs>

          {/* Vellum Sheet Background */}
          <rect x="0" y="0" width="380" height="285" fill="#FAF9F6" />
          <rect x="0" y="0" width="380" height="285" fill="url(#cadGrid)" />

          {/* === OUTER DIMENSION CALLOUT LINES (WITH 45° ARCHITECTURAL TICKS) === */}
          {/* Top Frontage Dimension */}
          <line x1="56" y1="18" x2="316" y2="18" stroke="#334155" strokeWidth="0.9" />
          <line x1="56" y1="13" x2="56" y2="28" stroke="#64748b" strokeWidth="0.6" strokeDasharray="2 2" />
          <line x1="316" y1="13" x2="316" y2="28" stroke="#64748b" strokeWidth="0.6" strokeDasharray="2 2" />
          <line x1="52" y1="22" x2="60" y2="14" stroke="#0F172A" strokeWidth="1.2" />
          <line x1="312" y1="22" x2="320" y2="14" stroke="#0F172A" strokeWidth="1.2" />
          <rect x="163" y="9" width="46" height="16" fill="#FAF9F6" />
          <text x="186" y="20" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F172A">
            {frontage}&apos;-0&quot;
          </text>

          {/* Left Depth Dimension */}
          <line x1="32" y1="32" x2="32" y2="222" stroke="#334155" strokeWidth="0.9" />
          <line x1="27" y1="32" x2="52" y2="32" stroke="#64748b" strokeWidth="0.6" strokeDasharray="2 2" />
          <line x1="27" y1="222" x2="52" y2="222" stroke="#64748b" strokeWidth="0.6" strokeDasharray="2 2" />
          <line x1="28" y1="36" x2="36" y2="28" stroke="#0F172A" strokeWidth="1.2" />
          <line x1="28" y1="226" x2="36" y2="218" stroke="#0F172A" strokeWidth="1.2" />
          <rect x="14" y="118" width="36" height="18" fill="#FAF9F6" />
          <text x="32" y="130" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F172A">
            {depth}&apos;-0&quot;
          </text>

          {/* === FLOOR SUBSTRATE === */}
          <rect x="56" y="32" width="260" height="166" fill="#FFFFFF" />
          {/* Porch / Veranda Setback */}
          <rect
            x="56"
            y="198"
            width="260"
            height="24"
            fill="#F4F1EA"
            stroke="#94a3b8"
            strokeWidth="0.7"
            strokeDasharray="3 2"
          />
          {/* Veranda Structural Columns */}
          <rect x="56" y="216" width="6" height="6" fill="#0F172A" />
          <rect x="183" y="216" width="6" height="6" fill="#0F172A" />
          <rect x="310" y="216" width="6" height="6" fill="#0F172A" />
          {/* Entry Steps */}
          <line x1="112" y1="222" x2="156" y2="222" stroke="#475569" strokeWidth="0.9" />
          <line x1="112" y1="226" x2="156" y2="226" stroke="#475569" strokeWidth="0.9" />
          <line x1="112" y1="230" x2="156" y2="230" stroke="#475569" strokeWidth="0.9" />
          <text x="245" y="213" textAnchor="middle" fontSize="6.8" fontWeight="700" fill="#475569" letterSpacing="0.8">
            COVERED VERANDA / PORCH
          </text>

          {/* === SCALED ARCHITECTURAL FURNITURE SILHOUETTES (CLEAN CAD LINEWORK) === */}
          {/* MASTER BEDROOM (Top-Left: x=62..166, y=38..112) */}
          <g stroke="#475569" strokeWidth="0.75" fill="none">
            {/* King Bed */}
            <rect x="74" y="42" width="50" height="44" fill="#FAF9F6" />
            <rect x="74" y="42" width="50" height="5" fill="#e2e8f0" />
            <rect x="79" y="49" width="18" height="9" rx="1" />
            <rect x="101" y="49" width="18" height="9" rx="1" />
            <line x1="74" y1="68" x2="124" y2="68" strokeDasharray="2 1.5" />
            {/* Side Tables */}
            <rect x="64" y="43" width="8" height="10" />
            <rect x="126" y="43" width="8" height="10" />
            {/* Built-in Wardrobe Hatch */}
            <rect x="148" y="38" width="14" height="52" fill="#f8fafc" />
            <line x1="148" y1="38" x2="162" y2="90" strokeOpacity="0.4" />
            <line x1="162" y1="38" x2="148" y2="90" strokeOpacity="0.4" />
          </g>

          {/* BATH (Top-Center: x=166..218, y=38..112) */}
          <g stroke="#475569" strokeWidth="0.75" fill="none">
            {/* Vanity Counter + Oval Basin */}
            <rect x="171" y="38" width="42" height="13" fill="#f8fafc" />
            <ellipse cx="192" cy="44.5" rx="7" ry="4" />
            {/* WC */}
            <rect x="171" y="61" width="9" height="12" />
            <ellipse cx="186" cy="67" rx="7" ry="5" />
            {/* Glass Shower Enclosure */}
            <rect x="195" y="62" width="20" height="24" strokeDasharray="2 1" />
            <line x1="195" y1="62" x2="215" y2="86" strokeOpacity="0.35" />
          </g>

          {/* BED 2 (Top-Right: x=218..310, y=38..112) */}
          <g stroke="#475569" strokeWidth="0.75" fill="none">
            {/* Queen Bed */}
            <rect x="252" y="42" width="44" height="40" fill="#FAF9F6" />
            <rect x="252" y="42" width="44" height="4.5" fill="#e2e8f0" />
            <rect x="257" y="48" width="15" height="8" rx="1" />
            <rect x="276" y="48" width="15" height="8" rx="1" />
            <rect x="242" y="43" width="8" height="9" />
            {/* Study Desk & Chair */}
            <rect x="223" y="38" width="16" height="32" />
            <circle cx="244" cy="54" r="4" />
          </g>

          {/* LIVING ROOM (Bottom-Left: x=62..172, y=112..194) */}
          <g stroke="#475569" strokeWidth="0.75" fill="none">
            {/* L-Shaped Sectional Sofa */}
            <path d="M 66 126 L 116 126 L 116 140 L 80 140 L 80 176 L 66 176 Z" fill="#FAF9F6" />
            <line x1="70" y1="126" x2="70" y2="176" strokeOpacity="0.45" />
            <line x1="66" y1="130" x2="116" y2="130" strokeOpacity="0.45" />
            {/* Coffee Table */}
            <rect x="89" y="148" width="26" height="17" rx="1.5" />
            {/* TV Media Console */}
            <rect x="132" y="128" width="6" height="38" />
          </g>

          {/* DINING HALL (Bottom-Center: x=172..246, y=112..194) */}
          <g stroke="#475569" strokeWidth="0.75" fill="none">
            <rect x="190" y="138" width="38" height="24" rx="1.5" fill="#FAF9F6" />
            {/* 6 Tucked Dining Chairs */}
            <rect x="195" y="133" width="8" height="4" />
            <rect x="213" y="133" width="8" height="4" />
            <rect x="195" y="163" width="8" height="4" />
            <rect x="213" y="163" width="8" height="4" />
            <rect x="185" y="146" width="4" height="8" />
            <rect x="229" y="146" width="4" height="8" />
          </g>

          {/* KITCHEN (Bottom-Right: x=246..310, y=112..194) */}
          <g stroke="#475569" strokeWidth="0.75" fill="none">
            {/* L-Counter */}
            <path d="M 250 116 L 308 116 L 308 176 L 292 176 L 292 132 L 250 132 Z" fill="#f8fafc" />
            {/* 4-Burner Hob */}
            <rect x="260" y="118" width="18" height="11" />
            <circle cx="265" cy="121.5" r="1.8" />
            <circle cx="273" cy="121.5" r="1.8" />
            <circle cx="265" cy="126.5" r="1.8" />
            <circle cx="273" cy="126.5" r="1.8" />
            {/* Double Sink */}
            <rect x="294" y="142" width="11" height="16" />
            <line x1="294" y1="150" x2="305" y2="150" />
            {/* Fridge */}
            <rect x="292" y="180" width="16" height="12" />
          </g>

          {/* === ARCHITECTURAL POCHÉ DOUBLE-LINE WALLS === */}
          {/* Outer Structural Walls (6px thick poché) */}
          <rect x="56" y="32" width="260" height="5" fill="#0F172A" />
          <rect x="56" y="32" width="5" height="166" fill="#0F172A" />
          <rect x="311" y="32" width="5" height="166" fill="#0F172A" />
          {/* Bottom wall with main entry gap (x=122..148) */}
          <rect x="56" y="193" width="66" height="5" fill="#0F172A" />
          <rect x="148" y="193" width="168" height="5" fill="#0F172A" />

          {/* Interior Partition Walls with Doorway Openings */}
          <rect x="164" y="36" width="3.5" height="76" fill="#1e293b" />
          <rect x="216" y="36" width="3.5" height="76" fill="#1e293b" />
          {/* Horizontal mid partition with door gaps */}
          <rect x="60" y="110" width="76" height="3.5" fill="#1e293b" />
          <rect x="156" y="110" width="34" height="3.5" fill="#1e293b" />
          <rect x="208" y="110" width="20" height="3.5" fill="#1e293b" />
          <rect x="248" y="110" width="64" height="3.5" fill="#1e293b" />
          {/* Kitchen divider */}
          <rect x="246" y="112" width="3.5" height="56" fill="#1e293b" />

          {/* === RECESSED WINDOW GLAZING FRAMES (3-LINE CAD SYMBOLS) === */}
          {[
            { x: 85, y: 32, w: 36, h: 5 },
            { x: 248, y: 32, w: 34, h: 5 },
            { x: 74, y: 193, w: 34, h: 5 },
            { x: 266, y: 193, w: 30, h: 5 },
          ].map((win, i) => (
            <g key={i}>
              <rect x={win.x} y={win.y} width={win.w} height={win.h} fill="#FAF9F6" />
              <line x1={win.x} y1={win.y + 1.2} x2={win.x + win.w} y2={win.y + 1.2} stroke="#0284c7" strokeWidth="0.7" />
              <line x1={win.x} y1={win.y + 2.5} x2={win.x + win.w} y2={win.y + 2.5} stroke="#0284c7" strokeWidth="0.9" />
              <line x1={win.x} y1={win.y + 3.8} x2={win.x + win.w} y2={win.y + 3.8} stroke="#0284c7" strokeWidth="0.7" />
            </g>
          ))}

          {/* === QUARTER-CIRCLE DOOR SWING ARCS === */}
          <g stroke="#0F172A" strokeWidth="0.85" fill="none">
            {/* Main Entry Door Swing */}
            <line x1="122" y1="195" x2="122" y2="169" strokeWidth="1.4" />
            <path d="M 122 169 A 26 26 0 0 1 148 195" strokeDasharray="2.5 1.5" stroke="#475569" />
            {/* Master Door Swing */}
            <line x1="136" y1="112" x2="136" y2="92" strokeWidth="1.2" />
            <path d="M 136 92 A 20 20 0 0 1 156 112" strokeDasharray="2 1.5" stroke="#475569" />
            {/* Bath Door Swing */}
            <line x1="190" y1="112" x2="190" y2="94" strokeWidth="1.2" />
            <path d="M 190 94 A 18 18 0 0 1 208 112" strokeDasharray="2 1.5" stroke="#475569" />
            {/* Bed 2 Door Swing */}
            <line x1="228" y1="112" x2="228" y2="92" strokeWidth="1.2" />
            <path d="M 228 92 A 20 20 0 0 1 248 112" strokeDasharray="2 1.5" stroke="#475569" />
          </g>

          {/* === ARCHITECTURAL ROOM LABELS & EXACT SIZE CALLOUTS === */}
          {[
            { x: 112, y: 97, name: 'MASTER SUITE', dim: masterDim },
            { x: 191, y: 97, name: 'BATH', dim: bathDim },
            { x: 266, y: 97, name: 'BEDROOM 2', dim: bed2Dim },
            { x: 112, y: 179, name: 'LIVING LOUNGE', dim: livingDim },
            { x: 209, y: 179, name: 'DINING', dim: diningDim },
            { x: 277, y: 162, name: 'KITCHEN', dim: kitchenDim },
          ].map((rm) => (
            <g key={rm.name}>
              <text x={rm.x} y={rm.y} textAnchor="middle" fontSize="6.8" fontWeight="800" fill="#0F172A" letterSpacing="0.5">
                {rm.name}
              </text>
              <text x={rm.x} y={rm.y + 8.5} textAnchor="middle" fontSize="6.1" fontWeight="600" fill="#64748b">
                {rm.dim}
              </text>
            </g>
          ))}

          {/* Entry Callout */}
          <text x="135" y="213" textAnchor="middle" fontSize="6.8" fontWeight="800" fill="#15803D" letterSpacing="0.8">
            ENTRY
          </text>

          {/* Adjacent Road Strip */}
          <rect x="46" y="242" width="280" height="28" rx="3" fill="#1E293B" />
          <line x1="58" y1="256" x2="314" y2="256" stroke="#64748b" strokeWidth="1" strokeDasharray="7 5" />
          <rect x="118" y="247" width="136" height="18" rx="2" fill="#1E293B" />
          <text x="186" y="259" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#F7F5F0" letterSpacing="1">
            {roadLabel}
          </text>

          {/* Architectural North Compass Rose */}
          <g transform="translate(348, 52)">
            <circle cx="0" cy="0" r="15" fill="#FAF9F6" stroke="#94a3b8" strokeWidth="0.9" />
            <circle cx="0" cy="0" r="11.5" fill="none" stroke="#cbd5e1" strokeWidth="0.5" />
            <path d="M 0 -11 L 3.8 2 L 0 -0.5 Z" fill="#0F172A" />
            <path d="M 0 -11 L -3.8 2 L 0 -0.5 Z" fill="#D4AF37" />
            <text x="0" y="10.5" textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#0F172A">
              N
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}
