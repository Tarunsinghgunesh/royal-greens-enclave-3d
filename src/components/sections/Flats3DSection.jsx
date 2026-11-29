import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, Car, Waves, Camera } from 'lucide-react';
import FlatsTowerScene, { TOWER_STREET_WAYPOINTS } from '../scene/FlatsTowerScene';
import FloatingHud from '../ui/FloatingHud';
import PlotDetailDrawer from '../ui/PlotDetailDrawer';
import { FLATS_INVENTORY } from '../../data/flatsData';

export default function Flats3DSection({ onBookFlat, onRequestBrochureDownload }) {
  const [flatFilter, setFlatFilter] = useState('All');
  const [selectedUnitNo, setSelectedUnitNo] = useState(null);
  const [showCutawayFlat, setShowCutawayFlat] = useState(false);
  const [lightingMode, setLightingMode] = useState('day');
  const [resetSignal, setResetSignal] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isZoomActive, setIsZoomActive] = useState(false);
  const [streetViewActive, setStreetViewActive] = useState(false);
  const [activeWaypoint, setActiveWaypoint] = useState(TOWER_STREET_WAYPOINTS[0]);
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

  const selectedUnit = useMemo(
    () => FLATS_INVENTORY.find((u) => u.unit_no === selectedUnitNo) || null,
    [selectedUnitNo]
  );

  const counts = useMemo(() => {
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

  const handleSelectFlat = useCallback((unit) => {
    setSelectedUnitNo(unit.unit_no);
    setShowCutawayFlat(false);
    setIsZoomActive(true);
  }, []);

  const handleResetView = useCallback(() => {
    setSelectedUnitNo(null);
    setShowCutawayFlat(false);
    setStreetViewActive(false);
    setResetSignal((n) => n + 1);
  }, []);

  const handleToggleStreetView = useCallback(() => {
    setStreetViewActive((prev) => {
      const next = !prev;
      if (next) {
        setSelectedUnitNo(null);
        setActiveWaypoint(TOWER_STREET_WAYPOINTS[0]);
        setIsZoomActive(true);
      } else {
        setResetSignal((n) => n + 1);
      }
      return next;
    });
  }, []);

  return (
    <section
      id="flats-3d"
      className="border-t border-slate-200/80 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C59B27]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#926f13] ring-1 ring-[#C59B27]/30">
              <Building2 className="h-3.5 w-3.5" />
              Phase 2 • Tower A &amp; Tower B (2 &amp; 3 BHK Residences)
            </span>
            <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-5xl">
              Royal Heights 3D Residential Towers
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              Inspect apartments A-101 through B-602 with recessed glass balconies,
              wooden louver facades, covered car parking bays, clubhouse, and podium
              swimming pool.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 text-xs font-semibold text-slate-700">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-[#FAF8F5] px-3 py-1.5 shadow-sm">
              <Car className="h-3.5 w-3.5 text-[#15803D]" />
              Covered Car Parking
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-[#FAF8F5] px-3 py-1.5 shadow-sm">
              <Waves className="h-3.5 w-3.5 text-sky-600" />
              Clubhouse &amp; Pool
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-[#FAF8F5] px-3 py-1.5 shadow-sm">
              <Camera className="h-3.5 w-3.5 text-[#C59B27]" />
              CCTV Podium Security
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
          <FlatsTowerScene
            units={FLATS_INVENTORY}
            activeFilter={flatFilter}
            selectedUnit={selectedUnit}
            showCutawayFlat={showCutawayFlat}
            lightingMode={lightingMode}
            resetSignal={resetSignal}
            enableZoom={isFullscreen || isZoomActive}
            isVisible={isFullscreen || isInView}
            streetViewActive={streetViewActive}
            activeWaypoint={activeWaypoint}
            walkCommand={walkCommand}
            onSelectWaypoint={(wp) => setActiveWaypoint(wp)}
            onSelectUnit={(u) => {
              setStreetViewActive(false);
              handleSelectFlat(u);
            }}
          />

          <FloatingHud
            mode="flats"
            counts={counts}
            activeFilter={flatFilter}
            onFilterChange={setFlatFilter}
            onResetView={handleResetView}
            lightingMode={lightingMode}
            onToggleLighting={() =>
              setLightingMode((mode) => (mode === 'day' ? 'sunset' : 'day'))
            }
            hasSelectedItem={Boolean(selectedUnit)}
            isFullscreen={isFullscreen}
            onToggleFullscreen={() => setIsFullscreen((f) => !f)}
            isZoomActive={isZoomActive}
            streetViewActive={streetViewActive}
            onToggleStreetView={handleToggleStreetView}
            activeWaypointLabel={activeWaypoint?.label}
            onWalkCommand={setWalkCommand}
          />

          <PlotDetailDrawer
            mode="flats"
            item={selectedUnit}
            showHouse={showCutawayFlat}
            onToggleHouse={() => setShowCutawayFlat((prev) => !prev)}
            onRequestBrochureDownload={(item, mode) => {
              setIsFullscreen(false);
              onRequestBrochureDownload?.(item, mode);
            }}
            onBookVisit={(item) => {
              setIsFullscreen(false);
              onBookFlat(item, 'flats');
            }}
            onClose={() => {
              setSelectedUnitNo(null);
              setShowCutawayFlat(false);
            }}
          />
        </div>
      </div>
    </section>
  );
}
