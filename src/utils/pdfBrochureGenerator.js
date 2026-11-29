import { jsPDF } from 'jspdf';
import { PROJECT_CONFIG } from '../config/projectConfig.js';

function sanitizePdfText(val) {
  return String(val ?? '')
    .replace(/₹\s*/g, 'Rs. ')
    .replace(/×/g, 'x')
    .replace(/—/g, '-')
    .replace(/•/g, '|');
}

function parseLakhs(str) {
  const num = Number(String(str ?? '').replace(/[^0-9.]/g, ''));
  return Number.isFinite(num) && num > 0 ? num : 37.8;
}

function loadImageAsDataUrl(src, maxWidth = 760, quality = 0.72) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const natW = img.naturalWidth || 1200;
        const natH = img.naturalHeight || 720;
        const scale = Math.min(1, maxWidth / natW);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(natW * scale);
        canvas.height = Math.round(natH * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function fmtFtInPdf(feetFloat) {
  const whole = Math.floor(feetFloat);
  const inches = Math.round((feetFloat - whole) * 12);
  if (inches === 12) return `${whole + 1}'0"`;
  return `${whole}'${inches}"`;
}

function renderFloorPlanToDataUrl({ frontage, depth, roadLabel, title }) {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 680;
  const ctx = canvas.getContext('2d');

  // Vellum Drafting Paper
  ctx.fillStyle = '#FAF9F6';
  ctx.fillRect(0, 0, 1080, 680);

  // Subtle CAD Grid
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= 1080; x += 36) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 680);
    ctx.stroke();
  }
  for (let y = 0; y <= 680; y += 36) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1080, y);
    ctx.stroke();
  }

  // Title Tag
  ctx.fillStyle = '#090D16';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText(`ARCHITECTURAL CAD FLOOR PLAN - ${title.toUpperCase()}`, 48, 36);

  // Outer Dimension Lines with 45-deg Ticks
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(150, 68);
  ctx.lineTo(910, 68);
  ctx.moveTo(140, 78);
  ctx.lineTo(160, 58);
  ctx.moveTo(900, 78);
  ctx.lineTo(920, 58);
  ctx.stroke();

  ctx.fillStyle = '#FAF9F6';
  ctx.fillRect(485, 52, 95, 30);
  ctx.fillStyle = '#090D16';
  ctx.font = 'bold 21px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`${frontage}'-0"`, 532, 74);

  // Left Depth Dimension
  ctx.beginPath();
  ctx.moveTo(102, 96);
  ctx.lineTo(102, 540);
  ctx.moveTo(92, 106);
  ctx.lineTo(112, 86);
  ctx.moveTo(92, 550);
  ctx.lineTo(112, 530);
  ctx.stroke();

  ctx.fillStyle = '#FAF9F6';
  ctx.fillRect(64, 302, 76, 32);
  ctx.fillStyle = '#090D16';
  ctx.fillText(`${depth}'-0"`, 102, 324);

  // Floor Interior Substrate
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(150, 96, 760, 396);

  // Veranda / Porch Setback
  ctx.fillStyle = '#F4F1EA';
  ctx.fillRect(150, 492, 760, 48);
  ctx.strokeStyle = '#94A3B8';
  ctx.setLineDash([8, 6]);
  ctx.strokeRect(150, 492, 760, 48);
  ctx.setLineDash([]);
  ctx.fillStyle = '#475569';
  ctx.font = 'bold 14px sans-serif';
  ctx.fillText('COVERED VERANDA / PORCH', 690, 522);

  // Clean CAD Furniture Silhouettes
  ctx.strokeStyle = '#64748B';
  ctx.lineWidth = 1.8;
  // Master King Bed
  ctx.strokeRect(195, 118, 120, 108);
  ctx.strokeRect(205, 128, 42, 22);
  ctx.strokeRect(263, 128, 42, 22);
  // Bath fixtures
  ctx.strokeRect(475, 110, 110, 32);
  ctx.beginPath();
  ctx.ellipse(530, 126, 18, 10, 0, 0, Math.PI * 2);
  ctx.stroke();
  // Bed 2
  ctx.strokeRect(725, 118, 110, 100);
  // Living L-Sofa
  ctx.strokeRect(172, 320, 120, 34);
  ctx.strokeRect(172, 354, 34, 90);
  ctx.strokeRect(226, 376, 62, 42);
  // Dining Table
  ctx.strokeRect(496, 360, 100, 62);
  // Kitchen Counter
  ctx.strokeRect(710, 308, 185, 36);
  ctx.strokeRect(855, 344, 40, 110);

  // Architectural Poché Double-Line Outer Walls
  ctx.fillStyle = '#090D16';
  ctx.fillRect(150, 96, 760, 12);
  ctx.fillRect(150, 96, 12, 396);
  ctx.fillRect(898, 96, 12, 396);
  ctx.fillRect(150, 480, 185, 12);
  ctx.fillRect(405, 480, 505, 12);

  // Partition Walls with Door Gaps
  ctx.fillStyle = '#1E293B';
  ctx.fillRect(455, 108, 8, 182);
  ctx.fillRect(605, 108, 8, 182);
  ctx.fillRect(162, 286, 210, 8);
  ctx.fillRect(425, 286, 100, 8);
  ctx.fillRect(575, 286, 65, 8);
  ctx.fillRect(692, 286, 206, 8);
  ctx.fillRect(690, 290, 8, 145);

  // Recessed Window Glazing Symbols
  const wins = [
    [220, 96, 95],
    [710, 96, 95],
    [200, 480, 90],
    [740, 480, 90],
  ];
  wins.forEach(([wx, wy, ww]) => {
    ctx.fillStyle = '#FAF9F6';
    ctx.fillRect(wx, wy, ww, 12);
    ctx.strokeStyle = '#0284C7';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(wx, wy + 6);
    ctx.lineTo(wx + ww, wy + 6);
    ctx.stroke();
  });

  // Quarter-Circle Door Swing Arcs
  ctx.strokeStyle = '#090D16';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(335, 486);
  ctx.lineTo(335, 416);
  ctx.stroke();
  ctx.setLineDash([6, 4]);
  ctx.beginPath();
  ctx.arc(335, 486, 70, -Math.PI / 2, 0);
  ctx.stroke();
  ctx.setLineDash([]);

  // Room Labels + Exact Dimensions
  const labels = [
    [308, 255, 'MASTER SUITE', `${fmtFtInPdf(frontage * 0.42)} x ${fmtFtInPdf(depth * 0.34)}`],
    [530, 255, 'BATH', `${fmtFtInPdf(frontage * 0.22)} x ${fmtFtInPdf(depth * 0.22)}`],
    [755, 255, 'BEDROOM 2', `${fmtFtInPdf(frontage * 0.36)} x ${fmtFtInPdf(depth * 0.32)}`],
    [308, 452, 'LIVING LOUNGE', `${fmtFtInPdf(frontage * 0.48)} x ${fmtFtInPdf(depth * 0.36)}`],
    [555, 452, 'DINING', `${fmtFtInPdf(frontage * 0.32)} x ${fmtFtInPdf(depth * 0.28)}`],
    [795, 415, 'KITCHEN', `${fmtFtInPdf(frontage * 0.32)} x ${fmtFtInPdf(depth * 0.25)}`],
  ];

  labels.forEach(([lx, ly, name, dim]) => {
    ctx.fillStyle = '#090D16';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText(name, lx, ly);
    ctx.fillStyle = '#64748B';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText(dim, lx, ly + 20);
  });

  // Entry Label
  ctx.fillStyle = '#15803D';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText('ENTRY', 370, 522);

  // North Compass Rose
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(985, 130, 32, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#090D16';
  ctx.beginPath();
  ctx.moveTo(985, 102);
  ctx.lineTo(994, 134);
  ctx.lineTo(985, 128);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#D4AF37';
  ctx.beginPath();
  ctx.moveTo(985, 102);
  ctx.lineTo(976, 134);
  ctx.lineTo(985, 128);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#090D16';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('N', 985, 154);

  // Road Strip
  ctx.fillStyle = '#1E293B';
  ctx.fillRect(120, 574, 830, 56);
  ctx.setLineDash([16, 12]);
  ctx.strokeStyle = '#94A3B8';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(140, 602);
  ctx.lineTo(930, 602);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = '#1E293B';
  ctx.fillRect(395, 584, 280, 36);
  ctx.fillStyle = '#FAF8F5';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText(roadLabel.toUpperCase(), 535, 609);

  return canvas.toDataURL('image/jpeg', 0.84);
}

/**
 * Normalize either a Plot object, Flat unit object, or Inventory Card wrapper
 */
function normalizeUnitForPdf(input, modeHint) {
  const isWrapped = Boolean(input?.kind && input?.raw);
  const raw = isWrapped ? input.raw : input;
  const isPlot =
    modeHint === 'plots' ||
    input?.kind === 'plot' ||
    Boolean(raw?.plot_no && !raw?.unit_no);

  if (isPlot) {
    const plotNo = String(raw.plot_no || input?.unitNo || '16');
    const priceLakhs = parseLakhs(raw.priceLakhsDisplay || raw.total_price_lakhs);
    return {
      isPlot: true,
      unitNo: plotNo,
      heading: `PLOT NO. ${plotNo}`,
      highlightLine: `PLOT NO. ${plotNo} | ${(raw.block || 'BLOCK A').toUpperCase()} | ${(raw.facing || 'EAST').toUpperCase()} FACING`,
      projectTitle: PROJECT_CONFIG.projectName,
      subtitle: `${raw.block || 'Block A'} | ${raw.floor_plan_type || '2BHK Standard'}`,
      status: raw.status || 'Open Plot',
      dimensions: sanitizePdfText(raw.dimensionsDisplay || raw.dimensions_ft || "30' x 40'"),
      area: sanitizePdfText(`${raw.plot_area_sqft || '1,200 sq ft'} / ${raw.plot_area_sqm || '111.5 sq m'}`),
      roadAccess: sanitizePdfText(raw.road_access || '40 FT Main Avenue'),
      possession: 'Immediate Registry & Possession',
      rate: sanitizePdfText(`${raw.rateDisplay || raw.rate_per_sqft || 'Rs. 3,150'} / sq ft`),
      priceLakhs,
      priceDisplay: `Rs. ${priceLakhs.toFixed(2)} Lakhs`,
      reraNo: raw.rera_no || PROJECT_CONFIG.reraNumber,
      titleStatus: raw.title_status || '100% Freehold Clear Title',
      frontage: raw.frontageNum || 30,
      depth: raw.depthNum || 40,
      heroImgPath: '/images/after-villa.jpg',
      fileName: `Royal_Greens_Plot_${plotNo}_Brochure.pdf`,
    };
  }

  const unitNo = String(raw.unit_no || input?.unitNo || 'B-402');
  const cleanUnitFile = unitNo.replace(/[^A-Za-z0-9]/g, '');
  const priceLakhs = parseLakhs(raw.priceLakhsDisplay);
  return {
    isPlot: false,
    unitNo,
    heading: `FLAT ${unitNo}`,
    highlightLine: `FLAT NO. ${unitNo} | ${(raw.tower || 'TOWER A').toUpperCase()} | ${(raw.facing || 'EAST').toUpperCase()} FACING`,
    projectTitle: 'Royal Heights Residences',
    subtitle: `${raw.tower || 'Tower A'} | Floor ${raw.floor || 4} | ${raw.configType || '3 BHK Grand'}`,
    status: raw.status || 'Available',
    dimensions: sanitizePdfText(raw.dimensionsDisplay || "42' x 40'"),
    area: sanitizePdfText(`${raw.areaSqFtDisplay || '1,680 sq ft'} (${raw.carpetAreaDisplay || '1,295 sq ft carpet'})`),
    roadAccess: sanitizePdfText(`${raw.wing || 'Park Wing'} - Podium View`),
    possession: 'Q4 2026 | Ready-to-Move Finishing',
    rate: sanitizePdfText(`${raw.rateDisplay || 'Rs. 4,640'} / sq ft`),
    priceLakhs,
    priceDisplay: `Rs. ${priceLakhs.toFixed(2)} Lakhs`,
    reraNo: raw.rera_no || 'RAJ/P/2026/3124-P2',
    titleStatus: raw.title_status || '100% Freehold Clear Title',
    frontage: raw.frontageNum || 36,
    depth: raw.depthNum || 36,
    heroImgPath: '/images/after-flat.jpg',
    fileName: `Royal_Heights_Flat_${cleanUnitFile}_Brochure.pdf`,
  };
}

export async function generateUnitPdfBrochure(input, modeHint) {
  const u = normalizeUnitForPdf(input, modeHint);

  const [heroDataUrl, floorPlanDataUrl] = await Promise.all([
    loadImageAsDataUrl(u.heroImgPath),
    Promise.resolve(
      renderFloorPlanToDataUrl({
        frontage: u.frontage,
        depth: u.depth,
        roadLabel: u.roadAccess,
        title: u.heading,
      })
    ),
  ]);

  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageW = 210;
  const pageH = 297;
  const margin = 14;
  const contentW = pageW - margin * 2;

  // Compute financials
  const loanLakhs = u.priceLakhs * 0.85;
  const principalInr = loanLakhs * 100000;
  const rMonth = 8.6 / 12 / 100;
  const months = 15 * 12;
  const emi = Math.round(
    (principalInr * rMonth * Math.pow(1 + rMonth, months)) /
      (Math.pow(1 + rMonth, months) - 1)
  );

  // ================= PAGE 1: COVER & UNIT IDENTITY =================
  doc.setFillColor(250, 248, 245); // #FAF8F5
  doc.rect(0, 0, pageW, pageH, 'F');

  // Deep Obsidian Header Banner
  doc.setFillColor(15, 23, 42); // #0F172A
  doc.rect(0, 0, pageW, 38, 'F');
  doc.setFillColor(197, 155, 39); // #C59B27 Gold bar
  doc.rect(0, 38, pageW, 1.5, 'F');

  // Brand Emblem Box
  doc.setFillColor(197, 155, 39);
  doc.roundedRect(margin, 9, 14, 14, 2.5, 2.5, 'F');
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('RG', margin + 7, 18, { align: 'center' });

  // Brand & Project Title
  doc.setTextColor(250, 248, 245);
  doc.setFontSize(15);
  doc.text(PROJECT_CONFIG.brandName, margin + 18, 15.5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(231, 198, 108);
  doc.text(`${u.projectTitle}  |  RERA: ${u.reraNo}`, margin + 18, 22);

  // Clear Title Emerald Badge
  doc.setFillColor(21, 128, 61);
  doc.roundedRect(pageW - margin - 52, 11, 52, 10, 5, 5, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text('100% FREEHOLD CLEAR TITLE', pageW - margin - 26, 17.5, { align: 'center' });

  // Unit Highlight Box
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(197, 155, 39);
  doc.setLineWidth(0.5);
  doc.roundedRect(margin, 46, contentW, 20, 3, 3, 'FD');

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text(u.highlightLine, margin + 5, 55.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  doc.text(sanitizePdfText(u.subtitle), margin + 5, 62);

  // Live Status Pill inside Highlight Box
  const statusRgb =
    u.status === 'Reserved'
      ? [245, 158, 11]
      : u.status === 'Sold Out'
      ? [239, 68, 68]
      : [16, 185, 129];
  doc.setFillColor(...statusRgb);
  doc.roundedRect(pageW - margin - 34, 51, 30, 9, 4.5, 4.5, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text(u.status.toUpperCase(), pageW - margin - 19, 57, { align: 'center' });

  // Hero Visual Architectural Render
  if (heroDataUrl) {
    doc.addImage(heroDataUrl, 'JPEG', margin, 72, contentW, 82);
    doc.setDrawColor(203, 213, 225);
    doc.rect(margin, 72, contentW, 82);
  } else {
    doc.setFillColor(30, 41, 59);
    doc.roundedRect(margin, 72, contentW, 82, 3, 3, 'F');
  }

  // Key Specifications Table
  let y = 162;
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('UNIT SPECIFICATIONS & INFRASTRUCTURE', margin, y);

  y += 4;
  const specRows = [
    ['Dimensions', u.dimensions, 'Plot / Super Area', u.area],
    ['Road / View Access', u.roadAccess, 'Possession Timeline', u.possession],
    ['RERA Registration', u.reraNo, 'Title Verification', sanitizePdfText(u.titleStatus)],
  ];

  specRows.forEach((row, idx) => {
    const ry = y + idx * 12;
    doc.setFillColor(idx % 2 === 0 ? 255 : 244, idx % 2 === 0 ? 255 : 241, idx % 2 === 0 ? 255 : 235);
    doc.setDrawColor(226, 232, 240);
    doc.rect(margin, ry, contentW, 12, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text(row[0].toUpperCase(), margin + 3, ry + 5);
    doc.text(row[2].toUpperCase(), margin + contentW / 2 + 3, ry + 5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text(row[1], margin + 3, ry + 9.8);
    doc.text(row[3], margin + contentW / 2 + 3, ry + 9.8);
  });

  // Transparent Cost & Payment Sheet
  y += 44;
  doc.setFillColor(15, 23, 42);
  doc.roundedRect(margin, y, contentW, 56, 3, 3, 'F');

  doc.setTextColor(197, 155, 39);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.text('TRANSPARENT COST & BANK FINANCE SHEET', margin + 6, y + 9);

  const costItems = [
    ['Rate per Sq.Ft', u.rate],
    ['Base Allotment Price', `${u.priceDisplay} (Excl. Stamp Duty & Reg.)`],
    ['Up to 85% Bank Loan Eligibility', `Rs. ${loanLakhs.toFixed(2)} Lakhs (SBI / HDFC / ICICI)`],
    ['Approx. Monthly EMI (15 Yrs @ 8.6%)', `Rs. ${emi.toLocaleString('en-IN')} / month`],
  ];

  costItems.forEach((item, idx) => {
    const cy = y + 18 + idx * 9;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(203, 213, 225);
    doc.text(item[0], margin + 6, cy);

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(idx === 1 ? 110 : 250, idx === 1 ? 231 : 248, idx === 1 ? 183 : 245);
    doc.text(item[1], pageW - margin - 6, cy, { align: 'right' });
  });

  // Page 1 Footer
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(100, 116, 139);
  doc.text(
    `Page 1 of 2  |  ${PROJECT_CONFIG.brandName}  |  Digital Brochure System by TK Web Solutions`,
    pageW / 2,
    288,
    { align: 'center' }
  );

  // ================= PAGE 2: ARCHITECT FLOOR PLAN, 5-YEAR ROI & CONTACT =================
  doc.addPage();
  doc.setFillColor(250, 248, 245);
  doc.rect(0, 0, pageW, pageH, 'F');

  // Top Header Strip
  doc.setFillColor(15, 23, 42);
  doc.rect(0, 0, pageW, 20, 'F');
  doc.setTextColor(231, 198, 108);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text(`${u.heading}  -  ARCHITECTURAL FLOOR PLAN & 5-YEAR ROI`, margin, 13);

  // Embedded 2D Architectural Floor Plan Diagram
  if (floorPlanDataUrl) {
    doc.addImage(floorPlanDataUrl, 'JPEG', margin, 26, contentW, 115);
    doc.setDrawColor(203, 213, 225);
    doc.rect(margin, 26, contentW, 115);
  }

  // 5-Year Investment & Appreciation Chart/Table (20% CAGR)
  let y2 = 150;
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('NEXT 5-YEAR APPRECIATION & PROFIT PROJECTION (20% ANNUAL CAGR)', margin, y2);

  y2 += 5;
  const r = 0.2;
  const y1Val = u.priceLakhs * Math.pow(1 + r, 1);
  const y3Val = u.priceLakhs * Math.pow(1 + r, 3);
  const y5Val = u.priceLakhs * Math.pow(1 + r, 5);
  const netGain = y5Val - u.priceLakhs;
  const monthlyRent =
    Math.round(((u.priceLakhs * 100000 * (u.isPlot ? 0.038 : 0.045)) / 12) / 500) * 500;

  const bars = [
    { label: 'Current Price', val: u.priceLakhs, ratio: u.priceLakhs / y5Val, isTop: false },
    { label: 'Year 1 Projected', val: y1Val, ratio: y1Val / y5Val, isTop: false },
    { label: 'Year 3 Projected', val: y3Val, ratio: y3Val / y5Val, isTop: false },
    { label: 'Year 5 Projected', val: y5Val, ratio: 1, isTop: true },
  ];

  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, y2, contentW, 56, 3, 3, 'FD');

  bars.forEach((b, idx) => {
    const by = y2 + 9 + idx * 11;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(51, 65, 85);
    doc.text(b.label, margin + 5, by);

    // Track
    const barX = margin + 42;
    const maxBarW = 94;
    doc.setFillColor(226, 232, 240);
    doc.roundedRect(barX, by - 3.5, maxBarW, 4.5, 2, 2, 'F');

    // Fill
    if (b.isTop) doc.setFillColor(197, 155, 39);
    else doc.setFillColor(21, 128, 61);
    doc.roundedRect(barX, by - 3.5, maxBarW * b.ratio, 4.5, 2, 2, 'F');

    doc.setTextColor(b.isTop ? 180 : 15, b.isTop ? 120 : 23, b.isTop ? 10 : 42);
    doc.text(`Rs. ${b.val.toFixed(2)} Lakhs`, pageW - margin - 5, by, { align: 'right' });
  });

  // Net Gain & Rental Summary Strip
  doc.setFillColor(21, 128, 61);
  doc.roundedRect(margin + 5, y2 + 45, contentW - 10, 8, 2, 2, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.text(
    `Projected 5-Year Net Profit: +Rs. ${netGain.toFixed(2)} Lakhs   |   Est. Rental Yield: Rs. ${monthlyRent.toLocaleString('en-IN')} / month`,
    pageW / 2,
    y2 + 50.5,
    { align: 'center' }
  );

  // Approved Bank Partners Strip
  y2 += 63;
  doc.setFillColor(241, 245, 249);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, y2, contentW, 18, 2.5, 2.5, 'FD');
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('APPROVED BANKING & FINANCE PARTNERS (UP TO 85% LOAN):', margin + 5, y2 + 6.5);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(21, 128, 61);
  doc.text(
    'SBI Home Loans  |  HDFC Bank  |  ICICI Bank  |  Bank of Baroda  |  PNB  |  LIC Housing Finance',
    margin + 5,
    y2 + 13.5
  );

  // Site Office & Relationship Manager Contact Card
  y2 += 24;
  doc.setFillColor(15, 23, 42);
  doc.roundedRect(margin, y2, contentW, 40, 3, 3, 'F');

  doc.setTextColor(197, 155, 39);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text('SITE OFFICE & RELATIONSHIP MANAGER', margin + 6, y2 + 9);

  doc.setTextColor(250, 248, 245);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text(`Site Address: ${sanitizePdfText(PROJECT_CONFIG.siteAddress)}`, margin + 6, y2 + 16.5);
  doc.text(`Office Hub: ${sanitizePdfText(PROJECT_CONFIG.officeAddress)}`, margin + 6, y2 + 22.5);

  const rm = PROJECT_CONFIG.team[2];
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(110, 231, 183);
  doc.text(
    `Advisor: ${rm.name} (${rm.designation})  |  Call: ${rm.phone}`,
    margin + 6,
    y2 + 30
  );
  doc.link(margin + 6, y2 + 26, 130, 6, { url: `tel:${rm.phone.replace(/\s+/g, '')}` });

  const waUrl = `https://wa.me/${PROJECT_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hello, I downloaded the PDF Brochure for ${u.heading} (${u.priceDisplay}) and want to book a site visit.`
  )}`;
  doc.setTextColor(231, 198, 108);
  doc.text(`Click to Chat on WhatsApp: +91 ${PROJECT_CONFIG.whatsappNumber}`, margin + 6, y2 + 36);
  doc.link(margin + 6, y2 + 32, 110, 6, { url: waUrl });

  // QR / Location Badge Box on right side of contact card
  doc.setFillColor(250, 248, 245);
  doc.roundedRect(pageW - margin - 34, y2 + 5, 28, 30, 2, 2, 'F');
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.text('GOOGLE MAPS', pageW - margin - 20, y2 + 13, { align: 'center' });
  doc.setFontSize(6.5);
  doc.setTextColor(21, 128, 61);
  doc.text('NH-21 Corridor', pageW - margin - 20, y2 + 19, { align: 'center' });
  doc.text('Click for Pin', pageW - margin - 20, y2 + 26, { align: 'center' });
  doc.link(pageW - margin - 34, y2 + 5, 28, 30, {
    url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(PROJECT_CONFIG.siteAddress)}`,
  });

  // Page 2 Footer
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(100, 116, 139);
  doc.text(
    `Page 2 of 2  |  ${PROJECT_CONFIG.brandName}  |  Digital Brochure System by TK Web Solutions`,
    pageW / 2,
    288,
    { align: 'center' }
  );

  const dataUri = doc.output('datauristring');
  const pdfBase64 = dataUri.includes(',') ? dataUri.split(',')[1] : '';

  doc.save(u.fileName);
  return {
    ...u,
    pdfFileName: u.fileName,
    pdfBase64,
  };
}
