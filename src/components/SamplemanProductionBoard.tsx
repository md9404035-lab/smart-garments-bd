import React, { useState, useMemo } from 'react';
import {
  BarChart3,
  Plus,
  Calendar,
  Award,
  CheckCircle2,
  ClipboardList,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { ProductionLogEntry, Sample, Sampleman } from '../types/sample';
import { Language } from '../utils/translations';
import {
  computeSamplemanStats,
  getCurrentMonthIso,
  getTodayIso,
} from '../data/initialProductionLogs';
import { SamplemanProductionModal } from './SamplemanProductionModal';
import { BuyerSelectField } from './BuyerSelectField';

interface SamplemanProductionBoardProps {
  teamMembers: Sampleman[];
  productionLogs: ProductionLogEntry[];
  samples: Sample[];
  lang: Language;
  onAddLog: (entry: ProductionLogEntry) => void;
  onDeleteLog: (id: string) => void;
  compactDefault?: boolean;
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

export const SamplemanProductionBoard: React.FC<SamplemanProductionBoardProps> = ({
  teamMembers,
  productionLogs,
  samples,
  lang,
  onAddLog,
  onDeleteLog,
  compactDefault = false,
}) => {
  const [selectedDate, setSelectedDate] = useState(getTodayIso());
  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonthIso());
  const [isCollapsed, setIsCollapsed] = useState(compactDefault);
  const [showQuickForm, setShowQuickForm] = useState(false);
  const [activeMemberModal, setActiveMemberModal] = useState<Sampleman | null>(null);

  // Quick Entry Form State
  const [formMemberId, setFormMemberId] = useState<string>(teamMembers[0]?.id || '');
  const [formDate, setFormDate] = useState<string>(getTodayIso());
  const [formStyleNo, setFormStyleNo] = useState('');
  const [formBuyer, setFormBuyer] = useState('H&M');
  const [formSampleType, setFormSampleType] = useState('Fit Sample');
  const [formPieces, setFormPieces] = useState<number>(6);
  const [formPass, setFormPass] = useState<number>(6);
  const [formHours, setFormHours] = useState<number>(8);
  const [formNote, setFormNote] = useState('');

  const memberStatsList = useMemo(() => {
    return teamMembers.map((member) =>
      computeSamplemanStats(member, productionLogs, samples, selectedDate, selectedMonth)
    );
  }, [teamMembers, productionLogs, samples, selectedDate, selectedMonth]);

  const teamTotals = useMemo(() => {
    const todayPcs = memberStatsList.reduce((sum, s) => sum + s.dailyPcs, 0);
    const todayTarget = memberStatsList.reduce((sum, s) => sum + s.dailyTarget, 0);
    const monthPcs = memberStatsList.reduce((sum, s) => sum + s.monthlyPcs, 0);
    const monthTarget = memberStatsList.reduce((sum, s) => sum + s.monthlyTarget, 0);
    const monthPass = memberStatsList.reduce((sum, s) => sum + s.monthlyPassPcs, 0);
    const qcRate = monthPcs > 0 ? Math.round((monthPass / monthPcs) * 1000) / 10 : 100;
    const topPerformer = [...memberStatsList].sort((a, b) => b.monthlyPcs - a.monthlyPcs)[0];

    return {
      todayPcs,
      todayTarget,
      todayPct: todayTarget > 0 ? Math.round((todayPcs / todayTarget) * 100) : 0,
      monthPcs,
      monthTarget,
      monthPct: monthTarget > 0 ? Math.round((monthPcs / monthTarget) * 100) : 0,
      qcRate,
      topPerformer,
    };
  }, [memberStatsList]);

  const handleQuickAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const chosen = teamMembers.find((m) => m.id === formMemberId) || teamMembers[0];
    if (!chosen) return;
    const pcs = Math.max(1, Number(formPieces) || 0);
    const pass = Math.min(pcs, Math.max(0, Number(formPass) || 0));
    const alter = Math.max(0, pcs - pass);

    onAddLog({
      id: `pl-${Date.now()}`,
      samplemanId: chosen.id,
      samplemanName: chosen.name,
      date: formDate || getTodayIso(),
      styleNo: formStyleNo.trim() || 'FLOOR-STYLE',
      buyer: formBuyer.trim() || 'General',
      sampleType: formSampleType,
      piecesDone: pcs,
      qcPassPcs: pass,
      alterRejectPcs: alter,
      workHours: Number(formHours) || 8,
      notes: formNote.trim(),
      createdAt: new Date().toISOString(),
    });

    setFormStyleNo('');
    setFormNote('');
    setShowQuickForm(false);
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs">
      {/* Header Bar */}
      <div className="px-4 sm:px-5 py-3.5 border-b border-slate-100 dark:border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-slate-900 dark:bg-indigo-600 text-white flex items-center justify-center shrink-0">
            <BarChart3 className="w-4 h-4 text-amber-300" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 leading-tight">
              {lang === 'bn'
                ? 'স্যাম্পলম্যান দৈনিক ও মাসিক প্রোডাকশন ও পারফরম্যান্স বোর্ড'
                : 'Sampleman Daily & Monthly Production & Performance Board'}
            </h3>
            <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {lang === 'bn'
                ? `আজ (${selectedDate}): ${toBn(teamTotals.todayPcs, lang)} পিস · মাস (${selectedMonth}): ${toBn(teamTotals.monthPcs, lang)} পিস · QC পাস: ${toBn(teamTotals.qcRate, lang)}%`
                : `Day (${selectedDate}): ${teamTotals.todayPcs} pcs · Month (${selectedMonth}): ${teamTotals.monthPcs} pcs · QC Pass: ${teamTotals.qcRate}%`}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-800 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs">
            <Calendar className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              aria-label="Select daily date"
              className="bg-transparent font-mono text-slate-800 dark:text-slate-100 outline-none text-[11px]"
            />
          </label>

          <label className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-800 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs">
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              {lang === 'bn' ? 'মাস:' : 'Mo:'}
            </span>
            <input
              type="month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              aria-label="Select month"
              className="bg-transparent font-mono text-slate-800 dark:text-slate-100 outline-none text-[11px]"
            />
          </label>

          <button
            type="button"
            onClick={() => {
              if (isCollapsed) setIsCollapsed(false);
              setShowQuickForm((prev) => !prev);
            }}
            className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 transition whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{lang === 'bn' ? 'পিস এন্ট্রি করুন' : 'Log Pieces'}</span>
          </button>

          <button
            type="button"
            onClick={() => setIsCollapsed((prev) => !prev)}
            className="px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center gap-1 transition cursor-pointer"
          >
            <span>
              {isCollapsed
                ? lang === 'bn'
                  ? 'বোর্ড খুলুন'
                  : 'Expand'
                : lang === 'bn'
                ? 'ছোট করুন'
                : 'Minimize'}
            </span>
            {isCollapsed ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {!isCollapsed && (
        <div className="p-4 sm:p-5 space-y-4">
          {/* Summary KPI Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80">
              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 block">
                {lang === 'bn' ? 'আজ টিমের মোট কাজ' : 'Team Daily Output'}
              </span>
              <div className="text-lg font-black font-mono tabular-nums text-indigo-700 dark:text-indigo-400 mt-0.5">
                {toBn(teamTotals.todayPcs, lang)} / {toBn(teamTotals.todayTarget, lang)}{' '}
                <span className="text-xs font-semibold">
                  ({toBn(teamTotals.todayPct, lang)}%)
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80">
              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 block">
                {lang === 'bn' ? 'এই মাসে টিমের মোট পিস' : 'Team Monthly Output'}
              </span>
              <div className="text-lg font-black font-mono tabular-nums text-emerald-700 dark:text-emerald-400 mt-0.5">
                {toBn(teamTotals.monthPcs, lang)} / {toBn(teamTotals.monthTarget, lang)}{' '}
                <span className="text-xs font-semibold">
                  ({toBn(teamTotals.monthPct, lang)}%)
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80">
              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 block">
                {lang === 'bn' ? 'মাসিক QC পাস পারফরম্যান্স' : 'Monthly QC Pass Rate'}
              </span>
              <div className="text-lg font-black font-mono tabular-nums text-slate-900 dark:text-white mt-0.5">
                {toBn(teamTotals.qcRate, lang)}%
              </div>
            </div>

            <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70">
              <span className="text-[11px] font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-1">
                <Award className="w-3.5 h-3.5" />
                {lang === 'bn' ? 'মাসের সেরা পারফর্মার' : 'Top Performer'}
              </span>
              <div className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-0.5 truncate">
                {teamTotals.topPerformer
                  ? `${teamTotals.topPerformer.member.name.split('(')[0].trim()} · ${toBn(teamTotals.topPerformer.monthlyPcs, lang)} ${lang === 'bn' ? 'পিস' : 'pcs'}`
                  : '—'}
              </div>
            </div>
          </div>

          {/* Inline Quick Production Entry Form */}
          {showQuickForm && (
            <form
              onSubmit={handleQuickAdd}
              className="p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <strong className="text-xs font-bold text-indigo-950 dark:text-indigo-200">
                  {lang === 'bn'
                    ? 'দ্রুত দৈনিক কাজের পিস এন্ট্রি করুন (যার যার নামে সেভ হবে)'
                    : 'Quick Daily Production Log'}
                </strong>
                <button
                  type="button"
                  onClick={() => setShowQuickForm(false)}
                  className="text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
                >
                  {lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 text-xs">
                <div className="col-span-2">
                  <label className="text-[10px] font-semibold text-slate-600 dark:text-slate-300 block mb-1">
                    {lang === 'bn' ? 'স্যাম্পলম্যান নির্বাচন *' : 'Sampleman *'}
                  </label>
                  <select
                    value={formMemberId}
                    onChange={(e) => setFormMemberId(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-semibold"
                  >
                    {teamMembers.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-semibold text-slate-600 dark:text-slate-300 block mb-1">
                    {lang === 'bn' ? 'তারিখ' : 'Date'}
                  </label>
                  <input
                    type="date"
                    required
                    value={formDate}
                    onChange={(e) => setFormDate(e.target.value)}
                    className="w-full px-2 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-semibold text-slate-600 dark:text-slate-300 block mb-1">
                    {lang === 'bn' ? 'স্টাইল নম্বর *' : 'Style No *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={formStyleNo}
                    onChange={(e) => setFormStyleNo(e.target.value)}
                    placeholder="ZAR-8820"
                    className="w-full px-2 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-semibold text-slate-600 dark:text-slate-300 block mb-1">
                    {lang === 'bn' ? 'বায়ার সিলেক্ট করুন' : 'Select Buyer'}
                  </label>
                  <BuyerSelectField
                    value={formBuyer}
                    onChange={(name) => setFormBuyer(name)}
                    lang={lang}
                    compact
                  />
                </div>

                <div>
                  <label className="text-[10px] font-semibold text-slate-600 dark:text-slate-300 block mb-1">
                    {lang === 'bn' ? 'কয় পিস কাজ *' : 'Pieces *'}
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={500}
                    required
                    value={formPieces}
                    onChange={(e) => {
                      const val = Math.max(1, Number(e.target.value) || 1);
                      setFormPieces(val);
                      setFormPass(val);
                    }}
                    className="w-full px-2 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-semibold text-slate-600 dark:text-slate-300 block mb-1">
                    {lang === 'bn' ? 'QC পাস পিস' : 'QC Pass'}
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={formPieces}
                    value={formPass}
                    onChange={(e) => setFormPass(Math.min(formPieces, Math.max(0, Number(e.target.value) || 0)))}
                    className="w-full px-2 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono font-bold text-emerald-700 dark:text-emerald-400"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-semibold text-slate-600 dark:text-slate-300 block mb-1">
                    {lang === 'bn' ? 'ঘণ্টা' : 'Hours'}
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={16}
                    step={0.5}
                    value={formHours}
                    onChange={(e) => setFormHours(Number(e.target.value) || 8)}
                    className="w-full px-2 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <select
                  value={formSampleType}
                  onChange={(e) => setFormSampleType(e.target.value)}
                  className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                >
                  <option value="Proto Sample">Proto Sample</option>
                  <option value="Fit Sample">Fit Sample</option>
                  <option value="Size Set">Size Set</option>
                  <option value="Salesman Sample">SMS</option>
                  <option value="PP Sample">PP Sample</option>
                  <option value="GPT / Wash">GPT / Wash</option>
                </select>
                <input
                  type="text"
                  value={formNote}
                  onChange={(e) => setFormNote(e.target.value)}
                  placeholder={lang === 'bn' ? 'কাজের নোট লিখুন (ঐচ্ছিক)...' : 'Work note (optional)...'}
                  className="flex-1 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                />
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{lang === 'bn' ? 'বোর্ডে সেভ করুন' : 'Save to Board'}</span>
                </button>
              </div>
            </form>
          )}

          {/* Individual Sampleman Production & Performance Table */}
          <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700">
                  <th className="py-2.5 px-3 font-bold">#</th>
                  <th className="py-2.5 px-3 font-bold">
                    {lang === 'bn' ? 'স্যাম্পলম্যান' : 'Sampleman'}
                  </th>
                  <th className="py-2.5 px-3 font-bold">
                    {lang === 'bn' ? 'আজকের কাজ (দৈনিক)' : 'Daily Pieces'}
                  </th>
                  <th className="py-2.5 px-3 font-bold">
                    {lang === 'bn' ? 'মাসিক মোট কাজ' : 'Monthly Total'}
                  </th>
                  <th className="py-2.5 px-3 font-bold text-right">
                    {lang === 'bn' ? 'দৈনিক গড়' : 'Avg/Day'}
                  </th>
                  <th className="py-2.5 px-3 font-bold text-right">
                    {lang === 'bn' ? 'QC পাস' : 'QC Pass'}
                  </th>
                  <th className="py-2.5 px-3 font-bold">
                    {lang === 'bn' ? 'পারফরম্যান্স' : 'Performance'}
                  </th>
                  <th className="py-2.5 px-3 font-bold text-right">
                    {lang === 'bn' ? 'যার যার রেকর্ড' : 'Record'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {memberStatsList.map((st, idx) => (
                  <tr key={st.member.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="py-2.5 px-3 font-mono font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                      {toBn(String(idx + 1).padStart(2, '0'), lang)}
                    </td>
                    <td className="py-2.5 px-3">
                      <button
                        type="button"
                        onClick={() => setActiveMemberModal(st.member)}
                        className="flex items-center gap-2 text-left group cursor-pointer"
                      >
                        {st.member.photoUrl ? (
                          <img
                            src={st.member.photoUrl}
                            alt={st.member.name}
                            referrerPolicy="no-referrer"
                            className="w-7 h-7 rounded-full object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                          />
                        ) : (
                          <span className="w-7 h-7 rounded-full bg-indigo-600 text-white font-bold text-[11px] flex items-center justify-center shrink-0">
                            {st.member.avatarInitial}
                          </span>
                        )}
                        <div className="min-w-0">
                          <span className="font-bold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 block truncate">
                            {st.member.name}
                          </span>
                          <span className="text-[10.5px] text-slate-500 dark:text-slate-400 block truncate">
                            {st.member.title}
                          </span>
                        </div>
                      </button>
                    </td>

                    {/* Daily Pieces + Progress */}
                    <td className="py-2.5 px-3 min-w-[130px]">
                      <div className="flex items-baseline justify-between gap-2 font-mono tabular-nums">
                        <strong className="text-slate-900 dark:text-slate-100">
                          {toBn(st.dailyPcs, lang)} {lang === 'bn' ? 'পিস' : 'pcs'}
                        </strong>
                        <span className="text-[10.5px] text-slate-500 dark:text-slate-400">
                          / {toBn(st.dailyTarget, lang)} ({toBn(st.dailyAchievementPct, lang)}%)
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mt-1">
                        <div
                          className={`h-full rounded-full ${
                            st.dailyAchievementPct >= 100
                              ? 'bg-emerald-600'
                              : st.dailyAchievementPct >= 75
                              ? 'bg-indigo-600'
                              : 'bg-amber-500'
                          }`}
                          style={{ width: `${Math.min(100, st.dailyAchievementPct)}%` }}
                        />
                      </div>
                    </td>

                    {/* Monthly Total + Progress */}
                    <td className="py-2.5 px-3 min-w-[140px]">
                      <div className="flex items-baseline justify-between gap-2 font-mono tabular-nums">
                        <strong className="text-indigo-700 dark:text-indigo-300">
                          {toBn(st.monthlyPcs, lang)} {lang === 'bn' ? 'পিস' : 'pcs'}
                        </strong>
                        <span className="text-[10.5px] text-slate-500 dark:text-slate-400">
                          / {toBn(st.monthlyTarget, lang)} ({toBn(st.monthlyAchievementPct, lang)}%)
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mt-1">
                        <div
                          className="h-full bg-indigo-600 dark:bg-indigo-400 rounded-full"
                          style={{ width: `${Math.min(100, st.monthlyAchievementPct)}%` }}
                        />
                      </div>
                    </td>

                    <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300 whitespace-nowrap">
                      {toBn(st.avgPcsPerDay, lang)}
                    </td>

                    <td className="py-2.5 px-3 text-right font-mono tabular-nums whitespace-nowrap">
                      <span
                        className={`font-bold ${
                          st.qcPassRatePct >= 95
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-amber-700 dark:text-amber-400'
                        }`}
                      >
                        {toBn(st.qcPassRatePct, lang)}%
                      </span>
                    </td>

                    <td className="py-2.5 px-3 whitespace-nowrap">
                      <span
                        className={`text-[11px] font-bold ${
                          st.gradeTone === 'emerald'
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : st.gradeTone === 'indigo'
                            ? 'text-indigo-700 dark:text-indigo-300'
                            : st.gradeTone === 'amber'
                            ? 'text-amber-700 dark:text-amber-300'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {lang === 'bn' ? st.gradeLabelBn : st.gradeLabelEn}
                      </span>
                    </td>

                    <td className="py-2.5 px-3 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => setActiveMemberModal(st.member)}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-600 text-slate-800 dark:text-slate-200 text-[11px] font-bold inline-flex items-center gap-1 transition cursor-pointer"
                      >
                        <ClipboardList className="w-3 h-3" />
                        <span>{lang === 'bn' ? 'নিজস্ব হিসাব' : 'My Record'}</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Personal Record & Performance Modal for Selected Sampleman */}
      <SamplemanProductionModal
        member={activeMemberModal}
        isOpen={Boolean(activeMemberModal)}
        onClose={() => setActiveMemberModal(null)}
        logs={productionLogs}
        samples={samples}
        lang={lang}
        onAddLog={onAddLog}
        onDeleteLog={onDeleteLog}
        initialDate={selectedDate}
        initialMonth={selectedMonth}
      />
    </div>
  );
};
