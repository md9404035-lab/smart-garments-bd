import React from 'react';
import { Sample } from '../types/sample';
import { Language } from '../utils/translations';
import { X, Printer, Scissors, QrCode } from 'lucide-react';

interface SampleTagPrintModalProps {
  sample: Sample | null;
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export const SampleTagPrintModal: React.FC<SampleTagPrintModalProps> = ({
  sample,
  isOpen,
  onClose,
  lang
}) => {
  if (!isOpen || !sample) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-lg w-full flex flex-col overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header (Hidden on Print) */}
        <div className="px-5 py-3 border-b border-slate-100 flex items-center justify-between bg-slate-50 no-print">
          <div className="flex items-center gap-2">
            <Printer className="w-4 h-4 text-indigo-600" />
            <span className="text-xs font-bold text-slate-800">
              {lang === 'bn' ? 'গার্মেন্টস স্যাম্পল হ্যাং ট্যাগ প্রিভিউ' : 'Garment Sample Hang Tag Preview'}
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1 rounded-md"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Printable Hang Tag Card */}
        <div className="p-6">
          <div className="border-2 border-dashed border-slate-800 rounded-xl p-5 bg-white relative max-w-sm mx-auto shadow-sm">
            {/* Tag Hole punch indicator */}
            <div className="w-4 h-4 rounded-full border-2 border-slate-800 mx-auto mb-3 bg-slate-100" />

            {/* Header */}
            <div className="text-center pb-3 border-b border-slate-300 mb-3">
              <span className="text-[10px] font-bold tracking-widest uppercase text-slate-500 block">
                APPAREL SAMPLE SECTION
              </span>
              <h2 className="text-lg font-black text-slate-900 tracking-tight leading-none mt-0.5">
                SMART GARMENTS LTD.
              </h2>
              <span className="text-[11px] font-mono text-indigo-700 font-bold block mt-1">
                SAMPLE REQUISITION TAG #{sample.id}
              </span>
            </div>

            {/* Specs Grid */}
            <div className="space-y-1.5 text-xs text-slate-800 mb-4 font-mono">
              <div className="flex justify-between border-b border-slate-100 pb-1">
                <span className="text-slate-500">BUYER:</span>
                <span className="font-bold text-slate-900">{sample.buyer}</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-1">
                <span className="text-slate-500">STYLE NO:</span>
                <span className="font-bold text-slate-900">{sample.styleNo}</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-1">
                <span className="text-slate-500">STYLE NAME:</span>
                <span className="font-semibold truncate max-w-[170px] text-slate-800">{sample.styleName}</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-1">
                <span className="text-slate-500">SAMPLE TYPE:</span>
                <span className="font-bold text-indigo-700">{sample.type}</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-1">
                <span className="text-slate-500">SIZE / MARKET:</span>
                <span className="font-bold text-slate-900">{sample.size} / {sample.country}</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-1">
                <span className="text-slate-500">SAMPLE MASTER:</span>
                <span className="font-medium text-slate-800 truncate max-w-[170px]">{sample.sampleman}</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-1">
                <span className="text-slate-500">DATE CREATED:</span>
                <span className="font-medium text-slate-700">{sample.createdAt.replace('T', ' ')}</span>
              </div>
            </div>

            {/* Simulated Barcode */}
            <div className="bg-slate-50 border border-slate-200 p-2 rounded text-center mb-4">
              <div className="h-9 flex items-center justify-center gap-1 overflow-hidden">
                {/* Visual barcode stripes */}
                {[2, 1, 3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 1, 3, 1, 2, 3, 1, 2, 4, 1, 3].map((w, i) => (
                  <div key={i} className="h-full bg-slate-900" style={{ width: `${w * 2}px` }} />
                ))}
              </div>
              <span className="text-[10px] font-mono tracking-widest text-slate-600 block mt-1">
                *{sample.id}-{sample.styleNo}*
              </span>
            </div>

            {/* Signature Block */}
            <div className="grid grid-cols-2 gap-3 text-[10px] text-slate-500 pt-2 border-t border-slate-300">
              <div className="text-center">
                <div className="h-7 border-b border-slate-300 mb-1" />
                <span>SAMPLEMAN SIGN</span>
              </div>
              <div className="text-center">
                <div className="h-7 border-b border-slate-300 mb-1" />
                <span>MERCHANDISER / QC</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer (Hidden on print) */}
        <div className="px-5 py-3 border-t border-slate-100 bg-slate-50 flex items-center justify-between no-print">
          <span className="text-xs text-slate-500">
            {lang === 'bn' ? 'প্রিন্ট করে কাপড়ের সাথে পিন করুন' : 'Print & attach to garment'}
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-800"
            >
              {lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
            </button>
            <button
              onClick={handlePrint}
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-1.5 px-4 rounded-lg shadow-sm transition flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'ট্যাগ প্রিন্ট করুন' : 'Print Hang Tag'}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
