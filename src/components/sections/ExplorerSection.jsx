import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Building2, Compass, Layers } from 'lucide-react';
import TownshipScene from '../scene/TownshipScene';
import FlatsTowerScene from '../scene/FlatsTowerScene';
import FloatingHud from '../ui/FloatingHud';
import PlotDetailDrawer from '../ui/PlotDetailDrawer';
import { FLATS_INVENTORY } from '../../data/flatsData';

export default function ExplorerSection({
  plots,
  dataSource,
  isSyncing,
  onRefreshSheet,
  onBookFromExplorer,
}) {
  const [activePhase, setActivePhase] = useState('plots'); // 'plots' | 'flats'

  // Phase 1: Plots state
  const [plotFilter, setPlotFilter] = useState('All');
  const [selectedPlotNo, setSelectedPlotNo] = useState(null);
  const [plotHouseMode, setPlotHouseMode] = useState('auto'); // 'auto' | 'forceOn' | 'forceOff'
  const [autoZoomHouse, setAutoZoomHouse] = useState(false);

  // Phase 2: Flats state
  const [flatFilter, setFlatFilter] = useState('All');
  const [selectedUnitNo, setSelectedUnitNo] = useState(null);
  const [showCutawayFlat, setShowCutawayFlat] = useState(false);

  // Shared 3D viewport state
  const [lightingMode, setLightingMode] = useState('day');
  const [resetSignal, setResetSignal] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isZoomActive, setIsZoomActive] = useState(false);

  // Escape exits fullscreen & disables scroll-zoom lock
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsFullscreen(false);
        setIsZoomActive(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Lock body scroll when fullscreen is active
  useEffect(() => {
    if (isFullscreen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isFullscreen]);

  const selectedPlot = useMemo(
    () => plots.find((p) => p.plot_no === selectedPlotNo) || null,
    [plots, selectedPlotNo]
  );

  const selectedUnit = useMemo(
    () => FLATS_INVENTORY.find((u) => u.unit_no === selectedUnitNo) || null,
    [selectedUnitNo]
  );

  const plotCounts = useMemo(() => {
    let open = 0;
    let reserved = 0;
    let sold = 0;
    plots.forEach((p) => {
      if (p.status === 'Open Plot') open += 1;
      else if (p.status === 'Reserved') reserved += 1;
      else if (p.status === 'Sold Out') sold += 1;
    });
    return { open, reserved, sold, total: plots.length };
  }, [plots]);

  const flatCounts = useMemo(() => {
    let open = 0;
    let reserved = 0;
    let sold = 0;
    FLATS_INVENTORY.forEach((u) => {
      if (u.status === 'Available') open += 1;
      else if (u.status === 'Reserved') reserved += 1;
      else if (u.status === 'Sold Out') sold += 1;
    });
    return { open, reserved, sold, total: FLATS_INVENTORY.length };
  }, []);

  const showHouseOnSelected = Boolean(
    selectedPlot &&
      (plotHouseMode === 'forceOn' || (plotHouseMode === 'auto' && autoZoomHouse))
  );

  const handleSelectPlot = useCallback((plot) => {
    setSelectedPlotNo(plot.plot_no);
    setPlotHouseMode('auto');
    setAutoZoomHouse(false);
    setIsZoomActive(true);
  }, []);

  const handleSelectFlat = useCallback((unit) => {
    setSelectedUnitNo(unit.unit_no);
    setShowCutawayFlat(false);
    setIsZoomActive(true);
  }, []);

  const handleToggleHouse = useCallback(() => {
    if (activePhase === 'plots') {
      setPlotHouseMode((prev) => {
        const currentlyOn = prev === 'forceOn' || (prev === 'auto' && autoZoomHouse);
        return currentlyOn ? 'forceOff' : 'forceOn';
      });
    } else {
      setShowCutawayFlat((prev) => !prev);
    }
  }, [activePhase, autoZoomHouse]);

  const handleResetView = useCallback(() => {
    if (activePhase === 'plots') {
      setSelectedPlotNo(null);
      setPlotHouseMode('auto');
      setAutoZoomHouse(false);
    } else {
      setSelectedUnitNo(null);
      setShowCutawayFlat(false);
    }
    setResetSignal((n) => n + 1);
  }, [activePhase]);

  const handleCloseDrawer = useCallback(() => {
    if (activePhase === 'plots') {
      setSelectedPlotNo(null);
      setPlotHouseMode('auto');
      setAutoZoomHouse(false);
    } else {
      setSelectedUnitNo(null);
      setShowCutawayFlat(false);
    }
  }, [activePhase]);

  return (
    <section id="explorer" className="bg-[#FAF8F5] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1B4332]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#1B4332] ring-1 ring-[#1B4332]/20">
              <Compass className="h-3.5 w-3.5" />
              Serial Plots 1–32 • Live Google Sheets Sync
            </span>
            <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-[#111315] sm:text-5xl">
              Interactive 3D Township &amp; Residential Explorer
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-stone-600 sm:text-base">
              Inspect live availability across sequentially numbered plots 1–32, explore
              2D architectural blueprints, and preview room-by-room 3D cutaway homes on
              any plot or high-rise apartment.
            </p>
          </div>

          {/* Phase Switcher Tabs */}
          <div className="inline-flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-slate-100/90 p-1.5">
            <button
              type="button"
              onClick={() => {
                setActivePhase('plots');
                setResetSignal((n) => n + 1);
              }}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                activePhase === 'plots'
                  ? 'bg-[#0B1120] text-[#F4D06F] shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Layers className="h-4 w-4" />
              <span>Phase 1: Royal Greens Plots (3D Layout)</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActivePhase('flats');
                setResetSignal((n) => n + 1);
              }}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                activePhase === 'flats'
                  ? 'bg-[#0B1120] text-[#F4D06F] shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Building2 className="h-4 w-4" />
              <span>Phase 2: Royal Heights 2/3 BHK Flats (3D Tower View)</span>
            </button>
          </div>
        </div>

        {/* Framed Interactive 3D Viewport (or Expanded Fullscreen) */}
        <div
          onPointerDown={() => setIsZoomActive(true)}
          onPointerLeave={() => {
            if (!isFullscreen) setIsZoomActive(false);
          }}
          className={
            isFullscreen
              ? 'fixed inset-0 z-50 h-screen w-screen bg-sky-100'
              : 'relative mt-8 h-[85vh] min-h-[560px] w-full overflow-hidden rounded-2xl border border-slate-200 bg-sky-100 shadow-2xl'
          }
        >
          {activePhase === 'plots' ? (
            <TownshipScene
              plots={plots}
              activeFilter={plotFilter}
              selectedPlot={selectedPlot}
              showHouseOnSelected={showHouseOnSelected}
              lightingMode={lightingMode}
              resetSignal={resetSignal}
              enableZoom={isFullscreen || isZoomActive}
              onSelectPlot={handleSelectPlot}
              onAutoZoomHouseChange={setAutoZoomHouse}
            />
          ) : (
            <FlatsTowerScene
              units={FLATS_INVENTORY}
              activeFilter={flatFilter}
              selectedUnit={selectedUnit}
              showCutawayFlat={showCutawayFlat}
              lightingMode={lightingMode}
              resetSignal={resetSignal}
              enableZoom={isFullscreen || isZoomActive}
              onSelectUnit={handleSelectFlat}
            />
          )}

          {/* Anchored 3D HUD */}
          <FloatingHud
            mode={activePhase}
            counts={activePhase === 'plots' ? plotCounts : flatCounts}
            activeFilter={activePhase === 'plots' ? plotFilter : flatFilter}
            onFilterChange={activePhase === 'plots' ? setPlotFilter : setFlatFilter}
            onResetView={handleResetView}
            lightingMode={lightingMode}
            onToggleLighting={() =>
              setLightingMode((mode) => (mode === 'day' ? 'sunset' : 'day'))
            }
            dataSource={dataSource}
            isSyncing={isSyncing}
            onRefreshSheet={onRefreshSheet}
            hasSelectedItem={Boolean(
              activePhase === 'plots' ? selectedPlot : selectedUnit
            )}
            isFullscreen={isFullscreen}
            onToggleFullscreen={() => setIsFullscreen((f) => !f)}
            isZoomActive={isZoomActive}
          />

          {/* Anchored Right-Side Detail Drawer */}
          <PlotDetailDrawer
            mode={activePhase}
            item={activePhase === 'plots' ? selectedPlot : selectedUnit}
            showHouse={
              activePhase === 'plots' ? showHouseOnSelected : showCutawayFlat
            }
            onToggleHouse={handleToggleHouse}
            onBookVisit={(item, mode) => {
              setIsFullscreen(false);
              onBookFromExplorer(item, mode);
            }}
            onClose={handleCloseDrawer}
          />
        </div>
      </div>
    </section>
  );
}
