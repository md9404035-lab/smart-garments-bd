import React from 'react';
import { Sample } from '../types/sample';
import { Language } from '../utils/translations';
import { SampleCommentPanel } from './SampleCommentPanel';
import { formatBytes } from '../utils/attachmentHelper';
import {
  X,
  FileText,
  Scissors,
  ShieldAlert,
  Cpu,
  Paperclip,
  Download,
  MessageSquare,
  DraftingCompass,
} from 'lucide-react';

interface TechPackModalProps {
  sample: Sample | null;
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  onToast?: (msg: string) => void;
}

export const TechPackModal: React.FC<TechPackModalProps> = ({
  sample,
  isOpen,
  onClose,
  lang,
  onToast,
}) => {
  if (!isOpen || !sample) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/70 dark:bg-slate-950/60">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-indigo-600 text-white flex items-center justify-center">
              <DraftingCompass className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 leading-tight">
                {lang === 'bn'
                  ? 'CAD, টেকনিক্যাল, টেক প্যাক ও কমেন্ট শিট'
                  : 'CAD, Technical, Tech Pack & Spec Sheet'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {sample.id} · {sample.buyer} · {sample.styleNo}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-white p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1 text-xs">
          {/* Top Style Overview */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 dark:bg-slate-800/70 p-4 rounded-xl border border-slate-200/80 dark:border-slate-800">
            <div>
              <span className="text-[11px] text-slate-400 font-semibold uppercase block">
                Style Name
              </span>
              <span className="font-bold text-slate-900 dark:text-slate-100 text-sm">
                {sample.styleName}
              </span>
            </div>
            <div>
              <span className="text-[11px] text-slate-400 font-semibold uppercase block">
                Garment Type
              </span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {sample.category}
              </span>
            </div>
            <div>
              <span className="text-[11px] text-slate-400 font-semibold uppercase block">
                Sample Stage
              </span>
              <span className="font-bold text-indigo-700 dark:text-indigo-400">
                {sample.type}
              </span>
            </div>
            <div>
              <span className="text-[11px] text-slate-400 font-semibold uppercase block">
                Target Market
              </span>
              <span className="font-bold text-slate-800 dark:text-slate-200">
                {sample.country} ({sample.size})
              </span>
            </div>
          </div>

          {/* Fabric & Colorway */}
          <div className="space-y-2">
            <h4 className="font-bold text-slate-900 dark:text-slate-100 text-xs uppercase tracking-wider flex items-center gap-1.5">
              <Scissors className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              {lang === 'bn' ? 'ফেব্রিক ও উপাদান স্পেসিফিকেশন' : 'Fabric & Material Spec'}
            </h4>
            <div className="bg-white dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 space-y-1.5">
              <div className="flex justify-between gap-2">
                <span className="text-slate-500 dark:text-slate-400 font-medium">
                  Fabric Quality / GSM:
                </span>
                <span className="font-bold text-slate-900 dark:text-slate-100 text-right">
                  {sample.fabricGsm}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500 dark:text-slate-400 font-medium">
                  Colorway / Wash Effect:
                </span>
                <span className="font-bold text-slate-900 dark:text-slate-100 text-right">
                  {sample.colorway}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500 dark:text-slate-400 font-medium">
                  Seam Allowance Standard:
                </span>
                <span className="font-bold text-indigo-700 dark:text-indigo-400 text-right">
                  3/8" (0.95 cm) Overlock / 1/4" Single Needle
                </span>
              </div>
            </div>
          </div>

          {/* Sewing Machine Allocation */}
          <div className="space-y-2">
            <h4 className="font-bold text-slate-900 dark:text-slate-100 text-xs uppercase tracking-wider flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              {lang === 'bn' ? 'অনুমোদিত স্যুইং মেশিন তালিকা' : 'Allocated Sewing Machinery'}
            </h4>
            <div className="flex flex-wrap gap-2">
              {sample.machineReqs.map((m, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-md font-mono text-[11px]"
                >
                  ⚙ {m}
                </span>
              ))}
            </div>
          </div>

          {/* POM Table */}
          <div className="space-y-2">
            <h4 className="font-bold text-slate-900 dark:text-slate-100 text-xs uppercase tracking-wider">
              {lang === 'bn'
                ? 'মেজারমেন্ট স্পেক শিট (POM)'
                : 'Points of Measurement (POM) Table'}
            </h4>
            <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold border-b border-slate-200 dark:border-slate-700">
                  <tr>
                    <th className="p-2.5">Code / POM Description</th>
                    <th className="p-2.5 text-right">Spec Value</th>
                    <th className="p-2.5 text-right">Tolerance</th>
                    <th className="p-2.5 text-right">Unit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {sample.poms.map((pom) => (
                    <tr key={pom.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="p-2.5">
                        <span className="font-semibold text-slate-800 dark:text-slate-100">
                          {pom.name}
                        </span>
                        {pom.bnName && (
                          <span className="text-slate-400 ml-1.5">({pom.bnName})</span>
                        )}
                      </td>
                      <td className="p-2.5 text-right font-mono font-bold text-slate-900 dark:text-slate-100">
                        {pom.specVal}
                      </td>
                      <td className="p-2.5 text-right font-mono text-slate-600 dark:text-slate-300">
                        ±{pom.tolerance}
                      </td>
                      <td className="p-2.5 text-right font-mono text-slate-500 dark:text-slate-400">
                        {pom.unit}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Attached System Files & Camera Photos */}
          {sample.attachments && sample.attachments.length > 0 && (
            <div className="space-y-2">
              <h4 className="font-bold text-slate-900 dark:text-slate-100 text-xs uppercase tracking-wider flex items-center gap-1.5">
                <Paperclip className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                {lang === 'bn'
                  ? `সংযুক্ত সিস্টেম ফাইল ও ফটো (${sample.attachments.length})`
                  : `System Files & Photos (${sample.attachments.length})`}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {sample.attachments.map((att) => (
                  <div
                    key={att.id}
                    className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2.5"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {att.dataUrl && att.mime.startsWith('image/') ? (
                        <img
                          src={att.dataUrl}
                          alt={att.name}
                          className="w-11 h-11 rounded-lg object-cover border border-slate-200 dark:border-slate-600 shrink-0"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 flex items-center justify-center shrink-0">
                          <FileText className="w-4 h-4" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="font-bold text-slate-900 dark:text-slate-100 truncate">
                          {att.name}
                        </div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400">
                          {formatBytes(att.size)}
                        </div>
                      </div>
                    </div>
                    {att.dataUrl && (
                      <a
                        href={att.dataUrl}
                        download={att.name}
                        className="px-2.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-[10px] font-bold flex items-center gap-1 shrink-0 transition"
                      >
                        <Download className="w-3 h-3" />
                        <span>{lang === 'bn' ? 'ডাউনলোড' : 'Save'}</span>
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Special Instructions & Buyer Critical Comments */}
          {sample.notes && (
            <div className="p-3.5 bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-900 rounded-xl text-amber-900 dark:text-amber-200">
              <strong className="text-xs font-bold mb-1 flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                {lang === 'bn'
                  ? 'বায়ার ও মার্চেন্ডাইজারের বিশেষ নির্দেশিকা:'
                  : 'Critical Merchandiser Remarks:'}
              </strong>
              <p className="text-xs leading-relaxed">{sample.notes}</p>
            </div>
          )}

          {/* Integrated Merchandiser & Team Comment + Camera + File Panel */}
          <div className="space-y-2">
            <h4 className="font-bold text-slate-900 dark:text-slate-100 text-xs uppercase tracking-wider flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              {lang === 'bn'
                ? 'মার্চেন্ডাইজার কমেন্ট, ক্যামেরা ছবি ও ফাইল সিস্টেম'
                : 'Merchandiser Comments, Camera Photos & System Files'}
            </h4>
            <SampleCommentPanel
              sampleId={sample.id}
              sampleLabel={`${sample.id} (${sample.styleNo})`}
              lang={lang}
              onToast={onToast}
              compact
            />
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white rounded-lg transition"
          >
            {lang === 'bn' ? 'বন্ধ করুন' : 'Done'}
          </button>
        </div>
      </div>
    </div>
  );
};
