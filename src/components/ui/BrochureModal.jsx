import React from 'react';
import { X, Download, Printer, FileSpreadsheet, ShieldCheck } from 'lucide-react';
import { PROJECT_CONFIG } from '../../config/projectConfig';

export default function BrochureModal({ isOpen, onClose, plots }) {
  if (!isOpen) return null;

  const handleDownloadCsv = () => {
    const headers = [
      'Plot No',
      'Block',
      'Dimensions',
      'Area',
      'Facing',
      'Rate/SqFt',
      'Total Price',
      'Status',
    ];
    const rows = plots.map((p) => [
      p.plot_no,
      p.block,
      p.dimensionsDisplay,
      p.plot_area_sqft,
      p.facing,
      p.rateDisplay,
      p.priceLakhsDisplay,
      p.status,
    ]);
    const csv = [headers, ...rows]
      .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'Royal-Greens-Enclave-Price-List.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Project Brochure and Price List"
    >
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between bg-[#0B1120] px-6 py-4 text-white">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#D4AF37]">
              Official RERA Brochure &amp; Live Price Sheet
            </p>
            <h3 className="font-heading text-lg font-extrabold">
              {PROJECT_CONFIG.projectName} &amp; Royal Heights
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
            aria-label="Close brochure modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="drawer-scroll max-h-[65vh] space-y-4 overflow-y-auto p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-900">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              RERA Reg: {PROJECT_CONFIG.reraNumber} • 100% Freehold Clear Title
            </span>
            <span className="font-bold">Starting ₹ 3,000 / sq ft</span>
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-200">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-[11px] font-bold uppercase text-slate-600">
                <tr>
                  <th className="px-3 py-2.5">Category / Size</th>
                  <th className="px-3 py-2.5">Area</th>
                  <th className="px-3 py-2.5">Rate</th>
                  <th className="px-3 py-2.5">Indicative Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="px-3 py-2.5 font-semibold">25&apos; × 40&apos; Residential Plot</td>
                  <td className="px-3 py-2.5">1,000 sq ft</td>
                  <td className="px-3 py-2.5">₹ 3,000 / sq ft</td>
                  <td className="px-3 py-2.5 font-bold text-emerald-700">₹ 30.00 L</td>
                </tr>
                <tr>
                  <td className="px-3 py-2.5 font-semibold">30&apos; × 40&apos; Residential Plot</td>
                  <td className="px-3 py-2.5">1,200 sq ft</td>
                  <td className="px-3 py-2.5">₹ 3,050 – 3,150</td>
                  <td className="px-3 py-2.5 font-bold text-emerald-700">₹ 36.60 – 37.80 L</td>
                </tr>
                <tr>
                  <td className="px-3 py-2.5 font-semibold">30&apos; × 50&apos; / 35&apos; × 45&apos; Plot</td>
                  <td className="px-3 py-2.5">1,500 – 1,575 sq ft</td>
                  <td className="px-3 py-2.5">₹ 3,200 – 3,250</td>
                  <td className="px-3 py-2.5 font-bold text-emerald-700">₹ 48.00 – 51.19 L</td>
                </tr>
                <tr>
                  <td className="px-3 py-2.5 font-semibold">40&apos; × 50&apos; Corner Plot</td>
                  <td className="px-3 py-2.5">2,000 sq ft</td>
                  <td className="px-3 py-2.5">₹ 3,350 / sq ft</td>
                  <td className="px-3 py-2.5 font-bold text-emerald-700">₹ 67.00 L</td>
                </tr>
                <tr className="bg-amber-50/40">
                  <td className="px-3 py-2.5 font-semibold">Phase 2: 2 BHK Sky Flat</td>
                  <td className="px-3 py-2.5">1,240 sq ft</td>
                  <td className="px-3 py-2.5">₹ 4,460+ / sq ft</td>
                  <td className="px-3 py-2.5 font-bold text-amber-700">₹ 55.30 L+</td>
                </tr>
                <tr className="bg-amber-50/40">
                  <td className="px-3 py-2.5 font-semibold">Phase 2: 3 BHK Corner Flat</td>
                  <td className="px-3 py-2.5">1,680 sq ft</td>
                  <td className="px-3 py-2.5">₹ 4,520+ / sq ft</td>
                  <td className="px-3 py-2.5 font-bold text-amber-700">₹ 75.93 L+</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 bg-slate-50 px-6 py-4">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100"
          >
            <Printer className="h-4 w-4" />
            <span>Print Brochure</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadCsv}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-700"
          >
            <FileSpreadsheet className="h-4 w-4" />
            <Download className="h-3.5 w-3.5" />
            <span>Download Live CSV Price List ({plots.length} Plots)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
