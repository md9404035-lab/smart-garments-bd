import React, { useState, useMemo } from 'react';
import {
  X,
  Plus,
  Trash2,
  TrendingUp,
  CheckCircle2,
  Calendar,
  Award,
  ClipboardList,
  Layers,
} from 'lucide-react';
import { ProductionLogEntry, Sample, Sampleman } from '../types/sample';
import { Language } from '../utils/translations';
import {
  computeSamplemanStats,
  getCurrentMonthIso,
  getTodayIso,
  matchesSamplemanIdentity,
} from '../data/initialProductionLogs';
import { BuyerSelectField } from './BuyerSelectField';

interface SamplemanProductionModalProps {
  member: Sampleman | null;
  isOpen: boolean;
  onClose: () => void;
  logs: ProductionLogEntry[];
  samples: Sample[];
  lang: Language;
  onAddLog: (entry: ProductionLogEntry) => void;
  onDeleteLog: (id: string) => void;
  initialDate?: string;
  initialMonth?: string;
}

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
function toBn(val: number | string, lang: Language): string {
  const s = String(val);
  if (lang !== 'bn') return s;
  return s
    .split('')
    .map((ch) => (ch >= '0' && ch <= '9' ? BN_DIGITS[Number(ch)] : ch))
    .join('');
}

export const SamplemanProductionModal: React.FC<SamplemanProductionModalProps> = ({
  member,
  isOpen,
  onClose,
  logs,
  samples,
  lang,
  onAddLog,
  onDeleteLog,
  initialDate,
  initialMonth,
}) => {
  const [selectedDate, setSelectedDate] = useState(initialDate || getTodayIso());
  const [selectedMonth, setSelectedMonth] = useState(initialMonth || getCurrentMonthIso());

  // Quick Entry Form inside personal modal
  const [entryDate, setEntryDate] = useState(getTodayIso());
  const [styleNo, setStyleNo] = useState('');
  const [buyer, setBuyer] = useState('H&M');
  const [sampleType, setSampleType] = useState('Fit Sample');
  const [piecesDone, setPiecesDone] = useState(5);
  const [qcPassPcs, setQcPassPcs] = useState(5);
  const [workHours, setWorkHours] = useState(8);
  const [notes, setNotes] = useState('');

  const memberLogs = useMemo(() => {
    if (!member) return [];
    return logs
      .filter((l) => matchesSamplemanIdentity(l.samplemanId, l.samplemanName, member))
      .sort((a, b) => (b.date > a.date ? 1 : b.date < a.date ? -1 : b.createdAt.localeCompare(a.createdAt)));
  }, [logs, member]);

  const monthLogs = useMemo(
    () => memberLogs.filter((l) => l.date.startsWith(selectedMonth)),
    [memberLogs, selectedMonth]
  );

  const memberOrders = useMemo(() => {
    if (!member) return [];
    return samples.filter((s) => matchesSamplemanIdentity(undefined, s.sampleman, member));
  }, [samples, member]);

  if (!isOpen || !member) return null;

  const stats = computeSamplemanStats(member, logs, samples, selectedDate, selectedMonth);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pcs = Math.max(1, Number(piecesDone) || 0);
    const pass = Math.min(pcs, Math.max(0, Number(qcPassPcs) || 0));
    const alter = Math.max(0, pcs - pass);

    const newEntry: ProductionLogEntry = {
      id: `pl-${Date.now()}`,
      samplemanId: member.id,
      samplemanName: member.name,
      date: entryDate || getTodayIso(),
      styleNo: styleNo.trim() || 'GENERAL-SAMPLE',
      buyer: buyer.trim() || 'General',
      sampleType,
      piecesDone: pcs,
      qcPassPcs: pass,
      alterRejectPcs: alter,
      workHours: Number(workHours) || 8,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    };

    onAddLog(newEntry);
    setStyleNo('');
    setNotes('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl max-w-4xl w-full overflow-hidden my-auto">
        {/* Header */}
        <div className="bg-slate-900 text-white px-5 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {member.photoUrl ? (
              <img
                src={member.photoUrl}
                alt={member.name}
                referrerPolicy="no-referrer"
                className="w-11 h-11 rounded-full object-cover border border-white/30 shrink-0"
              />
            ) : (
              <div className="w-11 h-11 rounded-full bg-indigo-600 text-white font-bold text-base flex items-center justify-center shrink-0">
                {member.avatarInitial}
              </div>
            )}
            <div className="min-w-0">
              <div className="text-[11px] font-mono text-amber-300 uppercase tracking-wider">
                {lang === 'bn'
                  ? 'ব্যক্তিগত প্রোডাকশন রেকর্ড ও পারফরম্যান্স শিট'
                  : 'Personal Production Record & Performance Scorecard'}
              </div>
              <h3 className="text-base sm:text-lg font-bold truncate">{member.name}</h3>
              <p className="text-xs text-slate-300 truncate">{member.title}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-5 max-h-[82vh] overflow-y-auto">
          {/* Date & Month Filters + Rating */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <label className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-800 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700">
                <Calendar className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                <span className="font-semibold text-slate-600 dark:text-slate-300">
                  {lang === 'bn' ? 'দৈনিক তারিখ:' : 'Daily Date:'}
                </span>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="bg-transparent font-mono text-slate-900 dark:text-white outline-none"
                />
              </label>

              <label className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-800 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700">
                <span className="font-semibold text-slate-600 dark:text-slate-300">
                  {lang === 'bn' ? 'মাস:' : 'Month:'}
                </span>
                <input
                  type="month"
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className="bg-transparent font-mono text-slate-900 dark:text-white outline-none"
                />
              </label>
            </div>

            <div className="flex items-center gap-2 text-xs font-bold">
              <Award
                className={`w-4 h-4 ${
                  stats.gradeTone === 'emerald'
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : stats.gradeTone === 'indigo'
                    ? 'text-indigo-600 dark:text-indigo-400'
                    : 'text-amber-600 dark:text-amber-400'
                }`}
              />
              <span className="text-slate-800 dark:text-slate-100">
                {lang === 'bn' ? stats.gradeLabelBn : stats.gradeLabelEn}
              </span>
            </div>
          </div>

          {/* 4 Personal Performance KPI Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900 space-y-1">
              <span className="text-[11px] font-semibold text-indigo-700 dark:text-indigo-300 block">
                {lang === 'bn' ? 'নির্বাচিত দিনে পিস' : 'Selected Day Pcs'}
              </span>
              <div className="text-xl font-black font-mono tabular-nums text-slate-900 dark:text-white">
                {toBn(stats.dailyPcs, lang)}{' '}
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  / {toBn(stats.dailyTarget, lang)} {lang === 'bn' ? 'পিস' : 'pcs'}
                </span>
              </div>
              <span className="text-[11px] font-mono tabular-nums text-indigo-700 dark:text-indigo-300 block">
                {lang === 'bn' ? 'টার্গেট অর্জন:' : 'Target:'} {toBn(stats.dailyAchievementPct, lang)}%
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 space-y-1">
              <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 block">
                {lang === 'bn' ? 'মাসে মোট পিস' : 'Monthly Total Pcs'}
              </span>
              <div className="text-xl font-black font-mono tabular-nums text-slate-900 dark:text-white">
                {toBn(stats.monthlyPcs, lang)}{' '}
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  / {toBn(stats.monthlyTarget, lang)}
                </span>
              </div>
              <div className="w-full h-1.5 bg-emerald-200/70 dark:bg-emerald-950 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-600 rounded-full"
                  style={{ width: `${Math.min(100, stats.monthlyAchievementPct)}%` }}
                />
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-1">
              <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 block">
                {lang === 'bn' ? 'দৈনিক গড় ও কর্মদিবস' : 'Daily Avg & Days'}
              </span>
              <div className="text-xl font-black font-mono tabular-nums text-slate-900 dark:text-white">
                {toBn(stats.avgPcsPerDay, lang)}{' '}
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {lang === 'bn' ? 'পিস/দিন' : 'pcs/day'}
                </span>
              </div>
              <span className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400 block">
                {lang === 'bn'
                  ? `কাজের দিন: ${toBn(stats.activeDaysCount, lang)} দিন`
                  : `Active days: ${stats.activeDaysCount}`}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 space-y-1">
              <span className="text-[11px] font-semibold text-amber-800 dark:text-amber-300 block">
                {lang === 'bn' ? 'QC পাস রেট ও অল্টার' : 'QC Pass & Alter'}
              </span>
              <div className="text-xl font-black font-mono tabular-nums text-slate-900 dark:text-white">
                {toBn(stats.qcPassRatePct, lang)}%
              </div>
              <span className="text-[11px] font-mono tabular-nums text-slate-600 dark:text-slate-300 block">
                {lang === 'bn'
                  ? `পাস: ${toBn(stats.monthlyPassPcs, lang)} · অল্টার: ${toBn(stats.monthlyAlterPcs, lang)}`
                  : `Pass: ${stats.monthlyPassPcs} · Alter: ${stats.monthlyAlterPcs}`}
              </span>
            </div>
          </div>

          {/* Log New Daily Production Form for THIS Sampleman */}
          <form
            onSubmit={handleSubmit}
            className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <strong className="text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                <Plus className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>
                  {lang === 'bn'
                    ? `${member.name.split('(')[0].trim()}-এর নতুন দৈনিক কাজের পিস যোগ করুন`
                    : `Log Daily Production for ${member.name.split('(')[0].trim()}`}
                </span>
              </strong>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 text-xs">
              <div>
                <label className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 block mb-1">
                  {lang === 'bn' ? 'তারিখ' : 'Date'}
                </label>
                <input
                  type="date"
                  required
                  value={entryDate}
                  onChange={(e) => setEntryDate(e.target.value)}
                  className="w-full px-2 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 block mb-1">
                  {lang === 'bn' ? 'স্টাইল নম্বর *' : 'Style No *'}
                </label>
                <input
                  type="text"
                  required
                  value={styleNo}
                  onChange={(e) => setStyleNo(e.target.value)}
                  placeholder="HM-2412"
                  className="w-full px-2 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 block mb-1">
                  {lang === 'bn' ? 'বায়ার সিলেক্ট করুন' : 'Select Buyer'}
                </label>
                <BuyerSelectField
                  value={buyer}
                  onChange={(name) => setBuyer(name)}
                  lang={lang}
                  compact
                />
              </div>

              <div>
                <label className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 block mb-1">
                  {lang === 'bn' ? 'স্যাম্পল টাইপ' : 'Sample Type'}
                </label>
                <select
                  value={sampleType}
                  onChange={(e) => setSampleType(e.target.value)}
                  className="w-full px-2 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                >
                  <option value="Proto Sample">Proto Sample</option>
                  <option value="Fit Sample">Fit Sample</option>
                  <option value="Size Set">Size Set</option>
                  <option value="Salesman Sample">SMS</option>
                  <option value="PP Sample">PP Sample</option>
                  <option value="GPT / Wash">GPT / Wash</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 block mb-1">
                  {lang === 'bn' ? 'মোট পিস *' : 'Total Pcs *'}
                </label>
                <input
                  type="number"
                  min={1}
                  max={500}
                  required
                  value={piecesDone}
                  onChange={(e) => {
                    const val = Math.max(1, Number(e.target.value) || 1);
                    setPiecesDone(val);
                    setQcPassPcs((prev) => Math.min(val, prev === piecesDone ? val : prev));
                  }}
                  className="w-full px-2 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono font-bold text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 block mb-1">
                  {lang === 'bn' ? 'QC পাস পিস' : 'QC Pass'}
                </label>
                <input
                  type="number"
                  min={0}
                  max={piecesDone}
                  value={qcPassPcs}
                  onChange={(e) => setQcPassPcs(Math.min(piecesDone, Math.max(0, Number(e.target.value) || 0)))}
                  className="w-full px-2 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono text-emerald-700 dark:text-emerald-400 font-bold"
                />
              </div>

              <div>
                <label className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 block mb-1">
                  {lang === 'bn' ? 'ঘণ্টা' : 'Hours'}
                </label>
                <input
                  type="number"
                  min={1}
                  max={16}
                  step={0.5}
                  value={workHours}
                  onChange={(e) => setWorkHours(Number(e.target.value) || 8)}
                  className="w-full px-2 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={lang === 'bn' ? 'কাজের সংক্ষিপ্ত নোট (ঐচ্ছিক)...' : 'Work notes (optional)...'}
                className="flex-1 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
              />
              <button
                type="submit"
                className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'রেকর্ডে সেভ করুন' : 'Save Record'}</span>
              </button>
            </div>
          </form>

          {/* Monthly Personal Production Record Table */}
          <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
            <div className="px-4 py-3 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                <ClipboardList className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>
                  {lang === 'bn'
                    ? `${selectedMonth} মাসের প্রোডাকশন রেকর্ড (${toBn(monthLogs.length, lang)}টি এন্ট্রি · মোট ${toBn(stats.monthlyPcs, lang)} পিস)`
                    : `Production Log for ${selectedMonth} (${monthLogs.length} entries · ${stats.monthlyPcs} pcs)`}
                </span>
              </h4>
              <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                {lang === 'bn' ? `সর্বমোট সব রেকর্ড: ${toBn(memberLogs.length, lang)}টি` : `Total all-time: ${memberLogs.length}`}
              </span>
            </div>

            {monthLogs.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-500 dark:text-slate-400">
                {lang === 'bn'
                  ? 'এই মাসে এখনো কোনো দৈনিক পিস রেকর্ড নেই। উপরে ফর্ম থেকে যোগ করুন।'
                  : 'No daily production entries logged for this month yet.'}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-100/70 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700">
                      <th className="py-2.5 px-3 font-bold">{lang === 'bn' ? 'তারিখ' : 'Date'}</th>
                      <th className="py-2.5 px-3 font-bold">{lang === 'bn' ? 'স্টাইল ও বায়ার' : 'Style & Buyer'}</th>
                      <th className="py-2.5 px-3 font-bold">{lang === 'bn' ? 'ধরন' : 'Type'}</th>
                      <th className="py-2.5 px-3 font-bold text-right">{lang === 'bn' ? 'মোট পিস' : 'Total Pcs'}</th>
                      <th className="py-2.5 px-3 font-bold text-right">{lang === 'bn' ? 'পাস / অল্টার' : 'Pass / Alter'}</th>
                      <th className="py-2.5 px-3 font-bold text-right">{lang === 'bn' ? 'ঘণ্টা' : 'Hrs'}</th>
                      <th className="py-2.5 px-3 font-bold">{lang === 'bn' ? 'নোট' : 'Notes'}</th>
                      <th className="py-2.5 px-2 font-bold text-center">{lang === 'bn' ? 'মুছুন' : 'Del'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {monthLogs.map((log) => (
                      <tr key={log.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                        <td className="py-2.5 px-3 font-mono tabular-nums text-slate-700 dark:text-slate-300 whitespace-nowrap">
                          {log.date}
                        </td>
                        <td className="py-2.5 px-3">
                          <span className="font-mono font-bold text-indigo-700 dark:text-indigo-300 block">
                            {log.styleNo}
                          </span>
                          <span className="text-[11px] text-slate-500 dark:text-slate-400">
                            {log.buyer || 'General'}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300 whitespace-nowrap">
                          {log.sampleType || 'Sample'}
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono tabular-nums font-bold text-slate-900 dark:text-slate-100">
                          {toBn(log.piecesDone, lang)}
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono tabular-nums whitespace-nowrap">
                          <span className="text-emerald-700 dark:text-emerald-400 font-bold">
                            {toBn(log.qcPassPcs, lang)}
                          </span>
                          <span className="text-slate-400 mx-1">/</span>
                          <span className={log.alterRejectPcs > 0 ? 'text-rose-600 dark:text-rose-400 font-bold' : 'text-slate-400'}>
                            {toBn(log.alterRejectPcs, lang)}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-600 dark:text-slate-300">
                          {toBn(log.workHours || 8, lang)}h
                        </td>
                        <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300 max-w-[200px] truncate">
                          {log.notes || '—'}
                        </td>
                        <td className="py-2.5 px-2 text-center">
                          <button
                            type="button"
                            onClick={() => onDeleteLog(log.id)}
                            aria-label="Delete log"
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Assigned Floor Orders Summary */}
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-100">
              <span className="flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                {lang === 'bn'
                  ? `ফ্লোর বোর্ডের চলতি ও ডেলিভারি স্টাইল (${toBn(memberOrders.length, lang)}টি)`
                  : `Assigned Floor Board Orders (${memberOrders.length})`}
              </span>
              <span className="font-mono text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" />
                {lang === 'bn'
                  ? `চলতি: ${toBn(stats.floorActiveOrders, lang)} · ডেলিভারি: ${toBn(stats.floorDeliveredOrders, lang)}`
                  : `Active: ${stats.floorActiveOrders} · Delivered: ${stats.floorDeliveredOrders}`}
              </span>
            </div>
            {memberOrders.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {memberOrders.slice(0, 8).map((ord) => (
                  <span
                    key={ord.id}
                    className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[11px] font-mono text-slate-700 dark:text-slate-300"
                  >
                    {ord.styleNo} ({ord.buyer}) · {ord.status}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
