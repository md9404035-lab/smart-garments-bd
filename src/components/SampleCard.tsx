import React, { useState } from 'react';
import { Sample, SampleStatus } from '../types/sample';
import { Language } from '../utils/translations';
import { STAGE_REJECT_PRESETS, STAGE_REJECT_TITLE } from '../data/stageRejectReasons';
import {
  Clock,
  User,
  ArrowRight,
  ShieldCheck,
  Printer,
  FileText,
  AlertCircle,
  CheckCircle2,
  Trash2,
  Edit3,
  XCircle,
  RotateCcw,
  Scissors,
  Activity,
  Shirt,
  PackageCheck,
  Truck,
  MessageSquare,
  Paperclip,
  Palette,
  Sparkles,
  Droplets,
  DraftingCompass,
} from 'lucide-react';

interface SampleCardProps {
  sample: Sample;
  lang: Language;
  onAdvanceStatus: (id: string) => void;
  onOpenQC: (sample: Sample) => void;
  onOpenTag: (sample: Sample) => void;
  onOpenTechPack: (sample: Sample) => void;
  onOpenComments?: (sample: Sample) => void;
  onEditSample?: (sample: Sample) => void;
  onDeleteSample?: (id: string) => void;
  onRejectSample?: (
    id: string,
    reason?: string,
    category?: string,
    rejectedBy?: string
  ) => void;
  onRestoreSample?: (id: string) => void;
}

const NEXT_STATUS: Record<SampleStatus, SampleStatus | null> = {
  Cutting: 'Printing',
  Printing: 'Embroidery',
  Embroidery: 'Sewing',
  Sewing: 'Wash',
  Wash: 'Finishing',
  Finishing: 'QC',
  QC: 'Ready',
  Ready: 'Delivered',
  Delivered: null,
  Rejected: null,
};

export const SampleCard: React.FC<SampleCardProps> = ({
  sample,
  lang,
  onAdvanceStatus,
  onOpenQC,
  onOpenTag,
  onOpenTechPack,
  onOpenComments,
  onEditSample,
  onDeleteSample,
  onRejectSample,
  onRestoreSample,
}) => {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [confirmReject, setConfirmReject] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState('');
  const [rejectReasonInput, setRejectReasonInput] = useState('');
  const nextStage = NEXT_STATUS[sample.status];

  const getStatusText = (status: SampleStatus) => {
    if (lang === 'bn') {
      switch (status) {
        case 'Cutting':
          return 'কাটিং';
        case 'Printing':
          return 'প্রিন্টিং';
        case 'Embroidery':
          return 'এমব্রয়ডারি';
        case 'Sewing':
          return 'স্যুইং';
        case 'Wash':
          return 'ওয়াশ';
        case 'Finishing':
          return 'ফিনিশিং';
        case 'QC':
          return 'QC';
        case 'Ready':
          return 'রেডি';
        case 'Delivered':
          return 'ডেলিভার্ড';
        case 'Rejected':
          return 'রিজেক্ট / বাতিল';
      }
    }
    return status;
  };

  const getStageVisuals = (status: SampleStatus) => {
    switch (status) {
      case 'Cutting':
        return {
          topBar: 'bg-gradient-to-r from-blue-500 to-cyan-500',
          iconBg: 'bg-blue-600 text-white',
          text: 'text-blue-700 dark:text-blue-300',
          icon: <Scissors className="w-3 h-3" />,
        };
      case 'Printing':
        return {
          topBar: 'bg-gradient-to-r from-violet-500 to-purple-600',
          iconBg: 'bg-violet-600 text-white',
          text: 'text-violet-700 dark:text-violet-300',
          icon: <Palette className="w-3 h-3" />,
        };
      case 'Embroidery':
        return {
          topBar: 'bg-gradient-to-r from-pink-500 to-rose-500',
          iconBg: 'bg-pink-600 text-white',
          text: 'text-pink-700 dark:text-pink-300',
          icon: <Sparkles className="w-3 h-3" />,
        };
      case 'Sewing':
        return {
          topBar: 'bg-gradient-to-r from-amber-500 to-orange-500',
          iconBg: 'bg-amber-500 text-white',
          text: 'text-amber-700 dark:text-amber-300',
          icon: <Activity className="w-3 h-3" />,
        };
      case 'Wash':
        return {
          topBar: 'bg-gradient-to-r from-cyan-500 to-sky-600',
          iconBg: 'bg-cyan-600 text-white',
          text: 'text-cyan-700 dark:text-cyan-300',
          icon: <Droplets className="w-3 h-3" />,
        };
      case 'Finishing':
        return {
          topBar: 'bg-gradient-to-r from-sky-500 to-blue-500',
          iconBg: 'bg-sky-600 text-white',
          text: 'text-sky-700 dark:text-sky-300',
          icon: <Shirt className="w-3 h-3" />,
        };
      case 'QC':
        return {
          topBar: 'bg-gradient-to-r from-purple-500 to-fuchsia-600',
          iconBg: 'bg-purple-600 text-white',
          text: 'text-purple-700 dark:text-purple-300',
          icon: <CheckCircle2 className="w-3 h-3" />,
        };
      case 'Ready':
        return {
          topBar: 'bg-gradient-to-r from-teal-500 to-emerald-500',
          iconBg: 'bg-teal-600 text-white',
          text: 'text-teal-700 dark:text-teal-300',
          icon: <PackageCheck className="w-3 h-3" />,
        };
      case 'Delivered':
        return {
          topBar: 'bg-gradient-to-r from-emerald-500 to-green-600',
          iconBg: 'bg-emerald-600 text-white',
          text: 'text-emerald-700 dark:text-emerald-300',
          icon: <Truck className="w-3 h-3" />,
        };
      case 'Rejected':
        return {
          topBar: 'bg-gradient-to-r from-rose-500 to-red-600',
          iconBg: 'bg-rose-600 text-white',
          text: 'text-rose-700 dark:text-rose-300',
          icon: <XCircle className="w-3 h-3" />,
        };
    }
  };

  const isRejected = sample.status === 'Rejected';
  const stageVisuals = getStageVisuals(sample.status);
  const stagePresets = STAGE_REJECT_PRESETS[sample.status] || STAGE_REJECT_PRESETS.Rejected;
  const stageRejectHeading = STAGE_REJECT_TITLE[sample.status];
  const restoreTargetStage =
    sample.rejectedStage && sample.rejectedStage !== 'Rejected'
      ? sample.rejectedStage
      : 'Cutting';

  const handleConfirmReject = () => {
    if (!onRejectSample) return;
    const finalCategory = selectedPreset || stagePresets[0]?.[lang === 'bn' ? 'bn' : 'en'];
    const finalReason =
      rejectReasonInput.trim() || selectedPreset || finalCategory;
    onRejectSample(sample.id, finalReason, finalCategory);
    setConfirmReject(false);
    setSelectedPreset('');
    setRejectReasonInput('');
  };

  return (
    <div
      className={`bg-white dark:bg-slate-900 rounded-2xl border overflow-hidden transition flex flex-col justify-between shadow-xs hover:shadow-md ${
        isRejected
          ? 'border-rose-200 dark:border-rose-900/70 hover:border-rose-300 dark:hover:border-rose-800'
          : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
      }`}
    >
      {/* Matching Stage Color Roof Bar */}
      <div className={`h-1 w-full ${stageVisuals.topBar}`} />

      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Card Header Metadata */}
          <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-1.5 text-xs min-w-0">
              <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400 tabular-nums shrink-0">
                {sample.id}
              </span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                ·
              </span>
              <span className="font-semibold text-slate-700 dark:text-slate-200 truncate">
                {sample.buyer}
              </span>
            </div>

            <div className="flex items-center gap-1 text-xs shrink-0">
              <span
                className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 ${stageVisuals.iconBg}`}
              >
                {stageVisuals.icon}
              </span>
              <span className={`font-semibold ${stageVisuals.text}`}>
                {getStatusText(sample.status)}
              </span>
              {onRejectSample && !isRejected && (
                <button
                  type="button"
                  onClick={() => {
                    setConfirmReject(!confirmReject);
                    setConfirmDelete(false);
                  }}
                  className="ml-1 px-1.5 py-0.5 rounded-md bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800/80 hover:bg-rose-100 dark:hover:bg-rose-900/60 text-[11px] font-bold flex items-center gap-1 transition cursor-pointer"
                  title={lang === 'bn' ? 'এই স্টেজ থেকে রিজেক্ট করুন' : 'Reject sample at this stage'}
                >
                  <XCircle className="w-3 h-3" />
                  <span>{lang === 'bn' ? 'রিজেক্ট' : 'Reject'}</span>
                </button>
              )}
              {onEditSample && (
                <button
                  type="button"
                  onClick={() => onEditSample(sample)}
                  className="p-1 rounded text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 transition"
                  title={lang === 'bn' ? 'স্যাম্পল এডিট করুন' : 'Edit sample'}
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
              )}
              {onDeleteSample && (
                <button
                  type="button"
                  onClick={() => {
                    setConfirmDelete(!confirmDelete);
                    setConfirmReject(false);
                  }}
                  className="p-1 rounded text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/60 transition"
                  title={lang === 'bn' ? 'স্যাম্পল ডিলিট করুন' : 'Delete sample'}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Stage-Aware Defect Reject Drawer */}
          {confirmReject && onRejectSample && (
            <div className="mb-3 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 space-y-2.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-rose-900 dark:text-rose-200 font-bold leading-snug">
                  {lang === 'bn' ? stageRejectHeading.bn : stageRejectHeading.en}
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-[11px] font-semibold text-rose-800 dark:text-rose-300 block">
                  {lang === 'bn' ? 'ত্রুটির ধরন বাছাই করুন:' : 'Select defect reason:'}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {stagePresets.map((preset) => {
                    const label = lang === 'bn' ? preset.bn : preset.en;
                    const isPicked = selectedPreset === label;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          setSelectedPreset(label);
                          if (!rejectReasonInput.trim()) {
                            setRejectReasonInput(label);
                          }
                        }}
                        className={`px-2 py-1 rounded-md border text-[11px] font-medium text-left transition cursor-pointer ${
                          isPicked
                            ? 'bg-rose-600 text-white border-rose-600'
                            : 'bg-white dark:bg-slate-900 text-rose-900 dark:text-rose-200 border-rose-200 dark:border-rose-800 hover:border-rose-400'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <input
                type="text"
                value={rejectReasonInput}
                onChange={(e) => setRejectReasonInput(e.target.value)}
                placeholder={
                  lang === 'bn'
                    ? 'বিস্তারিত কারণ লিখুন (কাপড়/সিম কেস/প্রিন্ট/মেজারমেন্ট ত্রুটি)...'
                    : 'Enter detailed reject note...'
                }
                className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-800 rounded text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-rose-500/30"
              />

              <div className="flex items-center justify-end gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setConfirmReject(false);
                    setSelectedPreset('');
                    setRejectReasonInput('');
                  }}
                  className="px-2.5 py-1 rounded bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-medium hover:bg-slate-50 dark:hover:bg-slate-700"
                >
                  {lang === 'bn' ? 'না' : 'Cancel'}
                </button>
                <button
                  type="button"
                  onClick={handleConfirmReject}
                  className="px-3 py-1 rounded bg-rose-600 hover:bg-rose-700 text-white font-bold cursor-pointer"
                >
                  {lang === 'bn' ? 'হ্যাঁ, রিজেক্ট করুন' : 'Confirm Reject'}
                </button>
              </div>
            </div>
          )}

          {confirmDelete && onDeleteSample && (
            <div className="mb-3 p-2.5 rounded-lg bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 flex items-center justify-between gap-2 text-xs">
              <span className="text-rose-800 dark:text-rose-200 font-semibold">
                {lang === 'bn' ? 'স্যাম্পলটি মুছবেন?' : 'Delete sample?'}
              </span>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="px-2.5 py-1 rounded bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-medium hover:bg-slate-50 dark:hover:bg-slate-700"
                >
                  {lang === 'bn' ? 'না' : 'No'}
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteSample(sample.id)}
                  className="px-2.5 py-1 rounded bg-rose-600 hover:bg-rose-700 text-white font-bold"
                >
                  {lang === 'bn' ? 'হ্যাঁ, মুছুন' : 'Delete'}
                </button>
              </div>
            </div>
          )}

          {/* Style Title & Sub-metadata */}
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-snug mb-1 line-clamp-1">
            {sample.styleName}
          </h3>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-3 flex-wrap">
            <span className="font-mono">{sample.styleNo}</span>
            <span aria-hidden="true">·</span>
            <span>{sample.category}</span>
            <span aria-hidden="true">·</span>
            <span className="text-indigo-600 dark:text-indigo-400 font-medium">
              {sample.country} ({sample.size})
            </span>
          </div>

          {/* Rejection Notice Banner if Rejected */}
          {isRejected && (
            <div className="mb-3 p-2.5 rounded-lg bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 text-xs text-rose-900 dark:text-rose-200 space-y-1">
              <div className="font-bold flex items-center justify-between gap-1.5 text-rose-800 dark:text-rose-300">
                <span className="flex items-center gap-1.5">
                  <XCircle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400 shrink-0" />
                  <span>
                    {lang === 'bn'
                      ? 'স্যাম্পলটি রিজেক্ট / বাতিল হয়েছে'
                      : 'Sample Rejected / Cancelled'}
                  </span>
                </span>
                {sample.rejectedStage && sample.rejectedStage !== 'Rejected' && (
                  <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-rose-200/70 dark:bg-rose-900/70 text-rose-900 dark:text-rose-100 shrink-0">
                    {getStatusText(sample.rejectedStage)}
                  </span>
                )}
              </div>
              {sample.rejectCategory && (
                <p className="text-[11px] font-semibold text-rose-900 dark:text-rose-200 pl-5">
                  {lang === 'bn' ? 'সমস্যা:' : 'Defect:'} {sample.rejectCategory}
                </p>
              )}
              {sample.rejectReason && (
                <p className="text-[11px] text-rose-800 dark:text-rose-200/90 pl-5">
                  {lang === 'bn' ? 'কারণ:' : 'Reason:'} {sample.rejectReason}
                </p>
              )}
              {(sample.rejectedBy || sample.rejectedAt) && (
                <p className="text-[10px] text-rose-700 dark:text-rose-300/80 pl-5">
                  {sample.rejectedBy ? `${sample.rejectedBy}` : ''}
                  {sample.rejectedBy && sample.rejectedAt ? ' · ' : ''}
                  {sample.rejectedAt ? sample.rejectedAt : ''}
                </p>
              )}
            </div>
          )}

          {/* Clean Specification List */}
          <div className="border-t border-slate-100 dark:border-slate-800 pt-2.5 space-y-1.5 text-xs mb-3 text-slate-600 dark:text-slate-300">
            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-400 dark:text-slate-500">
                {lang === 'bn' ? 'স্যাম্পল টাইপ' : 'Sample Type'}
              </span>
              <span className="font-semibold text-slate-800 dark:text-slate-100">
                {sample.type}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-400 dark:text-slate-500 flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-slate-400" />
                {lang === 'bn' ? 'স্যাম্পলম্যান' : 'Sample Master'}
              </span>
              <span className="font-medium text-slate-800 dark:text-slate-100 truncate max-w-[165px]">
                {sample.sampleman}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-400 dark:text-slate-500 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                {lang === 'bn' ? 'ডেডলাইন' : 'Deadline'}
              </span>
              <span className="font-mono tabular-nums text-rose-600 dark:text-rose-400 font-medium">
                {sample.deadline.replace('T', ' ')}
              </span>
            </div>

            {sample.fabricGsm && (
              <div className="text-[11px] text-slate-500 dark:text-slate-400 pt-1 truncate">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  {lang === 'bn' ? 'ফেব্রিক:' : 'Fabric:'}
                </span>{' '}
                {sample.fabricGsm}
              </div>
            )}

            {sample.notes && (
              <p className="text-[11px] text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/80 px-2.5 py-1.5 rounded-lg line-clamp-2">
                {sample.notes}
              </p>
            )}

            {sample.attachments && sample.attachments.length > 0 && (
              <button
                type="button"
                onClick={() => (onOpenComments ? onOpenComments(sample) : onOpenTechPack(sample))}
                className="w-full px-2.5 py-1.5 rounded-lg bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200/70 dark:border-indigo-900 text-indigo-700 dark:text-indigo-300 text-[11px] font-semibold flex items-center justify-between gap-2 hover:bg-indigo-100/70 dark:hover:bg-indigo-900/50 transition"
              >
                <span className="flex items-center gap-1.5 truncate">
                  <Paperclip className="w-3 h-3 shrink-0" />
                  <span className="truncate">
                    {lang === 'bn'
                      ? `${sample.attachments.length}টি ফাইল/ছবি সংযুক্ত`
                      : `${sample.attachments.length} file(s) attached`}
                  </span>
                </span>
                <span className="text-[10px] underline shrink-0">
                  {lang === 'bn' ? 'দেখুন' : 'View'}
                </span>
              </button>
            )}
          </div>

          {/* QC Status Indicator */}
          {sample.qcScore !== undefined && (
            <div
              className={`px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between mb-3 border ${
                sample.qcPassed
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-300'
                  : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900 text-rose-800 dark:text-rose-300'
              }`}
            >
              <div className="flex items-center gap-1.5 font-medium">
                {sample.qcPassed ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <AlertCircle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                )}
                <span>
                  {sample.qcPassed
                    ? lang === 'bn'
                      ? 'মেজারমেন্ট পাশ'
                      : 'QC Passed'
                    : lang === 'bn'
                    ? 'টলারেন্স বিচ্যুতি'
                    : 'QC Alert'}
                </span>
              </div>
              <span className="font-mono tabular-nums font-bold">
                {sample.qcScore}%
              </span>
            </div>
          )}
        </div>

        {/* Action Footer */}
        <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800 space-y-2">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            <button
              type="button"
              onClick={() => onOpenTechPack(sample)}
              title={lang === 'bn' ? 'CAD, টেকনিক্যাল ও টেক প্যাক' : 'CAD, Technical & Tech Pack'}
              className="flex items-center justify-center gap-1 py-1.5 px-2 bg-cyan-50/70 dark:bg-cyan-950/40 hover:bg-cyan-100/80 dark:hover:bg-cyan-900/50 border border-cyan-200/80 dark:border-cyan-800 text-cyan-900 dark:text-cyan-200 text-xs font-medium rounded-lg transition cursor-pointer"
            >
              <DraftingCompass className="w-3 h-3 text-cyan-600 dark:text-cyan-400 shrink-0" />
              <span>{lang === 'bn' ? 'টেক প্যাক' : 'Specs'}</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenQC(sample)}
              className="flex items-center justify-center gap-1 py-1.5 px-2 bg-purple-50 dark:bg-purple-950/50 hover:bg-purple-100 dark:hover:bg-purple-900/60 text-purple-700 dark:text-purple-300 text-xs font-medium rounded-lg transition border border-purple-200/70 dark:border-purple-800"
            >
              <ShieldCheck className="w-3 h-3 text-purple-600 dark:text-purple-400" />
              <span>{lang === 'bn' ? 'অডিট' : 'Audit'}</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenTag(sample)}
              className="flex items-center justify-center gap-1 py-1.5 px-2 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-medium rounded-lg transition"
            >
              <Printer className="w-3 h-3 text-slate-500 dark:text-slate-400" />
              <span>{lang === 'bn' ? 'ট্যাগ' : 'Tag'}</span>
            </button>

            {onOpenComments && (
              <button
                type="button"
                onClick={() => onOpenComments(sample)}
                className="flex items-center justify-center gap-1 py-1.5 px-2 bg-blue-50 dark:bg-blue-950/50 hover:bg-blue-100 dark:hover:bg-blue-900/60 text-blue-700 dark:text-blue-300 text-xs font-medium rounded-lg transition border border-blue-200/70 dark:border-blue-800"
                title={
                  lang === 'bn'
                    ? 'মার্চেন্ডাইজার কমেন্ট, ছবি ও সিস্টেম ফাইল'
                    : 'Comments, Camera & Files'
                }
              >
                <MessageSquare className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                <span>{lang === 'bn' ? 'কমেন্ট' : 'Files'}</span>
              </button>
            )}
          </div>

          {isRejected ? (
            onRestoreSample ? (
              <button
                type="button"
                onClick={() => onRestoreSample(sample.id)}
                className="w-full bg-rose-50 dark:bg-rose-950/50 hover:bg-rose-100 dark:hover:bg-rose-900/60 text-rose-800 dark:text-rose-200 border border-rose-200 dark:border-rose-800 text-xs font-semibold py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>
                  {lang === 'bn'
                    ? `পুনরায় চালু (${getStatusText(restoreTargetStage)}-এ নিন)`
                    : `Restore to ${restoreTargetStage}`}
                </span>
              </button>
            ) : (
              <div className="w-full py-1.5 text-center text-xs font-semibold text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/40 rounded-lg border border-rose-200 dark:border-rose-900">
                {lang === 'bn' ? 'রিজেক্ট / বাতিল স্যাম্পল' : 'Rejected Sample'}
              </div>
            )
          ) : nextStage ? (
            <button
              type="button"
              onClick={() => onAdvanceStatus(sample.id)}
              className="w-full bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white border border-transparent dark:border-slate-700 text-xs font-semibold py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition"
            >
              <span>
                {lang === 'bn'
                  ? `${getStatusText(nextStage)} স্টেজে পাঠান`
                  : `Move to ${nextStage}`}
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-indigo-300" />
            </button>
          ) : (
            <div className="w-full py-1.5 text-center text-xs font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 rounded-lg border border-emerald-200 dark:border-emerald-900">
              ✓ {lang === 'bn' ? 'ডেলিভারি সম্পন্ন হয়েছে' : 'Delivered'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
