import React from 'react';
import {
  RotateCcw,
  Sun,
  Sunset,
  RefreshCw,
  Trees,
  Maximize2,
  Minimize2,
  MousePointerClick,
  Navigation,
  Eye,
  ArrowUp,
  ArrowDown,
  RotateCw,
} from 'lucide-react';

export default function FloatingHud({
  mode = 'plots', // 'plots' | 'flats'
  counts,
  activeFilter,
  onFilterChange,
  onResetView,
  lightingMode,
  onToggleLighting,
  dataSource,
  isSyncing,
  onRefreshSheet,
  hasSelectedItem,
  isFullscreen,
  onToggleFullscreen,
  isZoomActive,
  streetViewActive,
  onToggleStreetView,
  activeWaypointLabel,
  onWalkCommand,
}) {
  const isSunset = lightingMode === 'sunset';
  const primaryStatusLabel = mode === 'plots' ? 'Open Plot' : 'Available';
  const filters = ['All', primaryStatusLabel, 'Reserved', 'Sold Out'];

  return (
    <>
      {/* RESPONSIVE TOP HUD WRAPPER (Non-overlapping across 375px / 768px / 1440px) */}
      <div className="pointer-events-none absolute inset-x-3 top-3 z-20 flex flex-col gap-2 md:inset-x-4 md:top-4">
        <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
          {/* TOP-LEFT BRAND PILL (Frosted Glass) */}
          <div className="glass-light pointer-events-auto flex w-fit max-w-full items-center gap-2.5 rounded-2xl px-3 py-2 md:gap-3 md:px-3.5 md:py-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#090D16] text-[#D4AF37] shadow-sm md:h-10 md:w-10">
              <Trees className="h-4 w-4 md:h-5 md:w-5" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="truncate text-xs font-extrabold tracking-tight text-slate-900 sm:text-sm md:text-base">
                  {mode === 'plots' ? 'Royal Greens Enclave' : 'Royal Heights Towers'}
                </h3>
                {mode === 'plots' && (
                  <button
                    type="button"
                    onClick={onRefreshSheet}
                    title={
                      dataSource === 'live'
                        ? 'Synced with Live Google Sheet — Click to refresh'
                        : 'Offline Demo Fallback — Click to retry Live Sheet'
                    }
                    className={`hidden items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold transition sm:inline-flex ${
                      dataSource === 'live'
                        ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 hover:bg-emerald-100'
                        : 'bg-slate-100 text-slate-600 ring-1 ring-slate-200 hover:bg-slate-200'
                    }`}
                  >
                    <RefreshCw className={`h-2.5 w-2.5 ${isSyncing ? 'animate-spin' : ''}`} />
                    <span>{dataSource === 'live' ? 'Live Sheet' : 'Demo Data'}</span>
                  </button>
                )}
              </div>
              <p className="truncate text-[10px] font-medium text-slate-500 sm:text-[11px] md:text-xs">
                {mode === 'plots'
                  ? 'Interactive 3D Plot Layout'
                  : 'Interactive 3D 2/3 BHK Tower View'}
              </p>
            </div>
          </div>

          {/* TOP-RIGHT CONTROLS */}
          <div className="pointer-events-auto flex flex-wrap items-center justify-start gap-1.5 sm:gap-2 md:justify-end">
            {/* Filter Pills (Frosted Glass) */}
            <div className="glass-light hidden items-center gap-1 rounded-full p-1 xl:flex">
              {filters.map((filter) => {
                const active = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => onFilterChange(filter)}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                      active
                        ? 'bg-[#090D16] text-[#D4AF37] shadow-sm'
                        : 'text-slate-700 hover:bg-white/60 hover:text-[#090D16]'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>

            {/* Reset View Button */}
            <button
              type="button"
              onClick={onResetView}
              className="glass-light flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-semibold text-[#090D16] transition hover:bg-white sm:px-3 sm:py-2 sm:text-xs"
            >
              <RotateCcw className="h-3.5 w-3.5 text-slate-600" />
              <span className="hidden sm:inline">Reset View</span>
            </button>

            {/* Day / Sunset Lighting Toggle */}
            <button
              type="button"
              onClick={onToggleLighting}
              className={`flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition sm:px-3 sm:py-2 sm:text-xs ${
                isSunset
                  ? 'border border-[#D4AF37]/60 bg-[#D4AF37] text-[#090D16] shadow-lg'
                  : 'glass-light text-[#090D16] hover:bg-white'
              }`}
            >
              {isSunset ? (
                <>
                  <Sunset className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Sunset</span>
                </>
              ) : (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-500" />
                  <span className="hidden sm:inline">Day / Sunset</span>
                </>
              )}
            </button>

            {/* Enter 360° Street View / Exit to Aerial View Button */}
            <button
              type="button"
              onClick={onToggleStreetView}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold shadow-lg transition sm:px-3.5 sm:py-2 sm:text-xs ${
                streetViewActive
                  ? 'border border-emerald-400 bg-[#10B981] text-white hover:bg-emerald-600'
                  : 'border border-[#D4AF37]/60 bg-[#D4AF37] text-[#090D16] hover:brightness-110'
              }`}
            >
              {streetViewActive ? (
                <>
                  <Eye className="h-3.5 w-3.5" />
                  <span>Exit Aerial</span>
                </>
              ) : (
                <>
                  <Navigation className="h-3.5 w-3.5" />
                  <span>360° Street View</span>
                </>
              )}
            </button>

            {/* Expand Fullscreen Toggle */}
            <button
              type="button"
              onClick={onToggleFullscreen}
              className="flex items-center gap-1.5 rounded-full bg-[#0B1120]/90 px-2.5 py-1.5 text-[11px] font-semibold text-[#F4D06F] shadow-lg ring-1 ring-white/15 backdrop-blur-md transition hover:bg-[#0B1120] sm:px-3.5 sm:py-2 sm:text-xs"
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Exit Fullscreen</span>
                </>
              ) : (
                <>
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Fullscreen</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* MOBILE / TABLET FILTER BAR */}
        <div className="pointer-events-auto flex w-fit max-w-full flex-wrap items-center gap-1 rounded-full bg-white/95 p-1 shadow-md ring-1 ring-slate-900/10 backdrop-blur-md xl:hidden">
          {filters.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => onFilterChange(filter)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                  active
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      {/* BOTTOM-LEFT INVENTORY STATUS CARD (Frosted Glass) */}
      <div
        className={`glass-light pointer-events-auto absolute bottom-3 left-3 z-20 w-44 rounded-2xl p-3 transition-opacity sm:bottom-4 sm:left-4 sm:w-52 sm:p-3.5 ${
          hasSelectedItem || streetViewActive ? 'hidden md:block' : 'block'
        }`}
      >
        <div className="mb-2.5 flex items-center justify-between">
          <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
            INVENTORY STATUS
          </h4>
          <span className="text-[11px] font-bold text-slate-700">
            {counts.total} {mode === 'plots' ? 'Plots' : 'Flats'}
          </span>
        </div>

        <div className="space-y-2">
          <button
            type="button"
            onClick={() =>
              onFilterChange(
                activeFilter === primaryStatusLabel ? 'All' : primaryStatusLabel
              )
            }
            className="flex w-full items-center justify-between rounded-lg px-1.5 py-1 text-left transition hover:bg-slate-100/80"
          >
            <span className="flex items-center gap-2 text-xs font-semibold text-slate-700">
              <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]" />
              {primaryStatusLabel}
            </span>
            <span className="text-xs font-bold text-slate-900">{counts.open}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              onFilterChange(activeFilter === 'Reserved' ? 'All' : 'Reserved')
            }
            className="flex w-full items-center justify-between rounded-lg px-1.5 py-1 text-left transition hover:bg-slate-100/80"
          >
            <span className="flex items-center gap-2 text-xs font-semibold text-slate-700">
              <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
              Reserved
            </span>
            <span className="text-xs font-bold text-slate-900">{counts.reserved}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              onFilterChange(activeFilter === 'Sold Out' ? 'All' : 'Sold Out')
            }
            className="flex w-full items-center justify-between rounded-lg px-1.5 py-1 text-left transition hover:bg-slate-100/80"
          >
            <span className="flex items-center gap-2 text-xs font-semibold text-slate-700">
              <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]" />
              Sold Out
            </span>
            <span className="text-xs font-bold text-slate-900">{counts.sold}</span>
          </button>
        </div>
      </div>

      {/* BOTTOM-CENTER HELPER, 360° WALKPAD & SCROLL-ZOOM HINT */}
      {!hasSelectedItem && (
        <div className="pointer-events-none absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2">
          {streetViewActive && onWalkCommand && (
            <div className="pointer-events-auto flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#090D16]/90 p-1.5 text-xs font-bold text-white shadow-2xl backdrop-blur-xl">
              <button
                type="button"
                onPointerDown={() => onWalkCommand('left')}
                onPointerUp={() => onWalkCommand(null)}
                onPointerLeave={() => onWalkCommand(null)}
                className="flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 transition hover:bg-[#D4AF37] hover:text-[#090D16]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Turn L</span>
              </button>
              <button
                type="button"
                onPointerDown={() => onWalkCommand('forward')}
                onPointerUp={() => onWalkCommand(null)}
                onPointerLeave={() => onWalkCommand(null)}
                className="flex items-center gap-1 rounded-full bg-[#10B981] px-3.5 py-1.5 text-white transition hover:bg-emerald-600"
              >
                <ArrowUp className="h-3.5 w-3.5" />
                <span>Forward</span>
              </button>
              <button
                type="button"
                onPointerDown={() => onWalkCommand('back')}
                onPointerUp={() => onWalkCommand(null)}
                onPointerLeave={() => onWalkCommand(null)}
                className="flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 transition hover:bg-[#D4AF37] hover:text-[#090D16]"
              >
                <ArrowDown className="h-3.5 w-3.5" />
                <span>Back</span>
              </button>
              <button
                type="button"
                onPointerDown={() => onWalkCommand('right')}
                onPointerUp={() => onWalkCommand(null)}
                onPointerLeave={() => onWalkCommand(null)}
                className="flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 transition hover:bg-[#D4AF37] hover:text-[#090D16]"
              >
                <span>Turn R</span>
                <RotateCw className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {!isFullscreen && !isZoomActive && !streetViewActive && (
            <div className="hidden items-center gap-1.5 rounded-full bg-[#D4AF37] px-3.5 py-1 text-[11px] font-bold text-[#090D16] shadow-md md:inline-flex">
              <MousePointerClick className="h-3 w-3" />
              <span>Click inside 3D view to interact &amp; zoom • Scroll outside to continue</span>
            </div>
          )}
          <div className="hidden whitespace-nowrap rounded-full bg-[#090D16]/85 px-4 py-2 text-xs font-medium text-[#F7F5F0] shadow-xl ring-1 ring-[#D4AF37]/30 backdrop-blur-md md:block">
            {streetViewActive
              ? `360° Walk (${activeWaypointLabel || 'Boulevard'}) • Drag to look 360° • WASD / Arrows or Hold Forward • Click Ground Rings`
              : mode === 'plots'
              ? 'Tap any plot to see its details • drag to rotate • pinch to zoom'
              : 'Tap any apartment unit to inspect floor plan & 3D cutaway • drag to rotate'}
          </div>
        </div>
      )}
    </>
  );
}
