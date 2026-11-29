import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, ShieldCheck, Camera, Car } from 'lucide-react';
import TownshipScene, { STREET_WAYPOINTS } from '../scene/TownshipScene';
import FloatingHud from '../ui/FloatingHud';
import PlotDetailDrawer from '../ui/PlotDetailDrawer';

export default function Plots3DSection({
  plots,
  dataSource,
  isSyncing,
  onRefreshSheet,
  onBookPlot,
  onRequestBrochureDownload,
  streetViewTrigger,
}) {
  const [plotFilter, setPlotFilter] = useState('All');
  const [selectedPlotNo, setSelectedPlotNo] = useState(null);
  const [plotHouseMode, setPlotHouseMode] = useState('auto');
  const [autoZoomHouse, setAutoZoomHouse] = useState(false);
  const [lightingMode, setLightingMode] = useState('day');
  const [resetSignal, setResetSignal] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isZoomActive, setIsZoomActive] = useState(false);
  const [streetViewActive, setStreetViewActive] = useState(false);
  const [activeWaypoint, setActiveWaypoint] = useState(STREET_WAYPOINTS[0]);
  const [walkCommand, setWalkCommand] = useState(null);
  const [isInView, setIsInView] = useState(true);
  const viewportRef = useRef(null);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return undefined;
    const obs = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { rootMargin: '150px 0px', threshold: 0.02 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (streetViewTrigger > 0) {
      setSelectedPlotNo(null);
      setStreetViewActive(true);
      setActiveWaypoint(STREET_WAYPOINTS[0]);
      setIsZoomActive(true);
    }
  }, [streetViewTrigger]);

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

  useEffect(() => {
    document.body.style.overflow = isFullscreen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isFullscreen]);

  const selectedPlot = useMemo(
    () => plots.find((p) => p.plot_no === selectedPlotNo) || null,
    [plots, selectedPlotNo]
  );

  const counts = useMemo(() => {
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

  const handleToggleHouse = useCallback(() => {
    setPlotHouseMode((prev) => {
      const currentlyOn = prev === 'forceOn' || (prev === 'auto' && autoZoomHouse);
      return currentlyOn ? 'forceOff' : 'forceOn';
    });
  }, [autoZoomHouse]);

  const handleResetView = useCallback(() => {
    setSelectedPlotNo(null);
    setPlotHouseMode('auto');
    setAutoZoomHouse(false);
    setStreetViewActive(false);
    setResetSignal((n) => n + 1);
  }, []);

  const handleToggleStreetView = useCallback(() => {
    setStreetViewActive((prev) => {
      const next = !prev;
      if (next) {
        setSelectedPlotNo(null);
        setActiveWaypoint(STREET_WAYPOINTS[0]);
        setIsZoomActive(true);
      } else {
        setResetSignal((n) => n + 1);
      }
      return next;
    });
  }, []);

  return (
    <section id="plots-3d" className="bg-[#FAF8F5] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#15803D]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#15803D] ring-1 ring-[#15803D]/20">
              <Layers className="h-3.5 w-3.5" />
              Phase 1 • Serial Plots 1 to 32
            </span>
            <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-5xl">
              3D Plotted Township Masterplan
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              Tap any sequentially numbered plot (1–32) along our 40 ft &amp; 30 ft BT
              avenues to inspect live Google Sheets inventory and preview a custom villa
              after construction.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 text-xs font-semibold text-slate-700">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 shadow-sm">
              <Camera className="h-3.5 w-3.5 text-[#15803D]" />
              Corner CCTV Poles
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 shadow-sm">
              <Car className="h-3.5 w-3.5 text-[#C59B27]" />
              Visitor Parking Bays
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 shadow-sm">
              <ShieldCheck className="h-3.5 w-3.5 text-[#15803D]" />
              Gated Perimeter
            </span>
          </div>
        </motion.div>

        {/* Framed 3D Canvas with Scroll-Unlock, Off-Screen Pause & Fullscreen */}
        <div
          ref={viewportRef}
          onPointerDown={() => setIsZoomActive(true)}
          onPointerLeave={() => {
            if (!isFullscreen) setIsZoomActive(false);
          }}
          className={
            isFullscreen
              ? 'fixed inset-0 z-50 h-screen w-screen bg-sky-100'
              : 'relative mt-8 h-[80vh] min-h-[540px] w-full overflow-hidden rounded-2xl border border-slate-200 bg-sky-100 shadow-2xl'
          }
        >
          <TownshipScene
            plots={plots}
            activeFilter={plotFilter}
            selectedPlot={selectedPlot}
            showHouseOnSelected={showHouseOnSelected}
            lightingMode={lightingMode}
            resetSignal={resetSignal}
            enableZoom={isFullscreen || isZoomActive}
            isVisible={isFullscreen || isInView}
            streetViewActive={streetViewActive}
            activeWaypoint={activeWaypoint}
            walkCommand={walkCommand}
            onSelectWaypoint={(wp) => setActiveWaypoint(wp)}
            onSelectPlot={(p) => {
              setStreetViewActive(false);
              handleSelectPlot(p);
            }}
            onAutoZoomHouseChange={setAutoZoomHouse}
          />

          <FloatingHud
            mode="plots"
            counts={counts}
            activeFilter={plotFilter}
            onFilterChange={setPlotFilter}
            onResetView={handleResetView}
            lightingMode={lightingMode}
            onToggleLighting={() =>
              setLightingMode((mode) => (mode === 'day' ? 'sunset' : 'day'))
            }
            dataSource={dataSource}
            isSyncing={isSyncing}
            onRefreshSheet={onRefreshSheet}
            hasSelectedItem={Boolean(selectedPlot)}
            isFullscreen={isFullscreen}
            onToggleFullscreen={() => setIsFullscreen((f) => !f)}
            isZoomActive={isZoomActive}
            streetViewActive={streetViewActive}
            onToggleStreetView={handleToggleStreetView}
            activeWaypointLabel={activeWaypoint?.label}
            onWalkCommand={setWalkCommand}
          />

          <PlotDetailDrawer
            mode="plots"
            item={selectedPlot}
            showHouse={showHouseOnSelected}
            onToggleHouse={handleToggleHouse}
            onRequestBrochureDownload={(item, mode) => {
              setIsFullscreen(false);
              onRequestBrochureDownload?.(item, mode);
            }}
            onBookVisit={(item) => {
              setIsFullscreen(false);
              onBookPlot(item, 'plots');
            }}
            onClose={() => {
              setSelectedPlotNo(null);
              setPlotHouseMode('auto');
              setAutoZoomHouse(false);
            }}
          />
        </div>
      </div>
    </section>
  );
}
