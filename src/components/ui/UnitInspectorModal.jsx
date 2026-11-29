import React, { useMemo, useState } from 'react';
import {
  X,
  Ruler,
  TrendingUp,
  Eye,
  Calendar,
  MessageCircle,
  CheckCircle2,
  Sparkles,
  FileDown,
  Loader2,
} from 'lucide-react';
import FloorPlanSvg from './FloorPlanSvg';
import { PROJECT_CONFIG } from '../../config/projectConfig';
import { generateUnitPdfBrochure } from '../../utils/pdfBrochureGenerator';

function parsePriceLakhs(item) {
  const str = item?.priceLakhsDisplay || item?.total_price_lakhs || '37.20';
  const num = Number(String(str).replace(/[^0-9.]/g, ''));
  return Number.isFinite(num) && num > 0 ? num : 37.2;
}

const INTERIOR_LOOKS = [
  { key: 'exterior', label: 'Villa / Tower Exterior', plotSrc: '/images/after-villa.jpg', flatSrc: '/images/hero-villa.jpg' },
  { key: 'living', label: 'Double-Height Living Room', plotSrc: '/images/interior-living.jpg', flatSrc: '/images/after-flat.jpg' },
  { key: 'kitchen', label: 'Modular Island Kitchen', plotSrc: '/images/interior-kitchen.jpg', flatSrc: '/images/interior-kitchen.jpg' },
];

export default function UnitInspectorModal({
  unit,
  isOpen,
  onClose,
  onBookUnit,
  onRequestBrochureDownload,
  onPdfGenerating,
}) {
  const [activeTab, setActiveTab] = useState('look'); // 'look' | 'cad' | 'roi'
  const [constructionState, setConstructionState] = useState('after'); // 'before' | 'after'
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState(0);
  const [growthRate, setGrowthRate] = useState(20);
  const [downloadingPdf, setDownloadingPdf] = useState(false);

  const isPlot = unit?.kind === 'plot';
  const baseLakhs = useMemo(() => (unit ? parsePriceLakhs(unit) : 37.2), [unit]);

  const roomBreakdown = useMemo(() => {
    if (!unit) return [];
    const f = unit.frontageNum || 30;
    const d = unit.depthNum || 40;
    const toSqM = (w, h) => ((w * h) / 10.764).toFixed(1);

    const livingW = Math.round(f * 0.48);
    const livingD = Math.round(d * 0.36);
    const diningW = Math.round(f * 0.36);
    const diningD = Math.round(d * 0.28);
    const kitchenW = Math.round(f * 0.3);
    const kitchenD = Math.round(d * 0.24);
    const masterW = Math.round(f * 0.44);
    const masterD = Math.round(d * 0.34);
    const bed2W = Math.round(f * 0.38);
    const bed2D = Math.round(d * 0.3);
    const bathW = Math.max(6, Math.round(f * 0.22));
    const bathD = Math.max(8, Math.round(d * 0.2));

    return [
      { name: 'Living Lounge', ft: `${livingW}' × ${livingD}'`, sqm: `${toSqM(livingW, livingD)} sq m` },
      { name: 'Dining Hall', ft: `${diningW}' × ${diningD}'`, sqm: `${toSqM(diningW, diningD)} sq m` },
      { name: 'Modular Kitchen', ft: `${kitchenW}' × ${kitchenD}'`, sqm: `${toSqM(kitchenW, kitchenD)} sq m` },
      { name: 'Master Suite', ft: `${masterW}' × ${masterD}'`, sqm: `${toSqM(masterW, masterD)} sq m` },
      { name: 'Bedroom 2', ft: `${bed2W}' × ${bed2D}'`, sqm: `${toSqM(bed2W, bed2D)} sq m` },
      { name: 'Designer Bath', ft: `${bathW}' × ${bathD}'`, sqm: `${toSqM(bathW, bathD)} sq m` },
    ];
  }, [unit]);

  const projection = useMemo(() => {
    const r = growthRate / 100;
    const y1 = baseLakhs * Math.pow(1 + r, 1);
    const y3 = baseLakhs * Math.pow(1 + r, 3);
    const y5 = baseLakhs * Math.pow(1 + r, 5);
    const netProfit = y5 - baseLakhs;
    const roiPct = ((netProfit / baseLakhs) * 100).toFixed(0);
    const monthlyRent =
      Math.round(((baseLakhs * 100000 * (isPlot ? 0.038 : 0.045)) / 12) / 500) * 500;

    return {
      bars: [
        { label: 'Current Price', value: baseLakhs, pct: Math.round((baseLakhs / y5) * 100), highlight: false },
        { label: 'Year 1', value: y1, pct: Math.round((y1 / y5) * 100), highlight: false },
        { label: 'Year 3', value: y3, pct: Math.round((y3 / y5) * 100), highlight: false },
        { label: 'Year 5 Projected', value: y5, pct: 100, highlight: true },
      ],
      netProfit: netProfit.toFixed(2),
      roiPct,
      monthlyRent: monthlyRent.toLocaleString('en-IN'),
    };
  }, [baseLakhs, growthRate, isPlot]);

  if (!isOpen || !unit) return null;

  const floorPlanItem = isPlot
    ? unit.raw
    : {
        plot_no: unit.unitNo,
        frontageNum: unit.frontageNum,
        depthNum: unit.depthNum,
        road_access: `${unit.subtitle}`,
        floor_plan_type: unit.planType,
      };

  const handleDownloadPdf = async () => {
    if (onRequestBrochureDownload) {
      onClose();
      onRequestBrochureDownload(unit, unit.kind === 'plot' ? 'plots' : 'flats');
      return;
    }
    setDownloadingPdf(true);
    const label = unit.kind === 'plot' ? `Plot #${unit.unitNo}` : `Flat #${unit.unitNo}`;
    onPdfGenerating?.(`Generating ${label} Architectural Brochure...`);
    try {
      await generateUnitPdfBrochure(unit, unit.kind === 'plot' ? 'plots' : 'flats');
    } finally {
      setDownloadingPdf(false);
      onPdfGenerating?.(null);
    }
  };

  const whatsappUrl = `https://wa.me/${PROJECT_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${PROJECT_CONFIG.brandName}, I inspected ${unit.title} (${unit.sizeDisplay}, ${unit.priceLakhsDisplay}) and would like the architectural floor plan & 5-year investment sheet.`
  )}`;

  const unitTag = isPlot ? `Plot #${unit.unitNo}` : `Flat #${unit.unitNo}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090D16]/80 p-3 backdrop-blur-lg sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Architectural & Investment Inspector for ${unit.title}`}
    >
      <div className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-[#F7F5F0] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#090D16] px-6 py-4 text-[#F7F5F0]">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-[#D4AF37] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#090D16]">
                {isPlot ? 'Residential Plot' : 'Sky Residence'}
              </span>
              <h3 className="font-heading text-2xl font-bold tracking-wide sm:text-3xl">
                {unit.title}
              </h3>
              <span className="rounded-full bg-[#10B981]/20 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">
                {unit.status}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-300">
              {unit.subtitle} • {unit.sizeDisplay} • {unit.facing} Facing •{' '}
              <span className="font-bold text-[#D4AF37]">{unit.priceLakhsDisplay}</span>
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
            aria-label="Close inspector"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Crisp 3-Tab Switcher */}
        <div className="flex flex-wrap gap-2 border-b border-slate-200 bg-white/80 px-6 py-3 backdrop-blur-md">
          {[
            { id: 'look', label: '1. Real Exterior & Interior Look' },
            { id: 'cad', label: '2. True CAD Dimension & Floor Plan' },
            { id: 'roi', label: '3. 5-Year Profit & PDF Brochure' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                activeTab === tab.id
                  ? 'bg-[#090D16] text-[#D4AF37] shadow-md'
                  : 'border border-slate-200 bg-white text-slate-600 hover:text-[#090D16]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Body */}
        <div className="drawer-scroll flex-1 overflow-y-auto p-6">
          {/* TAB 1: REAL EXTERIOR & INTERIOR LOOK */}
          {activeTab === 'look' && (
            <div className="glass-pearl rounded-2xl p-5">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#10B981]">
                    <Eye className="h-3.5 w-3.5" />
                    Architectural Photo Gallery
                  </span>
                  <h4 className="font-heading text-2xl font-bold text-[#090D16]">
                    Before vs. After Construction Showcase
                  </h4>
                </div>

                <div className="inline-flex rounded-full border border-slate-200 bg-white p-1">
                  <button
                    type="button"
                    onClick={() => setConstructionState('before')}
                    className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                      constructionState === 'before'
                        ? 'bg-[#090D16] text-white shadow'
                        : 'text-slate-600'
                    }`}
                  >
                    Before (Plot / Bare Shell)
                  </button>
                  <button
                    type="button"
                    onClick={() => setConstructionState('after')}
                    className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                      constructionState === 'after'
                        ? 'bg-[#10B981] text-white shadow'
                        : 'text-slate-600'
                    }`}
                  >
                    After (Finished Residence)
                  </button>
                </div>
              </div>

              <div className="mt-4 grid items-center gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="relative h-72 overflow-hidden rounded-2xl border border-slate-200 bg-[#090D16]">
                    {constructionState === 'after' ? (
                      <>
                        <img
                          src={
                            isPlot
                              ? INTERIOR_LOOKS[selectedPhotoIdx].plotSrc
                              : INTERIOR_LOOKS[selectedPhotoIdx].flatSrc
                          }
                          alt={INTERIOR_LOOKS[selectedPhotoIdx].label}
                          className="h-full w-full object-cover"
                        />
                        <div className="glass-obsidian absolute bottom-3 left-3 rounded-full px-3.5 py-1 text-xs font-semibold text-[#D4AF37]">
                          {INTERIOR_LOOKS[selectedPhotoIdx].label}
                        </div>
                      </>
                    ) : (
                      <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center text-white">
                        <div
                          className="absolute inset-0 opacity-30"
                          style={{
                            backgroundImage:
                              'linear-gradient(to right, rgba(212,175,55,0.3) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,185,129,0.3) 1px, transparent 1px)',
                            backgroundSize: '28px 28px',
                          }}
                        />
                        <div className="relative z-10 rounded-2xl border-2 border-dashed border-[#10B981]/70 bg-[#10B981]/15 px-8 py-6">
                          <p className="text-xs font-bold uppercase tracking-widest text-emerald-300">
                            {isPlot ? 'Demarcated Clear-Title Parcel' : 'RERA Structural Bare Shell'}
                          </p>
                          <p className="font-heading mt-1 text-3xl font-bold text-white">
                            {unit.dimensionsDisplay} ({unit.areaSqFtDisplay})
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {constructionState === 'after' && (
                    <div className="mt-3 grid grid-cols-3 gap-2.5">
                      {INTERIOR_LOOKS.map((ph, idx) => (
                        <button
                          key={ph.key}
                          type="button"
                          onClick={() => setSelectedPhotoIdx(idx)}
                          className={`overflow-hidden rounded-xl border-2 text-left transition ${
                            selectedPhotoIdx === idx
                              ? 'border-[#D4AF37] shadow-md'
                              : 'border-transparent opacity-75 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={isPlot ? ph.plotSrc : ph.flatSrc}
                            alt={ph.label}
                            className="h-16 w-full object-cover"
                          />
                          <p className="truncate bg-white px-2 py-1 text-[10px] font-bold text-[#090D16]">
                            {ph.label}
                          </p>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-3 lg:col-span-5">
                  <h5 className="font-heading text-xl font-bold text-[#090D16]">
                    Finished Architectural Specifications
                  </h5>
                  <ul className="space-y-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {[
                      'Italian travertine & warm oak wood flooring across living & suites',
                      'Floor-to-ceiling sliding glass glazing with brushed steel railings',
                      'Modular quartz kitchen counter with integrated hob & lighting',
                      'Covered car parking bay & landscaped terrace/podium garden',
                    ].map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: TRUE CAD DIMENSION & FLOOR PLAN */}
          {activeTab === 'cad' && (
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <FloorPlanSvg plot={floorPlanItem} />
              </div>

              <div className="glass-pearl rounded-2xl p-5 lg:col-span-5">
                <div className="flex items-center gap-2 border-b border-slate-200/70 pb-3">
                  <Ruler className="h-4 w-4 text-[#D4AF37]" />
                  <h4 className="font-heading text-xl font-bold text-[#090D16]">
                    Exact CAD Measurements (ft &amp; sq.m)
                  </h4>
                </div>

                <div className="mt-3 divide-y divide-slate-200/60 text-xs">
                  {roomBreakdown.map((room) => (
                    <div key={room.name} className="flex items-center justify-between py-2.5">
                      <span className="font-semibold text-slate-700">{room.name}</span>
                      <div className="text-right">
                        <span className="font-bold text-[#090D16]">{room.ft}</span>
                        <span className="ml-2 text-slate-400">({room.sqm})</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: 5-YEAR PROFIT & PDF BROCHURE */}
          {activeTab === 'roi' && (
            <div className="rounded-2xl bg-[#090D16] p-6 text-[#F7F5F0] shadow-xl">
              <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-4 sm:flex-row sm:items-center">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#D4AF37]">
                    <TrendingUp className="h-3.5 w-3.5" />
                    5-Year Profit &amp; Appreciation Projector
                  </span>
                  <h4 className="font-heading mt-1 text-2xl font-bold text-white">
                    Projected Wealth Growth ({growthRate}% Annual CAGR)
                  </h4>
                </div>

                <div className="flex items-center gap-2">
                  {[18, 20, 22].map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => setGrowthRate(rate)}
                      className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                        growthRate === rate
                          ? 'bg-[#D4AF37] text-[#090D16]'
                          : 'bg-white/10 text-slate-300 hover:bg-white/20'
                      }`}
                    >
                      {rate}% / yr
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid items-center gap-6 lg:grid-cols-12">
                <div className="space-y-3.5 lg:col-span-7">
                  {projection.bars.map((bar) => (
                    <div key={bar.label}>
                      <div className="mb-1 flex justify-between text-xs font-semibold">
                        <span className={bar.highlight ? 'text-[#D4AF37]' : 'text-slate-300'}>
                          {bar.label}
                        </span>
                        <span className={bar.highlight ? 'text-emerald-300' : 'text-white'}>
                          ₹ {bar.value.toFixed(2)} Lakhs
                        </span>
                      </div>
                      <div className="h-3 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            bar.highlight
                              ? 'bg-gradient-to-r from-[#10B981] to-[#D4AF37]'
                              : 'bg-[#10B981]/80'
                          }`}
                          style={{ width: `${bar.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-3 lg:col-span-5">
                  <div className="rounded-2xl border border-[#10B981]/35 bg-[#10B981]/15 p-4">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                      5-Year Net Profit
                    </p>
                    <p className="font-heading mt-1 text-2xl font-bold text-white sm:text-3xl">
                      +₹ {projection.netProfit} L
                    </p>
                    <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#D4AF37]">
                      <Sparkles className="h-3 w-3" />
                      +{projection.roiPct}% ROI
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/15 bg-white/5 p-4">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Est. Monthly Rental
                    </p>
                    <p className="font-heading mt-1 text-2xl font-bold text-[#D4AF37] sm:text-3xl">
                      ₹ {projection.monthlyRent}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-400">
                      {isPlot ? 'Post-Villa Yield' : 'Ready-to-Lease'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-white px-6 py-4">
          <div className="text-xs text-slate-500">
            <span className="font-bold text-[#090D16]">{unit.title}</span> •{' '}
            {unit.priceLakhsDisplay} • RERA: {PROJECT_CONFIG.reraNumber}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={downloadingPdf}
              onClick={handleDownloadPdf}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37] px-4 py-2.5 text-xs font-bold text-[#090D16] shadow-sm transition hover:brightness-110 disabled:opacity-70"
            >
              {downloadingPdf ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Generating PDF...</span>
                </>
              ) : (
                <>
                  <FileDown className="h-4 w-4" />
                  <span>Download {unitTag} Brochure (PDF)</span>
                </>
              )}
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#1ebe5d]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Sheet</span>
            </a>

            <button
              type="button"
              onClick={() => {
                onClose();
                onBookUnit(unit);
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#090D16] px-5 py-2.5 text-xs font-bold text-[#D4AF37] shadow transition hover:bg-[#10B981] hover:text-white"
            >
              <Calendar className="h-4 w-4" />
              <span>Book Site Visit</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
