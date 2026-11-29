import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Loader2, CheckCircle2 } from 'lucide-react';
import Navbar from './components/layout/Navbar';
import HeroSection from './components/sections/HeroSection';
import BrandLegacySection from './components/sections/BrandLegacySection';
import LifestyleFilmStripSection from './components/sections/LifestyleFilmStripSection';
import InventoryCardsSection from './components/sections/InventoryCardsSection';
import LifestyleInvestmentSection from './components/sections/LifestyleInvestmentSection';
import BankingMarqueeSection from './components/sections/BankingMarqueeSection';
import LeadershipTeamSection from './components/sections/LeadershipTeamSection';
import StoriesMarqueeSection from './components/sections/StoriesMarqueeSection';
import LocationConnectivitySection from './components/sections/LocationConnectivitySection';
import BookVisitSection from './components/sections/BookVisitSection';
import Footer from './components/layout/Footer';
import { fetchPlotsData, getFallbackPlots } from './utils/sheetLoader';

const Plots3DSection = lazy(() => import('./components/sections/Plots3DSection'));
const Flats3DSection = lazy(() => import('./components/sections/Flats3DSection'));
const BrochureModal = lazy(() => import('./components/ui/BrochureModal'));
const UnitInspectorModal = lazy(() => import('./components/ui/UnitInspectorModal'));
const LeadCaptureModal = lazy(() => import('./components/LeadCaptureModal'));

function CanvasSectionFallback({ id, label }) {
  return (
    <section
      id={id}
      className="flex h-[520px] items-center justify-center bg-[#090D16] text-xs font-semibold tracking-widest text-[#D4AF37] md:h-[680px]"
    >
      <div className="flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 backdrop-blur-md">
        <Loader2 className="h-4 w-4 animate-spin text-[#10B981]" />
        <span>{label}</span>
      </div>
    </section>
  );
}

export default function App() {
  const [plots, setPlots] = useState(() => getFallbackPlots());
  const [dataSource, setDataSource] = useState('fallback');
  const [isSyncing, setIsSyncing] = useState(true);
  const [brochureOpen, setBrochureOpen] = useState(false);
  const [inspectedUnit, setInspectedUnit] = useState(null);
  const [leadBrochureRequest, setLeadBrochureRequest] = useState(null);
  const [bookingPrefill, setBookingPrefill] = useState(null);
  const [pdfToastMessage, setPdfToastMessage] = useState(null);
  const [successToastMessage, setSuccessToastMessage] = useState(null);
  const [streetViewTrigger, setStreetViewTrigger] = useState(0);

  const { scrollYProgress } = useScroll();
  const topProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  // Lightweight spotlight sheen listener
  useEffect(() => {
    const handlePointerMove = (e) => {
      const card = e.target?.closest?.('.spotlight-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  const loadSheet = useCallback(async () => {
    setIsSyncing(true);
    const result = await fetchPlotsData();
    setPlots(result.plots);
    setDataSource(result.source);
    setIsSyncing(false);
  }, []);

  useEffect(() => {
    loadSheet();
  }, [loadSheet]);

  const scrollToSection = useCallback((selector) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleEnterStreetWalk = useCallback(() => {
    scrollToSection('#plots-3d');
    setTimeout(() => {
      setStreetViewTrigger((n) => n + 1);
    }, 350);
  }, [scrollToSection]);

  const handleRequestBrochureDownload = useCallback((item, mode) => {
    const isPlot = mode === 'plots' || item?.kind === 'plot';
    const unitNum = item?.plot_no || item?.unit_no || item?.unitNo || '16';
    const titleLabel = isPlot ? `Plot #${unitNum}` : `Flat #${unitNum}`;
    setLeadBrochureRequest({ item, mode: isPlot ? 'plots' : 'flats', titleLabel });
  }, []);

  const handleShowSuccessToast = useCallback((msg) => {
    setSuccessToastMessage(msg);
    setTimeout(() => setSuccessToastMessage(null), 5500);
  }, []);

  const handleBookFrom3D = useCallback(
    (item, mode) => {
      if (mode === 'plots') {
        setBookingPrefill({
          interestedIn: 'Residential Plot',
          unitLabel: `Plot ${item.plot_no} (${item.block})`,
          timestamp: Date.now(),
        });
      } else {
        setBookingPrefill({
          interestedIn: item.bhk === '3 BHK' ? '3BHK Flat' : '2BHK Flat',
          unitLabel: `Flat ${item.unit_no} (${item.tower})`,
          timestamp: Date.now(),
        });
      }
      setTimeout(() => scrollToSection('#book-visit'), 80);
    },
    [scrollToSection]
  );

  const handleBookFromInspector = useCallback(
    (unit) => {
      if (unit.kind === 'plot') {
        setBookingPrefill({
          interestedIn: 'Residential Plot',
          unitLabel: `Plot ${unit.unitNo} (${unit.subtitle})`,
          timestamp: Date.now(),
        });
      } else {
        setBookingPrefill({
          interestedIn: unit.raw?.bhk === '3 BHK' ? '3BHK Flat' : '2BHK Flat',
          unitLabel: `Flat ${unit.unitNo} (${unit.subtitle})`,
          timestamp: Date.now(),
        });
      }
      setTimeout(() => scrollToSection('#book-visit'), 80);
    },
    [scrollToSection]
  );

  return (
    <div className="relative min-h-screen bg-[#F7F5F0] font-sans text-[#090D16]">
      {/* Razor-Thin 2px Top Champagne-Gold Scroll Progress Line */}
      <motion.div
        style={{ scaleX: topProgress, transformOrigin: '0% 50%' }}
        className="fixed left-0 right-0 top-0 z-50 h-[2px] bg-gradient-to-r from-[#D4AF37] via-[#F4D06F] to-[#10B981]"
      />

      {/* Sleek Frosted-Glass PDF Generation Toast */}
      {pdfToastMessage && (
        <div className="glass-dark-elevated fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2.5 rounded-full px-5 py-3 text-xs font-bold text-[#D4AF37]">
          <Loader2 className="h-4 w-4 animate-spin text-[#10B981]" />
          <span>{pdfToastMessage}</span>
        </div>
      )}

      {/* Brochure Downloaded & Emailed Confirmation Toast */}
      {successToastMessage && (
        <div className="glass-dark-elevated fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-2.5 rounded-2xl px-5 py-3.5 text-xs font-semibold text-white shadow-2xl ring-1 ring-[#10B981]/50">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#10B981]" />
          <span>{successToastMessage}</span>
        </div>
      )}

      {/* High-Contrast Dark Obsidian Frosted-Glass Navbar */}
      <Navbar onScheduleClick={() => scrollToSection('#book-visit')} />

      <main>
        {/* Fast Local Hero Video (/hero-walkthrough.mp4) + EMI Pill */}
        <HeroSection
          onEnterStreetWalk={handleEnterStreetWalk}
          onExplorePlots={() => scrollToSection('#plots-3d')}
          onExploreTowers={() => scrollToSection('#flats-3d')}
        />

        {/* Founder's Vision, Story & Legal Clarity */}
        <BrandLegacySection />

        {/* Mid-Page Sticky Lifestyle Video Showcase */}
        <LifestyleFilmStripSection onEnterStreetWalk={handleEnterStreetWalk} />

        {/* Dedicated 3D Plotted Township (Serial Plots 1-32 + 360° Street View Walk) */}
        <Suspense
          fallback={
            <CanvasSectionFallback
              id="plots-3d"
              label="LOADING 3D TOWNSHIP & STREET WALK..."
            />
          }
        >
          <Plots3DSection
            plots={plots}
            dataSource={dataSource}
            isSyncing={isSyncing}
            onRefreshSheet={loadSheet}
            onBookPlot={handleBookFrom3D}
            onRequestBrochureDownload={handleRequestBrochureDownload}
            streetViewTrigger={streetViewTrigger}
          />
        </Suspense>

        {/* Dedicated 3D Residential Towers (Tower A & Tower B + 360° Walk) */}
        <Suspense
          fallback={
            <CanvasSectionFallback
              id="flats-3d"
              label="LOADING SKYLINE TOWERS 3D..."
            />
          }
        >
          <Flats3DSection
            onBookFlat={handleBookFrom3D}
            onRequestBrochureDownload={handleRequestBrochureDownload}
          />
        </Suspense>

        {/* Inventory Cards + 3-Tab Inspector + Lead-Gated PDF Brochure */}
        <InventoryCardsSection
          plots={plots}
          onInspectUnit={(unit) => setInspectedUnit(unit)}
          onRequestBrochureDownload={handleRequestBrochureDownload}
          onPdfGenerating={setPdfToastMessage}
        />

        {/* Lifestyle vs Investment + 5-Year ROI & EMI Calculator */}
        <LifestyleInvestmentSection
          onBookVisitClick={() => scrollToSection('#book-visit')}
        />

        {/* Continuous Full-Color Approved Banking Partners Marquee */}
        <BankingMarqueeSection />

        {/* Animated 3D Tilt-Hover VIP Leadership & Advisory Cards */}
        <LeadershipTeamSection />

        {/* Verified Homeowner & Investor Stories Infinite Marquee */}
        <StoriesMarqueeSection />

        {/* Interactive Nearby Connectivity & Landmark Map Hub */}
        <LocationConnectivitySection />

        {/* Site Visit Booking connected to CRM Webhook */}
        <BookVisitSection prefillSelection={bookingPrefill} />
      </main>

      {/* Production Signature Footer */}
      <Footer onEnterStreetWalk={handleEnterStreetWalk} />

      <Suspense fallback={null}>
        {/* Master Price Sheet Modal */}
        {brochureOpen && (
          <BrochureModal
            isOpen={brochureOpen}
            onClose={() => setBrochureOpen(false)}
            plots={plots}
          />
        )}

        {/* 3-Tab Architectural, CAD & 5-Year Profit Inspector Modal */}
        {inspectedUnit && (
          <UnitInspectorModal
            unit={inspectedUnit}
            isOpen={Boolean(inspectedUnit)}
            onClose={() => setInspectedUnit(null)}
            onBookUnit={handleBookFromInspector}
            onRequestBrochureDownload={handleRequestBrochureDownload}
            onPdfGenerating={setPdfToastMessage}
          />
        )}

        {/* Lead-Gated PDF Brochure Capture Modal (CRM Webhook + Base64 Email + Instant Download) */}
        {leadBrochureRequest && (
          <LeadCaptureModal
            isOpen={Boolean(leadBrochureRequest)}
            unitRequest={leadBrochureRequest}
            onClose={() => setLeadBrochureRequest(null)}
            onPdfGenerating={setPdfToastMessage}
            onSuccessToast={handleShowSuccessToast}
          />
        )}
      </Suspense>
    </div>
  );
}
