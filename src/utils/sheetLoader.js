export const GOOGLE_SHEET_CSV_URL =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vQOsz_r-ZYxo4sMWi3GmD5YW5ows9Oq0y0LQ5B9P8wWJwnj7Prr_EN83W1DWpt5jjQJ3JRr0D55Aa7R/pub?gid=0&single=true&output=csv';

/**
 * Serial ordering starting right from the Main Entrance Gate (East) block-by-block inward:
 * Block C (Gate Sector): 1..9 | Block B (Central Park Sector): 10..17 | Block A (West Sector): 18..32
 */
export const GATE_TO_INWARD_ORDER = [
  // Block C (1-9, starting at the Main Entrance Gate corner)
  '47', '39', '40', '41', '44', '43', '42', '46', '45',
  // Block B (10-17, Central Park & 40 FT Boulevard)
  '35', '28', '29', '30', '32', '31', '33', '34',
  // Block A (18-32, West Avenue & 6.0M Road)
  '18', '23', '24', '14', '13', '10', '11', '12', '16', '17', '22', '21', '20', '19', '15',
];

export const DEMO_CSV_DATA = `plot_id,plot_no,block,dimensions_ft,frontage_ft,depth_ft,plot_area_sqft,plot_area_sqm,facing,rate_per_sqft,total_price_inr,total_price_lakhs,road_access,status,rera_no,title_status,floor_plan_type,developer_name
PL-010,10,Block A,30' x 40',30,40,"1,200 sq ft",111.5 sq m,East,"₹3,100","₹3,720,000",37.20 L,9 m - East,Open Plot,RAJ/P/2026/3124,100% Freehold Clear Title,2BHK Standard,Royal Greens Developers
PL-011,11,Block A,30' x 40',30,40,"1,200 sq ft",111.5 sq m,East,"₹3,100","₹3,720,000",37.20 L,9 m - East,Open Plot,RAJ/P/2026/3124,100% Freehold Clear Title,2BHK Standard,Royal Greens Developers
PL-012,12,Block A,30' x 40',30,40,"1,200 sq ft",111.5 sq m,East,"₹3,150","₹3,780,000",37.80 L,9 m - East,Reserved,RAJ/P/2026/3124,100% Freehold Clear Title,2BHK Standard,Royal Greens Developers
PL-013,13,Block A,30' x 50',30,50,"1,500 sq ft",139.4 sq m,North,"₹3,200","₹4,800,000",48.00 L,40 FT Main Road,Sold Out,RAJ/P/2026/3124,100% Freehold Clear Title,2BHK Duplex,Royal Greens Developers
PL-014,14,Block A,30' x 50',30,50,"1,500 sq ft",139.4 sq m,North,"₹3,200","₹4,800,000",48.00 L,40 FT Main Road,Sold Out,RAJ/P/2026/3124,100% Freehold Clear Title,2BHK Duplex,Royal Greens Developers
PL-015,15,Block A,30' x 40',30,40,"1,200 sq ft",111.5 sq m,West,"₹3,050","₹3,660,000",36.60 L,9 m - West,Open Plot,RAJ/P/2026/3124,100% Freehold Clear Title,2BHK Standard,Royal Greens Developers
PL-016,16,Block A,30' x 40',30,40,"1,200 sq ft",111.5 sq m,East,"₹3,150","₹3,780,000",37.80 L,9 m - East,Open Plot,RAJ/P/2026/3124,100% Freehold Clear Title,2BHK Standard,Royal Greens Developers
PL-017,17,Block A,30' x 40',30,40,"1,200 sq ft",111.5 sq m,East,"₹3,150","₹3,780,000",37.80 L,9 m - East,Open Plot,RAJ/P/2026/3124,100% Freehold Clear Title,2BHK Standard,Royal Greens Developers
PL-018,18,Block A,40' x 50',40,50,"2,000 sq ft",185.8 sq m,North-East,"₹3,350","₹6,700,000",67.00 L,40 FT Main Road,Reserved,RAJ/P/2026/3124,100% Freehold Clear Title,3BHK Corner,Royal Greens Developers
PL-019,19,Block A,30' x 40',30,40,"1,200 sq ft",111.5 sq m,West,"₹3,000","₹3,600,000",36.00 L,9 m - West,Open Plot,RAJ/P/2026/3124,100% Freehold Clear Title,2BHK Standard,Royal Greens Developers
PL-020,20,Block A,30' x 40',30,40,"1,200 sq ft",111.5 sq m,West,"₹3,000","₹3,600,000",36.00 L,9 m - West,Open Plot,RAJ/P/2026/3124,100% Freehold Clear Title,2BHK Standard,Royal Greens Developers
PL-021,21,Block A,25' x 40',25,40,"1,000 sq ft",92.9 sq m,South,"₹3,000","₹3,000,000",30.00 L,6.0M WIDE ROAD,Open Plot,RAJ/P/2026/3124,100% Freehold Clear Title,2BHK Standard,Royal Greens Developers
PL-022,22,Block A,25' x 40',25,40,"1,000 sq ft",92.9 sq m,South,"₹3,000","₹3,000,000",30.00 L,6.0M WIDE ROAD,Reserved,RAJ/P/2026/3124,100% Freehold Clear Title,2BHK Standard,Royal Greens Developers
PL-023,23,Block A,30' x 50',30,50,"1,500 sq ft",139.4 sq m,North,"₹3,200","₹4,800,000",48.00 L,30 FT Internal Road,Sold Out,RAJ/P/2026/3124,100% Freehold Clear Title,2BHK Duplex,Royal Greens Developers
PL-024,24,Block A,40' x 50',40,50,"2,000 sq ft",185.8 sq m,North-East,"₹3,300","₹6,600,000",66.00 L,40 FT Main Road,Sold Out,RAJ/P/2026/3124,100% Freehold Clear Title,3BHK Corner,Royal Greens Developers
PL-028,28,Block B,30' x 40',30,40,"1,200 sq ft",111.5 sq m,East,"₹3,100","₹3,720,000",37.20 L,9 m - East,Open Plot,RAJ/P/2026/3124,100% Freehold Clear Title,2BHK Standard,Royal Greens Developers
PL-029,29,Block B,30' x 40',30,40,"1,200 sq ft",111.5 sq m,East,"₹3,100","₹3,720,000",37.20 L,9 m - East,Open Plot,RAJ/P/2026/3124,100% Freehold Clear Title,2BHK Standard,Royal Greens Developers
PL-030,30,Block B,30' x 40',30,40,"1,200 sq ft",111.5 sq m,East,"₹3,150","₹3,780,000",37.80 L,9 m - East,Reserved,RAJ/P/2026/3124,100% Freehold Clear Title,2BHK Standard,Royal Greens Developers
PL-031,31,Block B,35' x 45',35,45,"1,575 sq ft",146.3 sq m,North,"₹3,250","₹5,118,750",51.19 L,30 FT Internal Road,Open Plot,RAJ/P/2026/3124,100% Freehold Clear Title,2BHK Duplex,Royal Greens Developers
PL-032,32,Block B,35' x 45',35,45,"1,575 sq ft",146.3 sq m,North,"₹3,250","₹5,118,750",51.19 L,30 FT Internal Road,Open Plot,RAJ/P/2026/3124,100% Freehold Clear Title,2BHK Duplex,Royal Greens Developers
PL-033,33,Block B,30' x 40',30,40,"1,200 sq ft",111.5 sq m,West,"₹3,000","₹3,600,000",36.00 L,9 m - West,Sold Out,RAJ/P/2026/3124,100% Freehold Clear Title,2BHK Standard,Royal Greens Developers
PL-034,34,Block B,30' x 40',30,40,"1,200 sq ft",111.5 sq m,West,"₹3,050","₹3,660,000",36.60 L,9 m - West,Open Plot,RAJ/P/2026/3124,100% Freehold Clear Title,2BHK Standard,Royal Greens Developers
PL-035,35,Block B,40' x 50',40,50,"2,000 sq ft",185.8 sq m,North-East,"₹3,350","₹6,700,000",67.00 L,40 FT Main Road,Reserved,RAJ/P/2026/3124,100% Freehold Clear Title,3BHK Corner,Royal Greens Developers
PL-039,39,Block C,30' x 40',30,40,"1,200 sq ft",111.5 sq m,East,"₹3,100","₹3,720,000",37.20 L,9 m - East,Open Plot,RAJ/P/2026/3124,100% Freehold Clear Title,2BHK Standard,Royal Greens Developers
PL-040,40,Block C,30' x 40',30,40,"1,200 sq ft",111.5 sq m,East,"₹3,150","₹3,780,000",37.80 L,9 m - East,Open Plot,RAJ/P/2026/3124,100% Freehold Clear Title,2BHK Standard,Royal Greens Developers
PL-041,41,Block C,30' x 40',30,40,"1,200 sq ft",111.5 sq m,East,"₹3,150","₹3,780,000",37.80 L,9 m - East,Sold Out,RAJ/P/2026/3124,100% Freehold Clear Title,2BHK Standard,Royal Greens Developers
PL-042,42,Block C,30' x 50',30,50,"1,500 sq ft",139.4 sq m,North,"₹3,200","₹4,800,000",48.00 L,30 FT Internal Road,Open Plot,RAJ/P/2026/3124,100% Freehold Clear Title,2BHK Duplex,Royal Greens Developers
PL-043,43,Block C,30' x 50',30,50,"1,500 sq ft",139.4 sq m,North,"₹3,200","₹4,800,000",48.00 L,30 FT Internal Road,Open Plot,RAJ/P/2026/3124,100% Freehold Clear Title,2BHK Duplex,Royal Greens Developers
PL-044,44,Block C,25' x 40',25,40,"1,000 sq ft",92.9 sq m,South,"₹3,000","₹3,000,000",30.00 L,6.0M WIDE ROAD,Reserved,RAJ/P/2026/3124,100% Freehold Clear Title,2BHK Standard,Royal Greens Developers
PL-045,45,Block C,30' x 40',30,40,"1,200 sq ft",111.5 sq m,West,"₹3,050","₹3,660,000",36.60 L,9 m - West,Open Plot,RAJ/P/2026/3124,100% Freehold Clear Title,2BHK Standard,Royal Greens Developers
PL-046,46,Block C,30' x 40',30,40,"1,200 sq ft",111.5 sq m,West,"₹3,050","₹3,660,000",36.60 L,9 m - West,Sold Out,RAJ/P/2026/3124,100% Freehold Clear Title,2BHK Standard,Royal Greens Developers
PL-047,47,Block C,40' x 50',40,50,"2,000 sq ft",185.8 sq m,North-East,"₹3,350","₹6,700,000",67.00 L,40 FT Main Road,Open Plot,RAJ/P/2026/3124,100% Freehold Clear Title,3BHK Corner,Royal Greens Developers`;

export function parseCsv(csvText) {
  const rows = [];
  let currentRow = [];
  let currentField = '';
  let inQuotes = false;

  const text = csvText.replace(/^\uFEFF/, '').trim();
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    const nextChar = text[i + 1];

    if (inQuotes) {
      if (char === '"' && nextChar === '"') {
        currentField += '"';
        i += 1;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        currentField += char;
      }
    } else if (char === '"') {
      inQuotes = true;
    } else if (char === ',') {
      currentRow.push(currentField.trim());
      currentField = '';
    } else if (char === '\r' && nextChar === '\n') {
      currentRow.push(currentField.trim());
      rows.push(currentRow);
      currentRow = [];
      currentField = '';
      i += 1;
    } else if (char === '\n' || char === '\r') {
      currentRow.push(currentField.trim());
      rows.push(currentRow);
      currentRow = [];
      currentField = '';
    } else {
      currentField += char;
    }
  }

  if (currentField.length > 0 || currentRow.length > 0) {
    currentRow.push(currentField.trim());
    rows.push(currentRow);
  }

  if (rows.length < 2) return [];

  const headers = rows[0].map((h) => h.trim());
  const rawRecords = rows
    .slice(1)
    .filter((row) => row.some((cell) => cell !== ''))
    .map((row) => {
      const record = {};
      headers.forEach((header, idx) => {
        record[header] = row[idx] ?? '';
      });
      return record;
    });

  // Sort block-by-block from the Main Entrance Gate inward and enforce serial 1..32 numbering
  const sorted = [...rawRecords].sort((a, b) => {
    const ia = GATE_TO_INWARD_ORDER.indexOf(String(a.plot_no || '').trim());
    const ib = GATE_TO_INWARD_ORDER.indexOf(String(b.plot_no || '').trim());
    const rankA = ia === -1 ? 999 : ia;
    const rankB = ib === -1 ? 999 : ib;
    return rankA - rankB;
  });

  return sorted.map((record, idx) => normalizePlotRecord(record, idx + 1));
}

function normalizeStatus(raw) {
  const value = (raw || '').trim().toLowerCase();
  if (value === 'reserved' || value === 'hold' || value === 'booked') return 'Reserved';
  if (value === 'sold out' || value === 'sold') return 'Sold Out';
  return 'Open Plot';
}

function parseNumber(val, fallback = 0) {
  const num = Number(String(val ?? '').replace(/[^0-9.]/g, ''));
  return Number.isFinite(num) && num > 0 ? num : fallback;
}

export function normalizePlotRecord(raw, serialNumber) {
  const frontageNum = parseNumber(raw.frontage_ft, 30);
  const depthNum = parseNumber(raw.depth_ft, 40);
  const areaSqFtNum = parseNumber(raw.plot_area_sqft, frontageNum * depthNum);
  const areaSqYdNum = Number((areaSqFtNum / 9).toFixed(1));
  const status = normalizeStatus(raw.status);
  const serialNo = serialNumber || parseNumber(raw.plot_no, 1);

  // Align Block label cleanly with the serial block-by-block sequence from the Entrance Gate
  const blockLabel =
    serialNo <= 9 ? 'Block A (Gate Sector)' : serialNo <= 17 ? 'Block B (Park Sector)' : 'Block C (West Avenue)';

  return {
    ...raw,
    sheet_plot_ref: String(raw.plot_no || '').trim(),
    plot_no: String(serialNo),
    plot_id: `PL-${String(serialNo).padStart(2, '0')}`,
    block: blockLabel,
    plotNoNum: serialNo,
    frontageNum,
    depthNum,
    areaSqFtNum,
    areaSqYdNum,
    status,
    dimensionsCompact: `${frontageNum}×${depthNum} ft`,
    dimensionsDisplay: raw.dimensions_ft || `${frontageNum}' × ${depthNum}'`,
    rateDisplay: (raw.rate_per_sqft || '₹3,100').replace(/^₹(?!\s)/, '₹ '),
    priceLakhsDisplay: raw.total_price_lakhs?.startsWith('₹')
      ? raw.total_price_lakhs
      : `₹ ${raw.total_price_lakhs || '37.20 L'}`,
  };
}

export function getFallbackPlots() {
  return parseCsv(DEMO_CSV_DATA);
}

export async function fetchPlotsData(url = GOOGLE_SHEET_CSV_URL) {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 7000);

    const response = await fetch(url, {
      method: 'GET',
      cache: 'no-store',
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const csvText = await response.text();
    const parsed = parseCsv(csvText);

    if (!parsed.length || !parsed[0].plot_no) {
      throw new Error('CSV parsed empty or missing plot_no column');
    }

    return {
      plots: parsed,
      source: 'live',
      lastUpdated: new Date().toISOString(),
      error: null,
    };
  } catch (error) {
    return {
      plots: getFallbackPlots(),
      source: 'fallback',
      lastUpdated: new Date().toISOString(),
      error: error?.message || 'Offline fallback active',
    };
  }
}
