import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Compass, TrendingUp, Maximize2, FileDown, Loader2 } from 'lucide-react';
import { FLATS_INVENTORY } from '../../data/flatsData';

const STATUS_PILL = {
  'Open Plot': 'bg-emerald-500 text-white',
  Available: 'bg-emerald-500 text-white',
  Reserved: 'bg-amber-500 text-[#090D16]',
  'Sold Out': 'bg-red-500 text-white',
};

function parsePriceValue(str) {
  const num = Number(String(str || '').replace(/[^0-9.]/g, ''));
  return Number.isFinite(num) && num > 0 ? num : 40;
}

export default function InventoryCardsSection({
  plots,
  commandFilters,
  onInspectUnit,
  onRequestBrochureDownload,
  onPdfGenerating,
}) {
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'plots' | 'flats'
  const [statusFilter, setStatusFilter] = useState('All');
  const [facingFilter, setFacingFilter] = useState('All');
  const [budgetFilter, setBudgetFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [downloadingId, setDownloadingId] = useState(null);

  useEffect(() => {
    if (!commandFilters) return;
    if (commandFilters.propertyType === 'Plot') {
      setActiveTab('plots');
      setSearchQuery('');
    } else if (commandFilters.propertyType === '2BHK') {
      setActiveTab('flats');
      setSearchQuery('2 BHK');
    } else if (commandFilters.propertyType === '3BHK') {
      setActiveTab('flats');
      setSearchQuery('3 BHK');
    } else {
      setActiveTab('all');
      setSearchQuery('');
    }
    setFacingFilter(commandFilters.facing || 'All');
    setBudgetFilter(commandFilters.budgetRange || 'All');
    setShowAll(true);
  }, [commandFilters]);

  const handleDownloadCardPdf = async (unit) => {
    if (onRequestBrochureDownload) {
      onRequestBrochureDownload(unit, unit.kind === 'plot' ? 'plots' : 'flats');
      return;
    }
    setDownloadingId(unit.id);
    const label = unit.kind === 'plot' ? `Plot #${unit.unitNo}` : `Flat #${unit.unitNo}`;
    onPdfGenerating?.(`Generating ${label} Architectural Brochure...`);
    try {
      const { generateUnitPdfBrochure } = await import('../../utils/pdfBrochureGenerator');
      await generateUnitPdfBrochure(unit, unit.kind === 'plot' ? 'plots' : 'flats');
    } finally {
      setDownloadingId(null);
      onPdfGenerating?.(null);
    }
  };

  const unifiedUnits = useMemo(() => {
    const plotCards = plots.map((p) => ({
      id: p.plot_id,
      kind: 'plot',
      unitNo: p.plot_no,
      title: `Plot ${p.plot_no}`,
      subtitle: p.block,
      sizeDisplay: `${p.dimensionsDisplay} • ${p.plot_area_sqft}`,
      dimensionsDisplay: p.dimensionsDisplay,
      areaSqFtDisplay: p.plot_area_sqft,
      frontageNum: p.frontageNum,
      depthNum: p.depthNum,
      facing: p.facing,
      priceLakhsDisplay: p.priceLakhsDisplay,
      status: p.status,
      planType: p.floor_plan_type,
      thumbnail: Number(p.plot_no) % 2 === 0 ? '/images/after-villa.jpg' : '/images/hero-villa.jpg',
      raw: p,
    }));

    const flatCards = FLATS_INVENTORY.map((u) => ({
      id: u.unit_id,
      kind: 'flat',
      unitNo: u.unit_no,
      title: `Flat ${u.unit_no}`,
      subtitle: `${u.tower} • Floor ${u.floor}`,
      sizeDisplay: `${u.bhk} • ${u.areaSqFtDisplay}`,
      dimensionsDisplay: u.dimensionsDisplay,
      areaSqFtDisplay: u.areaSqFtDisplay,
      frontageNum: u.frontageNum,
      depthNum: u.depthNum,
      facing: u.facing,
      priceLakhsDisplay: u.priceLakhsDisplay,
      status: u.status,
      planType: u.configType,
      thumbnail: '/images/after-flat.jpg',
      raw: u,
    }));

    return [...plotCards, ...flatCards];
  }, [plots]);

  const filteredUnits = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return unifiedUnits.filter((u) => {
      if (activeTab === 'plots' && u.kind !== 'plot') return false;
      if (activeTab === 'flats' && u.kind !== 'flat') return false;

      if (statusFilter !== 'All') {
        if (statusFilter === 'Available') {
          if (u.status !== 'Open Plot' && u.status !== 'Available') return false;
        } else if (u.status !== statusFilter) {
          return false;
        }
      }

      if (facingFilter !== 'All' && u.facing !== facingFilter) {
        return false;
      }

      if (budgetFilter !== 'All') {
        const val = parsePriceValue(u.priceLakhsDisplay);
        if (budgetFilter === 'under40' && val >= 40) return false;
        if (budgetFilter === '40to60' && (val < 40 || val > 60)) return false;
        if (budgetFilter === 'above60' && val <= 60) return false;
      }

      if (q) {
        const hay = `${u.title} ${u.subtitle} ${u.facing} ${u.sizeDisplay} ${u.status}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });
  }, [unifiedUnits, activeTab, statusFilter, facingFilter, budgetFilter, searchQuery]);

  const visibleUnits = showAll ? filteredUnits : filteredUnits.slice(0, 8);

  return (
    <section
      id="inventory-explorer"
      className="border-t border-slate-200 bg-[#FAF8F5] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#15803D]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#15803D]">
              <TrendingUp className="h-3.5 w-3.5" />
              Architectural Floor Plans &amp; 5-Year ROI Inspector
            </span>
            <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-5xl">
              Explore Every Plot &amp; Flat Card
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              Search and filter all 32 residential plots and 24 luxury apartments. Open
              any card to compare Before vs. After Construction and simulate its 5-year
              wealth growth.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Plot 12, A-101, East..."
              className="w-full rounded-full border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-xs font-medium text-slate-900 shadow-sm outline-none focus:border-[#15803D] focus:ring-2 focus:ring-[#15803D]/20"
            />
          </div>
        </motion.div>

        {/* Filter Bar: Category Tabs + Status Pills */}
        <div className="mt-8 flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center">
          <div className="inline-flex flex-wrap gap-1.5 rounded-full border border-slate-200 bg-white p-1 shadow-sm">
            {[
              { id: 'all', label: `All Units (${unifiedUnits.length})` },
              { id: 'plots', label: `Residential Plots (1–${plots.length})` },
              { id: 'flats', label: `Luxury Flats (${FLATS_INVENTORY.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  setShowAll(false);
                }}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                  activeTab === tab.id
                    ? 'bg-[#0F172A] text-[#E7C66C] shadow'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {['All', 'Available', 'Reserved', 'Sold Out'].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                  statusFilter === st
                    ? 'bg-[#15803D] text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Cards Grid */}
        {visibleUnits.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
            No plots or flats match &ldquo;{searchQuery}&rdquo; under the current filter.
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visibleUnits.map((unit) => (
              <article
                key={unit.id}
                className="glass-light group flex flex-col overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1.5 hover:border-[#D4AF37]/60"
              >
                <div className="relative h-44 w-full overflow-hidden bg-slate-900">
                  <img
                    src={unit.thumbnail}
                    alt={unit.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-transparent to-transparent" />
                  <span
                    className={`absolute right-3 top-3 rounded-full px-2.5 py-0.5 text-[11px] font-bold shadow ${
                      STATUS_PILL[unit.status] || 'bg-emerald-500 text-white'
                    }`}
                  >
                    {unit.status}
                  </span>
                  <div className="absolute bottom-3 left-3 text-white">
                    <p className="font-heading text-2xl font-bold leading-none">
                      {unit.title}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-200">{unit.subtitle}</p>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700">{unit.sizeDisplay}</span>
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <Compass className="h-3 w-3 text-[#C59B27]" />
                      {unit.facing}
                    </span>
                  </div>

                  <div className="mt-3 flex items-baseline justify-between border-t border-slate-100 pt-3">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Allotment Price
                      </p>
                      <p className="font-heading text-2xl font-bold text-[#15803D]">
                        {unit.priceLakhsDisplay}
                      </p>
                      <p className="text-[10px] font-semibold text-slate-500">
                        EMI ~₹{' '}
                        {(
                          Math.round(
                            ((parsePriceValue(unit.priceLakhsDisplay) *
                              100000 *
                              0.85 *
                              (0.086 / 12) *
                              Math.pow(1 + 0.086 / 12, 180)) /
                              (Math.pow(1 + 0.086 / 12, 180) - 1)) /
                              100
                          ) * 100
                        ).toLocaleString('en-IN')}
                        /mo
                      </p>
                    </div>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                      {unit.planType}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onInspectUnit(unit)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#0F172A] px-3 py-2.5 text-xs font-bold text-[#E7C66C] transition hover:bg-[#15803D] hover:text-white"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                      <span>Inspect Plan &amp; 5-Yr Profit</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDownloadCardPdf(unit)}
                      disabled={downloadingId === unit.id}
                      title={`Download ${unit.title} PDF Brochure`}
                      aria-label={`Download ${unit.title} PDF Brochure`}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-[#FAF8F5] text-[#0F172A] transition hover:border-[#C59B27] hover:bg-[#C59B27] hover:text-[#0F172A] disabled:opacity-60"
                    >
                      {downloadingId === unit.id ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <FileDown className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Show More / Less Toggle */}
        {filteredUnits.length > 8 && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="rounded-full border border-[#0F172A] bg-white px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0F172A] shadow-sm transition hover:bg-[#0F172A] hover:text-[#E7C66C]"
            >
              {showAll
                ? 'Show Fewer Units'
                : `View All ${filteredUnits.length} Matching Plots & Flats`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
