import React, { useMemo, useState } from 'react';
import {
  X,
  CheckCircle2,
  Home,
  Calendar,
  MessageCircle,
  Building2,
  ShieldCheck,
  FileDown,
  Loader2,
  TrendingUp,
} from 'lucide-react';
import FloorPlanSvg from './FloorPlanSvg';
import { PROJECT_CONFIG } from '../../config/projectConfig';

const STATUS_BADGE = {
  'Open Plot': 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
  Available: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
  Reserved: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',
  'Sold Out': 'bg-red-50 text-red-700 ring-1 ring-red-200',
};

const STATUS_DOT = {
  'Open Plot': 'bg-[#10B981]',
  Available: 'bg-[#10B981]',
  Reserved: 'bg-amber-500',
  'Sold Out': 'bg-red-500',
};

const PHOTO_GALLERY = [
  { key: 'ext', label: 'Exterior', plotSrc: '/images/after-villa.jpg', flatSrc: '/images/hero-villa.jpg' },
  { key: 'living', label: 'Living', plotSrc: '/images/interior-living.jpg', flatSrc: '/images/after-flat.jpg' },
  { key: 'kitchen', label: 'Kitchen', plotSrc: '/images/interior-kitchen.jpg', flatSrc: '/images/interior-kitchen.jpg' },
];

export default function PlotDetailDrawer({
  mode = 'plots', // 'plots' | 'flats'
  item,
  showHouse,
  onToggleHouse,
  onBookVisit,
  onRequestBrochureDownload,
  onClose,
}) {
  const [activeTab, setActiveTab] = useState('cad'); // 'look' | 'cad' | 'roi'
  const [photoIndex, setPhotoIndex] = useState(0);
  const [growthRate, setGrowthRate] = useState(20);
  const [downloadingPdf, setDownloadingPdf] = useState(false);

  const isPlot = mode === 'plots';
  const baseLakhs = useMemo(() => {
    const raw = item?.priceLakhsDisplay || item?.total_price_lakhs || '37.80';
    const n = Number(String(raw).replace(/[^0-9.]/g, ''));
    return Number.isFinite(n) && n > 0 ? n : 37.8;
  }, [item]);

  const roi = useMemo(() => {
    const r = growthRate / 100;
    const y1 = baseLakhs * Math.pow(1 + r, 1);
    const y3 = baseLakhs * Math.pow(1 + r, 3);
    const y5 = baseLakhs * Math.pow(1 + r, 5);
    const netGain = y5 - baseLakhs;
    const rent =
      Math.round(((baseLakhs * 100000 * (isPlot ? 0.038 : 0.045)) / 12) / 500) * 500;
    return {
      bars: [
        { label: 'Today', val: baseLakhs, pct: (baseLakhs / y5) * 100 },
        { label: 'Year 1', val: y1, pct: (y1 / y5) * 100 },
        { label: 'Year 3', val: y3, pct: (y3 / y5) * 100 },
        { label: 'Year 5', val: y5, pct: 100, highlight: true },
      ],
      netGain: netGain.toFixed(2),
      rent: rent.toLocaleString('en-IN'),
    };
  }, [baseLakhs, growthRate, isPlot]);

  if (!item) return null;

  const titleLabel = isPlot ? `PLOT ${item.plot_no}` : `FLAT ${item.unit_no}`;
  const unitTag = isPlot ? `Plot #${item.plot_no}` : `Flat #${item.unit_no}`;
  const subtitleLabel = isPlot
    ? `${item.facing} facing · ${item.block}`
    : `${item.tower} · Floor ${item.floor} · ${item.facing} facing`;

  const badgeStyle = STATUS_BADGE[item.status] || STATUS_BADGE['Open Plot'];
  const dotStyle = STATUS_DOT[item.status] || STATUS_DOT['Open Plot'];

  const formattedRoadAccess = isPlot
    ? (item.road_access || `9 m — ${item.facing}`).replace(/\s*-\s*/g, ' — ')
    : `${item.wing} — Podium View`;

  const floorPlanItem = isPlot
    ? item
    : {
        plot_no: item.unit_no,
        frontageNum: item.frontageNum,
        depthNum: item.depthNum,
        road_access: `${item.tower} • ${item.wing}`,
        floor_plan_type: item.configType,
      };

  const whatsappText = encodeURIComponent(
    isPlot
      ? `Hello ${PROJECT_CONFIG.brandName}, I am interested in Plot ${item.plot_no} (${item.block}) at Royal Greens Enclave.\n• Size: ${item.dimensionsDisplay} (${item.plot_area_sqft})\n• Facing: ${item.facing}\n• Price: ${item.priceLakhsDisplay}\nPlease share availability and site visit details.`
      : `Hello ${PROJECT_CONFIG.brandName}, I am interested in ${item.bhk} Flat ${item.unit_no} (${item.tower}) at Royal Heights.\n• Area: ${item.areaSqFtDisplay}\n• Facing: ${item.facing}\n• Price: ${item.priceLakhsDisplay}\nPlease share floor plans and site visit details.`
  );
  const whatsappUrl = `https://wa.me/${PROJECT_CONFIG.whatsappNumber}?text=${whatsappText}`;

  const handleDownloadPdf = async () => {
    if (onRequestBrochureDownload) {
      onRequestBrochureDownload(item, mode);
      return;
    }
    setDownloadingPdf(true);
    try {
      const { generateUnitPdfBrochure } = await import('../../utils/pdfBrochureGenerator');
      await generateUnitPdfBrochure(item, mode);
    } finally {
      setDownloadingPdf(false);
    }
  };

  const monthlyEmiEst = Math.round(
    (baseLakhs * 100000 * 0.85 * (0.086 / 12) * Math.pow(1 + 0.086 / 12, 180)) /
      (Math.pow(1 + 0.086 / 12, 180) - 1)
  ).toLocaleString('en-IN');

  return (
    <aside
      className="glass-pearl absolute inset-x-0 bottom-0 z-30 flex max-h-[84%] flex-col rounded-t-3xl transition-all duration-300 md:inset-x-auto md:bottom-4 md:right-4 md:top-20 md:max-h-none md:w-[425px] md:rounded-2xl"
      aria-label={`Details for ${titleLabel}`}
    >
      <div className="flex justify-center pt-2.5 md:hidden">
        <div className="h-1.5 w-12 rounded-full bg-slate-300" />
      </div>

      {/* Header */}
      <div className="flex items-start justify-between border-b border-slate-200/70 px-5 pb-3 pt-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h4 className="font-heading text-2xl font-bold tracking-tight text-[#090D16]">
              {titleLabel}
            </h4>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${badgeStyle}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${dotStyle}`} />
              {item.status}
            </span>
          </div>
          <p className="mt-0.5 text-xs font-medium text-slate-500">{subtitleLabel}</p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="rounded-full p-2 text-slate-400 transition hover:bg-white/60 hover:text-slate-700"
          aria-label="Close details"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Crisp 3-Tab Visual Inspector Switcher */}
      <div className="grid grid-cols-3 gap-1 border-b border-slate-200/70 bg-white/40 px-4 py-2">
        {[
          { id: 'look', label: 'Exterior & Interior' },
          { id: 'cad', label: 'True CAD Plan' },
          { id: 'roi', label: '5-Yr ROI & PDF' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-xl px-2 py-1.5 text-[11px] font-bold transition ${
              activeTab === tab.id
                ? 'bg-[#090D16] text-[#D4AF37] shadow-sm'
                : 'text-slate-600 hover:bg-white/60'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Scrollable Body */}
      <div className="drawer-scroll flex-1 space-y-4 overflow-y-auto px-5 py-4">
        {/* Developer & Legal Info */}
        <div className="rounded-xl border border-slate-200/80 bg-white/65 p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#090D16]">
              <Building2 className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span>{item.developer_name || PROJECT_CONFIG.brandName}</span>
            </div>
            <div className="flex items-center gap-1 text-[11px] font-medium text-slate-500">
              <ShieldCheck className="h-3.5 w-3.5 text-slate-400" />
              <span>RERA: {item.rera_no || PROJECT_CONFIG.reraNumber}</span>
            </div>
          </div>
          <div className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#10B981]" />
            <span>{item.title_status || '100% Freehold Clear Title'}</span>
          </div>
        </div>

        {/* TAB 1: REAL EXTERIOR & INTERIOR LOOK */}
        {activeTab === 'look' && (
          <div className="space-y-3">
            <div className="relative h-48 overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-md">
              <img
                src={
                  isPlot
                    ? PHOTO_GALLERY[photoIndex].plotSrc
                    : PHOTO_GALLERY[photoIndex].flatSrc
                }
                alt={`${titleLabel} ${PHOTO_GALLERY[photoIndex].label}`}
                className="h-full w-full object-cover"
              />
              <span className="glass-obsidian absolute bottom-2.5 left-2.5 rounded-full px-3 py-1 text-[10px] font-bold text-[#D4AF37]">
                {PHOTO_GALLERY[photoIndex].label} Render Preview
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {PHOTO_GALLERY.map((ph, idx) => (
                <button
                  key={ph.key}
                  type="button"
                  onClick={() => setPhotoIndex(idx)}
                  className={`overflow-hidden rounded-xl border-2 transition ${
                    photoIndex === idx
                      ? 'border-[#D4AF37] shadow-md'
                      : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={isPlot ? ph.plotSrc : ph.flatSrc}
                    alt={ph.label}
                    className="h-14 w-full object-cover"
                  />
                  <span className="block bg-white/80 py-0.5 text-[10px] font-bold text-[#090D16]">
                    {ph.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: TRUE CAD DIMENSION & FLOOR PLAN */}
        {activeTab === 'cad' && (
          <>
            <FloorPlanSvg plot={floorPlanItem} />

            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl border border-slate-200 bg-white/80 p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  DIMENSIONS
                </p>
                <p className="mt-1 text-base font-bold text-[#090D16]">
                  {item.dimensionsDisplay}
                </p>
                <p className="text-[11px] text-slate-500">frontage × depth</p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white/80 p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {isPlot ? 'PLOT AREA' : 'SUPER AREA'}
                </p>
                <p className="mt-1 text-base font-bold text-[#090D16]">
                  {isPlot ? item.plot_area_sqft : item.areaSqFtDisplay}
                </p>
                <p className="text-[11px] text-slate-500">
                  {isPlot
                    ? `${item.plot_area_sqm} · ${item.areaSqYdNum} sq yd`
                    : item.carpetAreaDisplay}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white/80 p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  RATE
                </p>
                <p className="mt-1 text-base font-bold text-[#090D16]">
                  {item.rateDisplay}
                </p>
                <p className="text-[11px] text-slate-500">per sq ft</p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white/80 p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  TOTAL PRICE
                </p>
                <p className="mt-1 text-base font-bold text-emerald-700">
                  {item.priceLakhsDisplay}
                </p>
                <p className="text-[11px] text-slate-500">EMI ~₹{monthlyEmiEst}/mo</p>
              </div>

              <div className="col-span-2 rounded-xl border border-slate-200 bg-white/80 p-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {isPlot ? 'ROAD ACCESS' : 'WING / VIEW'}
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#090D16]">
                      {formattedRoadAccess}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      PLAN TYPE
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#090D16]">
                      {isPlot ? item.floor_plan_type : item.configType}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* TAB 3: 5-YEAR PROFIT & PDF BROCHURE */}
        {activeTab === 'roi' && (
          <div className="space-y-3">
            <div className="rounded-2xl bg-[#090D16] p-4 text-[#F7F5F0]">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#D4AF37]">
                  <TrendingUp className="h-3.5 w-3.5" />
                  5-Year Appreciation ({growthRate}%/yr)
                </span>
                <div className="flex gap-1">
                  {[18, 20, 22].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setGrowthRate(r)}
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        growthRate === r
                          ? 'bg-[#D4AF37] text-[#090D16]'
                          : 'bg-white/10 text-slate-300'
                      }`}
                    >
                      {r}%
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-3 space-y-2.5">
                {roi.bars.map((b) => (
                  <div key={b.label}>
                    <div className="mb-1 flex justify-between text-[11px] font-semibold">
                      <span className={b.highlight ? 'text-[#D4AF37]' : 'text-slate-300'}>
                        {b.label}
                      </span>
                      <span>₹ {b.val.toFixed(2)} L</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className={`h-full rounded-full ${
                          b.highlight ? 'bg-[#D4AF37]' : 'bg-[#10B981]'
                        }`}
                        style={{ width: `${b.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/10 pt-3 text-center">
                <div className="rounded-xl bg-white/5 p-2">
                  <p className="text-[10px] text-slate-400">Est. 5-Yr Profit</p>
                  <p className="text-sm font-extrabold text-[#10B981]">
                    +₹ {roi.netGain} L
                  </p>
                </div>
                <div className="rounded-xl bg-white/5 p-2">
                  <p className="text-[10px] text-slate-400">Est. Rental / Mo</p>
                  <p className="text-sm font-extrabold text-[#D4AF37]">₹ {roi.rent}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons Footer */}
      <div className="space-y-2 border-t border-slate-200/70 bg-white/75 px-5 py-3.5 backdrop-blur-md md:rounded-b-2xl">
        <button
          type="button"
          onClick={onToggleHouse}
          className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold shadow-sm transition ${
            showHouse
              ? 'bg-[#090D16] text-[#D4AF37] hover:bg-slate-800'
              : 'bg-[#10B981] text-white hover:bg-emerald-600'
          }`}
        >
          <Home className="h-4 w-4" />
          <span>
            {isPlot
              ? showHouse
                ? 'Hide After-Construction Villa'
                : 'View After Construction (3D Villa Preview)'
              : showHouse
              ? 'Hide 3D Cutaway Flat'
              : 'Toggle 3D Cutaway Flat'}
          </span>
        </button>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onBookVisit(item, mode)}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-[#090D16] transition hover:bg-slate-50"
          >
            <Calendar className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span>Book Site Visit</span>
          </button>

          <button
            type="button"
            disabled={downloadingPdf}
            onClick={handleDownloadPdf}
            className="flex items-center justify-center gap-1.5 rounded-xl bg-[#090D16] px-3 py-2 text-xs font-semibold text-[#D4AF37] shadow-sm transition hover:bg-slate-800 disabled:opacity-70"
          >
            {downloadingPdf ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>Generating...</span>
              </>
            ) : (
              <>
                <FileDown className="h-3.5 w-3.5" />
                <span>Download {unitTag} PDF</span>
              </>
            )}
          </button>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#25D366] px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#1ebe5d]"
        >
          <MessageCircle className="h-4 w-4" />
          <span>Enquire on WhatsApp</span>
        </a>
      </div>
    </aside>
  );
}
