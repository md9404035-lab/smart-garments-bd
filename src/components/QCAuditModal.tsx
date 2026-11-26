import React, { useState, useEffect } from 'react';
import { Sample, POMItem } from '../types/sample';
import { Language } from '../utils/translations';
import { STAGE_REJECT_PRESETS } from '../data/stageRejectReasons';
import {
  ShieldCheck,
  X,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Printer,
  Save,
  Scissors,
  XCircle,
} from 'lucide-react';

interface QCAuditModalProps {
  sample: Sample | null;
  isOpen: boolean;
  onClose: () => void;
  onSaveAudit: (
    sampleId: string,
    updatedPoms: POMItem[],
    qcPassed: boolean,
    qcScore: number,
    inspectorName?: string
  ) => void;
  onRejectSample?: (
    sampleId: string,
    reason?: string,
    category?: string,
    rejectedBy?: string
  ) => void;
  lang: Language;
}

export const QCAuditModal: React.FC<QCAuditModalProps> = ({
  sample,
  isOpen,
  onClose,
  onSaveAudit,
  onRejectSample,
  lang,
}) => {
  // Single Quick POM Calculator State
  const [singlePom, setSinglePom] = useState('1/2 Chest Width');
  const [singleSpec, setSingleSpec] = useState<number>(50.0);
  const [singleTol, setSingleTol] = useState<number>(0.5);
  const [singleActual, setSingleActual] = useState<string>('50.3');
  const [singleResult, setSingleResult] = useState<{
    status: 'Pass' | 'Fail' | 'Warning';
    diff: number;
    advice: string;
  } | null>(null);

  // Full Sample POMs state
  const [poms, setPoms] = useState<POMItem[]>([]);
  const [inspectorName, setInspectorName] = useState('তরিকুল ইসলাম (Lead QC Inspector)');

  // QC Reject panel state
  const [showRejectBox, setShowRejectBox] = useState(false);
  const [rejectCategory, setRejectCategory] = useState('');
  const [rejectReason, setRejectReason] = useState('');

  useEffect(() => {
    if (sample) {
      setPoms(JSON.parse(JSON.stringify(sample.poms)));
      setInspectorName(sample.qcInspector || 'তরিকুল ইসলাম (Lead QC Inspector)');
      setShowRejectBox(false);
      setRejectCategory('');
      setRejectReason('');
    }
  }, [sample, isOpen]);

  if (!isOpen) return null;

  const failedPoms = poms.filter((p) => p.status === 'Fail');
  const qcPresets = STAGE_REJECT_PRESETS.QC;

  // Single POM audit calculation
  const handleSingleAudit = () => {
    const act = parseFloat(singleActual);
    if (isNaN(act)) return;

    const diff = Number((act - singleSpec).toFixed(2));
    const absDiff = Math.abs(diff);

    let status: 'Pass' | 'Fail' | 'Warning' = 'Pass';
    let advice = '';

    if (absDiff <= singleTol) {
      status = 'Pass';
      advice =
        lang === 'bn'
          ? `মাপ টলারেন্স সীমার মধ্যে আছে (বিচ্যুতি: ${diff > 0 ? '+' : ''}${diff} সেমি)। স্যাম্পল অনুমোদনযোগ্য!`
          : `Measurement is within allowable tolerance (Variance: ${diff > 0 ? '+' : ''}${diff} cm). Approved!`;
    } else if (absDiff <= singleTol * 1.3) {
      status = 'Warning';
      advice =
        lang === 'bn'
          ? `টলারেন্স সীমার সামান্য বাইরে (বিচ্যুতি: ${diff > 0 ? '+' : ''}${diff} সেমি)। আয়রনিংয়ে স্ট্রেচ বা স্টিম রিডুউস করা যেতে পারে।`
          : `Marginal deviation (${diff > 0 ? '+' : ''}${diff} cm). Can be corrected during final steam ironing.`;
    } else {
      status = 'Fail';
      advice =
        lang === 'bn'
          ? `টলারেন্স সীমা অতিক্রম করেছে! (বিচ্যুতি: ${diff > 0 ? '+' : ''}${diff} সেমি)। ${diff > 0 ? 'প্যাটার্ন থেকে ' + absDiff + ' সেমি কমাতে হবে।' : 'প্যাটার্নে ' + absDiff + ' সেমি যোগ করতে হবে।'}`
          : `Out of tolerance (${diff > 0 ? '+' : ''}${diff} cm). Pattern needs correction of ${absDiff} cm.`;
    }

    setSingleResult({ status, diff, advice });
  };

  // Full POMs audit input change
  const handlePomActualChange = (index: number, val: string) => {
    const updated = [...poms];
    const num = parseFloat(val);
    if (!isNaN(num)) {
      const diff = Number((num - updated[index].specVal).toFixed(2));
      const absDiff = Math.abs(diff);
      let status: 'Pass' | 'Fail' | 'Warning' = 'Pass';
      if (absDiff > updated[index].tolerance) {
        status = 'Fail';
      }
      updated[index] = {
        ...updated[index],
        actualVal: num,
        deviation: diff,
        status,
      };
    } else {
      updated[index] = {
        ...updated[index],
        actualVal: undefined,
        deviation: undefined,
        status: 'Pending',
      };
    }
    setPoms(updated);
  };

  // Save entire sample audit
  const handleSaveFullAudit = () => {
    if (!sample) return;
    const auditedPoms = poms.filter((p) => p.actualVal !== undefined);
    const passedCount = auditedPoms.filter((p) => p.status === 'Pass').length;
    const score =
      auditedPoms.length > 0 ? Math.round((passedCount / auditedPoms.length) * 100) : 0;
    const allPassed = auditedPoms.length > 0 && passedCount === auditedPoms.length;

    onSaveAudit(sample.id, poms, allPassed, score, inspectorName);
    onClose();
  };

  const handleOpenRejectPanel = () => {
    const defaultPreset = qcPresets[0][lang === 'bn' ? 'bn' : 'en'];
    if (!rejectCategory) setRejectCategory(defaultPreset);
    if (!rejectReason && failedPoms.length > 0) {
      const summary = failedPoms
        .map(
          (p) =>
            `${p.bnName || p.name}: ${p.deviation && p.deviation > 0 ? `+${p.deviation}` : p.deviation} ${p.unit}`
        )
        .join(', ');
      setRejectReason(
        lang === 'bn'
          ? `মেজারমেন্ট টলারেন্স ফেইল (${summary})`
          : `Out of tolerance (${summary})`
      );
    }
    setShowRejectBox(true);
  };

  const handleConfirmQCReject = () => {
    if (!sample || !onRejectSample) return;
    const auditedPoms = poms.filter((p) => p.actualVal !== undefined);
    if (auditedPoms.length > 0) {
      const passedCount = auditedPoms.filter((p) => p.status === 'Pass').length;
      const score = Math.round((passedCount / auditedPoms.length) * 100);
      onSaveAudit(sample.id, poms, false, score, inspectorName);
    }
    const categoryText = rejectCategory || qcPresets[0][lang === 'bn' ? 'bn' : 'en'];
    const reasonText = rejectReason.trim() || categoryText;
    onRejectSample(sample.id, reasonText, categoryText, inspectorName);
    onClose();
  };

  const handlePrintAuditSheet = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl max-w-4xl w-full max-h-[94vh] flex flex-col overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/70 dark:bg-slate-950/60">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-purple-600 text-white flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 leading-tight">
                {lang === 'bn'
                  ? 'অটোমেটিক মেজারমেন্ট QC ও রিজেক্ট অডিটর'
                  : 'Garments Measurement QC & Reject Auditor'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {sample
                  ? `${sample.id} · ${sample.styleNo} · ${sample.buyer} (${sample.category})`
                  : lang === 'bn'
                  ? 'বায়ারের স্পেক ও স্যাম্পল মেজারমেন্ট যাচাই'
                  : 'Verify spec sheet deviations & tolerance limits'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-white p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1">
          {/* Quick Single POM Tester */}
          <div className="bg-purple-50/50 dark:bg-purple-950/30 p-4 rounded-xl border border-purple-200/60 dark:border-purple-900/70">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-bold text-purple-900 dark:text-purple-200 flex items-center gap-1.5 uppercase tracking-wider">
                <Scissors className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                {lang === 'bn'
                  ? 'দ্রুত একক POM মেজারমেন্ট টেস্ট'
                  : 'Quick Single POM Tolerance Check'}
              </h3>
              <span className="text-[11px] text-purple-600 dark:text-purple-400 font-medium">
                {lang === 'bn' ? 'ইনস্ট্যান্ট রেজাল্ট' : 'Instant Result'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 mb-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  {lang === 'bn' ? 'পয়েন্ট অব মেজারমেন্ট (POM)' : 'Point of Measure'}
                </label>
                <input
                  type="text"
                  value={singlePom}
                  onChange={(e) => setSinglePom(e.target.value)}
                  className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-xs font-medium text-slate-900 dark:text-slate-100 outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  {lang === 'bn' ? 'বায়ার স্পেক (সেমি)' : 'Buyer Spec (cm)'}
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={singleSpec}
                  onChange={(e) => setSingleSpec(parseFloat(e.target.value) || 0)}
                  className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-xs font-bold text-slate-900 dark:text-slate-100 font-mono outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  {lang === 'bn' ? 'টলারেন্স (± সেমি)' : 'Tolerance (± cm)'}
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={singleTol}
                  onChange={(e) => setSingleTol(parseFloat(e.target.value) || 0)}
                  className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-xs font-bold text-slate-900 dark:text-slate-100 font-mono outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  {lang === 'bn' ? 'তৈরি মাপ (সেমি)' : 'Sample Actual (cm)'}
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={singleActual}
                  onChange={(e) => setSingleActual(e.target.value)}
                  placeholder="50.3"
                  className="w-full bg-white dark:bg-slate-800 border border-purple-400 dark:border-purple-600 rounded-lg p-2 text-xs font-bold text-purple-900 dark:text-purple-200 font-mono outline-none focus:ring-2 focus:ring-purple-500/20"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={handleSingleAudit}
              className="bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold py-2 px-4 rounded-lg shadow-xs transition w-full sm:w-auto"
            >
              {lang === 'bn' ? 'টলারেন্স চেক করুন' : 'Audit Measurement'}
            </button>

            {/* Result Box */}
            {singleResult && (
              <div
                className={`mt-3 p-3 rounded-lg border text-xs flex items-start gap-2.5 animate-in fade-in ${
                  singleResult.status === 'Pass'
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900 text-emerald-900 dark:text-emerald-200'
                    : singleResult.status === 'Warning'
                    ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-900 text-amber-900 dark:text-amber-200'
                    : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900 text-rose-900 dark:text-rose-200'
                }`}
              >
                {singleResult.status === 'Pass' && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                )}
                {singleResult.status === 'Warning' && (
                  <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                )}
                {singleResult.status === 'Fail' && (
                  <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                )}
                <div>
                  <strong className="block text-sm font-bold">
                    {singleResult.status === 'Pass'
                      ? '✓ PASS (টলারেন্সের ভেতরে)'
                      : singleResult.status === 'Warning'
                      ? '⚠ MARGINAL (সতর্কতা)'
                      : '✗ OUT OF TOLERANCE (সীমাতিরিক্ত বিচ্যুতি)'}
                  </strong>
                  <p className="mt-0.5 font-medium">{singleResult.advice}</p>
                </div>
              </div>
            )}
          </div>

          {/* Full Sample Tech Pack Spec Sheet Audit */}
          {sample ? (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {lang === 'bn'
                      ? 'সম্পূর্ণ স্যাম্পল মেজারমেন্ট শিট অডিট'
                      : 'Full Garment Spec Sheet Audit'}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {lang === 'bn'
                      ? 'প্রতিটি POM-এর প্রকৃত মাপ লিখুন; ফেইল হলে সরাসরি রিজেক্ট সিস্টেম ব্যবহার করতে পারবেন।'
                      : 'Enter measured sample values below; reject immediately if tolerance or quality fails.'}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={inspectorName}
                    onChange={(e) => setInspectorName(e.target.value)}
                    placeholder="QC Inspector Name"
                    className="text-xs bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md px-2.5 py-1.5 text-slate-700 dark:text-slate-200"
                  />
                </div>
              </div>

              {/* Failed POM Alert Strip */}
              {failedPoms.length > 0 && !showRejectBox && (
                <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 text-rose-900 dark:text-rose-200 font-semibold">
                    <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                    <span>
                      {lang === 'bn'
                        ? `${failedPoms.length}টি মাপ টলারেন্স সীমার বাইরে রয়েছে — চাইলে সরাসরি QC রিজেক্ট করতে পারেন`
                        : `${failedPoms.length} POM(s) out of tolerance — ready for QC reject if non-repairable`}
                    </span>
                  </div>
                  {onRejectSample && sample.status !== 'Rejected' && (
                    <button
                      type="button"
                      onClick={handleOpenRejectPanel}
                      className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold flex items-center gap-1.5 transition cursor-pointer"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>{lang === 'bn' ? 'স্যাম্পল রিজেক্ট করুন' : 'Reject Sample'}</span>
                    </button>
                  )}
                </div>
              )}

              {/* Table */}
              <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 font-bold uppercase tracking-wider border-b border-slate-200 dark:border-slate-700">
                    <tr>
                      <th className="p-3 whitespace-nowrap">Point of Measurement (POM)</th>
                      <th className="p-3 text-right whitespace-nowrap">Buyer Spec</th>
                      <th className="p-3 text-right whitespace-nowrap">Tolerance (±)</th>
                      <th className="p-3 text-right whitespace-nowrap">Actual Sample</th>
                      <th className="p-3 text-right whitespace-nowrap">Deviation</th>
                      <th className="p-3 text-center whitespace-nowrap">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                    {poms.map((pom, idx) => {
                      const hasVal = pom.actualVal !== undefined;
                      const isPass = pom.status === 'Pass';
                      return (
                        <tr
                          key={pom.id}
                          className="hover:bg-slate-50 dark:hover:bg-slate-800/50"
                        >
                          <td className="p-3">
                            <span className="font-bold text-slate-900 dark:text-slate-100 block">
                              {pom.name}
                            </span>
                            {pom.bnName && (
                              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                                {pom.bnName}
                              </span>
                            )}
                          </td>
                          <td className="p-3 text-right font-mono tabular-nums font-bold text-slate-800 dark:text-slate-200">
                            {pom.specVal} {pom.unit}
                          </td>
                          <td className="p-3 text-right font-mono tabular-nums text-slate-600 dark:text-slate-400">
                            ±{pom.tolerance} {pom.unit}
                          </td>
                          <td className="p-3 text-right">
                            <input
                              type="number"
                              step="0.1"
                              value={pom.actualVal ?? ''}
                              onChange={(e) => handlePomActualChange(idx, e.target.value)}
                              placeholder="0.0"
                              className="w-20 text-right bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 focus:border-indigo-500 rounded px-2 py-1 text-xs font-mono font-bold text-slate-900 dark:text-slate-100 outline-none"
                            />
                          </td>
                          <td className="p-3 text-right font-mono tabular-nums font-bold">
                            {hasVal ? (
                              <span
                                className={
                                  isPass
                                    ? 'text-emerald-600 dark:text-emerald-400'
                                    : 'text-rose-600 dark:text-rose-400'
                                }
                              >
                                {pom.deviation && pom.deviation > 0
                                  ? `+${pom.deviation}`
                                  : pom.deviation}{' '}
                                {pom.unit}
                              </span>
                            ) : (
                              <span className="text-slate-400">-</span>
                            )}
                          </td>
                          <td className="p-3 text-center">
                            {hasVal ? (
                              isPass ? (
                                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800">
                                  ✓ PASS
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/50 px-2 py-0.5 rounded border border-rose-200 dark:border-rose-800">
                                  ✗ FAIL
                                </span>
                              )
                            ) : (
                              <span className="text-xs text-slate-400">
                                {lang === 'bn' ? 'অপেক্ষমাণ' : 'Pending'}
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Measurement QC Reject Drawer */}
              {showRejectBox && onRejectSample && (
                <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 space-y-3 text-xs animate-in fade-in">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-rose-900 dark:text-rose-200 flex items-center gap-1.5">
                      <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                      <span>
                        {lang === 'bn'
                          ? 'মেজারমেন্ট QC রিজেক্ট নিশ্চিত করুন'
                          : 'Confirm Measurement QC Rejection'}
                      </span>
                    </h4>
                    <button
                      type="button"
                      onClick={() => setShowRejectBox(false)}
                      className="text-rose-600 dark:text-rose-300 hover:underline font-semibold"
                    >
                      {lang === 'bn' ? 'বাতিল' : 'Cancel'}
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {qcPresets.map((preset) => {
                      const label = lang === 'bn' ? preset.bn : preset.en;
                      const active = rejectCategory === label;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => {
                            setRejectCategory(label);
                            if (!rejectReason.trim()) setRejectReason(label);
                          }}
                          className={`px-2.5 py-1 rounded-md border text-[11px] font-medium transition cursor-pointer ${
                            active
                              ? 'bg-rose-600 text-white border-rose-600'
                              : 'bg-white dark:bg-slate-900 text-rose-900 dark:text-rose-200 border-rose-200 dark:border-rose-800 hover:border-rose-400'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>

                  <input
                    type="text"
                    value={rejectReason}
                    onChange={(e) => setRejectReason(e.target.value)}
                    placeholder={
                      lang === 'bn'
                        ? 'মেজারমেন্ট বা কাপড়/সেলাই ত্রুটির বিস্তারিত কারণ লিখুন...'
                        : 'Enter measurement or defect details...'
                    }
                    className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-800 text-slate-900 dark:text-slate-100 text-xs outline-none focus:ring-2 focus:ring-rose-500/20"
                  />

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handleConfirmQCReject}
                      className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold flex items-center gap-1.5 transition cursor-pointer"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>
                        {lang === 'bn'
                          ? 'রিজেক্ট সিস্টেমে পাঠান'
                          : 'Reject & Move to Rejected'}
                      </span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="border border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-8 text-center text-slate-500 dark:text-slate-400 text-xs">
              {lang === 'bn'
                ? 'ফ্লোর বোর্ড থেকে যেকোনো স্যাম্পল কার্ডের "অডিট" বাটনে ক্লিক করলে সেই পোশাকের সম্পূর্ণ স্পেক শিট এখানে লোড হবে।'
                : 'Click "Audit" on any sample card on the floor board to load its full tech pack measurement sheet here.'}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-5 sm:px-6 py-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={handlePrintAuditSheet}
            className="flex items-center gap-1.5 px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg text-xs font-medium transition"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>{lang === 'bn' ? 'অডিট রিপোর্ট প্রিন্ট' : 'Print Audit Certificate'}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {sample && onRejectSample && sample.status !== 'Rejected' && !showRejectBox && (
              <button
                type="button"
                onClick={handleOpenRejectPanel}
                className="px-3.5 py-2 rounded-lg bg-rose-50 dark:bg-rose-950/50 hover:bg-rose-100 dark:hover:bg-rose-900/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
              >
                <XCircle className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'QC রিজেক্ট' : 'QC Reject'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white transition"
            >
              {lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
            </button>
            {sample && (
              <button
                type="button"
                onClick={handleSaveFullAudit}
                className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2.5 px-5 rounded-lg shadow-sm transition flex items-center gap-1.5"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'অডিট সেভ করুন' : 'Save QC Audit'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
