import React from 'react';
import { X, MessageSquare, Paperclip, FileText, Download } from 'lucide-react';
import { Sample } from '../types/sample';
import { Language } from '../utils/translations';
import { SampleCommentPanel } from './SampleCommentPanel';
import { formatBytes } from '../utils/attachmentHelper';

interface SampleCommentsModalProps {
  sample: Sample | null;
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  onToast?: (msg: string) => void;
}

export const SampleCommentsModal: React.FC<SampleCommentsModalProps> = ({
  sample,
  isOpen,
  onClose,
  lang,
  onToast,
}) => {
  if (!isOpen || !sample) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-2xl w-full flex flex-col overflow-hidden max-h-[92vh] my-auto animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-5 py-4 bg-slate-900 text-white flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center shrink-0">
              <MessageSquare className="w-4 h-4 text-white" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-bold leading-tight truncate">
                {sample.styleNo} — {lang === 'bn' ? 'মার্চেন্ডাইজার কমেন্ট ও সিস্টেম ফাইল' : 'Merchandiser Comments & System Files'}
              </h3>
              <p className="text-[11px] text-slate-300 truncate">
                {sample.id} · {sample.buyer} · {sample.sampleman}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-4 flex-1">
          {/* Attached Spec / Camera Files on this Sample */}
          {sample.attachments && sample.attachments.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
                <Paperclip className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                <span>
                  {lang === 'bn'
                    ? `স্যাম্পলের সাথে সংযুক্ত সিস্টেম ফাইল ও ছবি (${sample.attachments.length})`
                    : `Attached Sample Files & Photos (${sample.attachments.length})`}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {sample.attachments.map((att) => (
                  <div
                    key={att.id}
                    className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2.5 text-xs"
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
                        <span>{lang === 'bn' ? 'সেভ' : 'Save'}</span>
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Full Comment, Camera & System File Panel */}
          <SampleCommentPanel
            sampleId={sample.id}
            sampleLabel={`${sample.id} (${sample.styleNo})`}
            lang={lang}
            onToast={onToast}
          />
        </div>
      </div>
    </div>
  );
};
