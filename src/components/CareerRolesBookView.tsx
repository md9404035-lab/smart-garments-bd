import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Award,
  CheckCircle2,
  GraduationCap,
  ShieldAlert,
  Sparkles,
  Search,
  ArrowLeft,
  ArrowRight,
  X,
  TrendingUp,
  Type,
  Layers,
  Calculator,
  AlertTriangle,
  HelpCircle,
  BookmarkCheck,
  UserCheck,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { Language } from '../utils/translations';
import {
  CAREER_BOOK_ROLES,
  CAREER_CHAPTERS,
  CareerChapterId,
  CareerRoleEntry,
} from '../data/careerBookData';

interface CareerRolesBookViewProps {
  lang: Language;
  initialRoleId?: string | null;
}

const READ_STORAGE_KEY = 'garment_career_book_read_v1';

const toBnDigits = (n: number): string =>
  String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)] ?? d);

const renderInlineRichText = (text: string): React.ReactNode => {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-bold text-slate-900 dark:text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-indigo-800 dark:text-indigo-200 font-mono text-[0.9em]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
};

const renderMultilineRichText = (text: string): React.ReactNode => {
  const lines = text.split('\n');
  if (lines.length === 1) {
    return renderInlineRichText(text);
  }
  return (
    <div className="space-y-1.5">
      {lines.map((line, i) => (
        <div key={i} className={i > 0 && line.trim().startsWith('-') ? 'pl-3' : ''}>
          {renderInlineRichText(line)}
        </div>
      ))}
    </div>
  );
};

export const CareerRolesBookView: React.FC<CareerRolesBookViewProps> = ({
  lang,
  initialRoleId,
}) => {
  const [selectedChapter, setSelectedChapter] = useState<CareerChapterId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeRoleId, setActiveRoleId] = useState<string>(
    initialRoleId || CAREER_BOOK_ROLES[0].id
  );
  const [readerMode, setReaderMode] = useState<'single' | 'fullbook'>('single');
  const [largeText, setLargeText] = useState(false);
  const [showToc, setShowToc] = useState(true);
  const [readIds, setReadIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(READ_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const pageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!initialRoleId) return;
    const matched = CAREER_BOOK_ROLES.find((r) => r.id === initialRoleId);
    if (!matched) return;
    setSelectedChapter('all');
    setSearchQuery('');
    setReaderMode('single');
    setActiveRoleId(matched.id);
    const timer = setTimeout(() => {
      pageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
    return () => clearTimeout(timer);
  }, [initialRoleId]);

  useEffect(() => {
    try {
      localStorage.setItem(READ_STORAGE_KEY, JSON.stringify(readIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [readIds]);

  const toggleMarkRead = (id: string) => {
    setReadIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const filteredRoles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CAREER_BOOK_ROLES.filter((role) => {
      const matchesChapter = selectedChapter === 'all' || role.chapter === selectedChapter;
      if (!matchesChapter) return false;
      if (!q) return true;
      const hay = [
        role.chapterNo,
        role.chapterTitleBn,
        role.roleTitleBn,
        role.roleTitleEn,
        role.reportingToBn,
        role.promotionPathBn,
        role.overviewBn,
        role.proAdviceBn,
        role.practicalLessonBn.title,
        ...role.practicalLessonBn.points,
        ...role.dailyDutiesBn,
        ...role.whatToLearnBn,
        ...role.rulesAndReasonsBn.map((r) => `${r.rule} ${r.reason}`),
        ...role.commonMistakesBn.map((m) => `${m.mistake} ${m.fix}`),
        ...(role.interviewGuide
          ? [
              ...role.interviewGuide.keyResponsibilities.map((k) => `${k.title} ${k.detail}`),
              ...role.interviewGuide.questions.map((qa) => `${qa.question} ${qa.answer}`),
              role.interviewGuide.boardAdvice,
            ]
          : role.interviewTipsBn),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [selectedChapter, searchQuery]);

  const activeRole = useMemo(() => {
    return (
      CAREER_BOOK_ROLES.find((r) => r.id === activeRoleId) ||
      filteredRoles[0] ||
      CAREER_BOOK_ROLES[0]
    );
  }, [activeRoleId, filteredRoles]);

  const activeIndex = CAREER_BOOK_ROLES.findIndex((r) => r.id === activeRole.id);
  const prevRole = activeIndex > 0 ? CAREER_BOOK_ROLES[activeIndex - 1] : null;
  const nextRole =
    activeIndex >= 0 && activeIndex < CAREER_BOOK_ROLES.length - 1
      ? CAREER_BOOK_ROLES[activeIndex + 1]
      : null;

  const handleSelectRole = (id: string, scroll = true) => {
    setActiveRoleId(id);
    if (readerMode === 'fullbook') {
      setReaderMode('single');
    }
    if (scroll) {
      setTimeout(() => {
        pageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    }
  };

  const proseSizeClass = largeText
    ? 'text-base sm:text-[17px] leading-relaxed sm:leading-loose'
    : 'text-sm sm:text-[15px] leading-relaxed';

  const renderRolePage = (role: CareerRoleEntry, showFooterPager: boolean) => {
    const isRead = readIds.includes(role.id);

    return (
      <article
        key={role.id}
        className="bg-[#fffdf9] dark:bg-slate-900 border border-amber-200/80 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm"
      >
        {/* Book Chapter Title Banner */}
        <div
          className="text-white p-5 sm:p-7 border-b border-white/10"
          style={{ backgroundColor: 'var(--theme-header)' }}
        >
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-amber-300 tabular-nums">
                <span>{`অধ্যায় পৃষ্ঠা ${role.chapterNo} / ${toBnDigits(CAREER_BOOK_ROLES.length)}`}</span>
                <span aria-hidden="true">·</span>
                <span className="font-sans text-slate-200">{role.chapterTitleBn}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight text-balance">
                {role.roleTitleBn}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300">
                {role.roleTitleEn} — {role.levelTagBn}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => toggleMarkRead(role.id)}
                className={`android-press min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition cursor-pointer ${
                  isRead
                    ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-200'
                    : 'bg-white/10 hover:bg-white/20 border-white/15 text-white'
                }`}
              >
                <BookmarkCheck className="w-4 h-4" />
                <span>{isRead ? 'পড়া সম্পন্ন হয়েছে' : 'পড়া শেষ চিহ্নিত করুন'}</span>
              </button>

              {showFooterPager && (
                <>
                  <button
                    type="button"
                    disabled={!prevRole}
                    onClick={() => prevRole && handleSelectRole(prevRole.id, false)}
                    className="android-press min-h-[40px] px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 disabled:bg-white/5 disabled:text-slate-300/80 disabled:border-white/10 disabled:cursor-not-allowed text-white text-xs font-bold flex items-center gap-1.5 border border-white/15 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>{lang === 'bn' ? 'আগের পদ' : 'Prev'}</span>
                  </button>
                  <button
                    type="button"
                    disabled={!nextRole}
                    onClick={() => nextRole && handleSelectRole(nextRole.id, false)}
                    className="android-press min-h-[40px] px-3.5 py-2 rounded-xl bg-white text-slate-900 hover:bg-slate-100 disabled:bg-white/15 disabled:text-slate-200 disabled:shadow-none disabled:cursor-not-allowed text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer"
                  >
                    <span>{lang === 'bn' ? 'পরের পদ' : 'Next'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Reporting & Career Promotion Ladder */}
          <div className="mt-4 pt-3.5 border-t border-white/15 grid grid-cols-1 lg:grid-cols-2 gap-3 text-xs">
            <div className="flex items-start gap-2">
              <UserCheck className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" />
              <div>
                <span className="text-slate-300 font-medium">কার অধীনে কাজ করেন: </span>
                <span className="font-bold text-sky-200">{role.reportingToBn}</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
              <div>
                <span className="text-slate-300 font-medium">প্রমোশন সিঁড়ি: </span>
                <span className="font-bold text-emerald-200">{role.promotionPathBn}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Book Prose Body */}
        <div className="p-5 sm:p-8 divide-y divide-amber-200/70 dark:divide-slate-800 space-y-7">
          {/* 1. Role Overview */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 flex items-center justify-center shrink-0">
                <BookOpen className="w-4 h-4" />
              </div>
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                ১. এই পদের বিস্তারিত পরিচয় ও কারখানায় গুরুত্ব
              </h3>
            </div>
            <div className={`text-slate-800 dark:text-slate-200 max-w-4xl ${proseSizeClass}`}>
              {renderMultilineRichText(role.overviewBn)}
            </div>
          </div>

          {/* 2. Daily Work & Routine */}
          <div className="pt-7 space-y-3.5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                ২. সকাল থেকে ছুটি পর্যন্ত প্রতিদিন কী কী কাজ করতে হয়?
              </h3>
            </div>
            <ol className="space-y-3.5 max-w-4xl">
              {role.dailyDutiesBn.map((duty, i) => (
                <li key={i} className={`flex items-start gap-3 text-slate-800 dark:text-slate-200 ${proseSizeClass}`}>
                  <span className="w-6 h-6 rounded-full bg-slate-900 dark:bg-indigo-600 text-white font-mono text-xs font-bold tabular-nums flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <div className="flex-1">{renderMultilineRichText(duty)}</div>
                </li>
              ))}
            </ol>
          </div>

          {/* 3. Deep Learning Curriculum */}
          <div className="pt-7 space-y-3.5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
                <GraduationCap className="w-4 h-4" />
              </div>
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                ৩. এই পদে দক্ষ হতে বা প্রমোশন পেতে কী কী শিখতে হয়?
              </h3>
            </div>
            <ul className="space-y-3.5 max-w-4xl">
              {role.whatToLearnBn.map((skill, i) => (
                <li key={i} className={`flex items-start gap-2.5 text-slate-800 dark:text-slate-200 ${proseSizeClass}`}>
                  <Award className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1" />
                  <div className="flex-1">{renderMultilineRichText(skill)}</div>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Practical Textbook Formulas & Hands-On Guide */}
          <div className="pt-7 space-y-3.5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 flex items-center justify-center shrink-0">
                <Calculator className="w-4 h-4" />
              </div>
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                {`৪. ${role.practicalLessonBn.title}`}
              </h3>
            </div>
            <div className="bg-sky-50/70 dark:bg-sky-950/25 border border-sky-200/80 dark:border-sky-900/60 rounded-xl p-4 sm:p-5 space-y-3 max-w-4xl">
              {role.practicalLessonBn.points.map((pt, i) => (
                <div
                  key={i}
                  className={`text-slate-800 dark:text-slate-200 ${
                    i > 0 ? 'pt-3 border-t border-sky-200/60 dark:border-sky-900/50' : ''
                  } ${proseSizeClass}`}
                >
                  {renderMultilineRichText(pt)}
                </div>
              ))}
            </div>
          </div>

          {/* 5. Rules & Reasons ("নিয়ম ও কারণ") */}
          <div className="pt-7 space-y-3.5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 flex items-center justify-center shrink-0">
                <ShieldAlert className="w-4 h-4" />
              </div>
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                ৫. কাজের কঠোর নিয়ম-কানুন এবং পেছনের কারণ
              </h3>
            </div>

            <div className="space-y-3 max-w-4xl">
              {role.rulesAndReasonsBn.map((item, i) => (
                <div
                  key={i}
                  className="bg-rose-50/60 dark:bg-rose-950/25 border border-rose-200/80 dark:border-rose-900/60 rounded-xl p-4 space-y-1.5"
                >
                  <div className={`font-bold text-slate-900 dark:text-white ${proseSizeClass}`}>
                    {`নিয়ম ${i + 1}: `}
                    {renderInlineRichText(item.rule)}
                  </div>
                  <div className={`text-rose-900 dark:text-rose-200 ${proseSizeClass}`}>
                    {renderInlineRichText(item.reason)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 6. Common Floor Mistakes & Fixes */}
          {role.commonMistakesBn.length > 0 && (
            <div className="pt-7 space-y-3.5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-300 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                  ৬. কর্মক্ষেত্রে সচরাচর যেসব ভুল হয় এবং সঠিক সমাধান
                </h3>
              </div>
              <div className="space-y-3 max-w-4xl">
                {role.commonMistakesBn.map((item, i) => (
                  <div
                    key={i}
                    className="bg-orange-50/60 dark:bg-orange-950/20 border border-orange-200/80 dark:border-orange-900/50 rounded-xl p-4 space-y-1.5"
                  >
                    <div className={`font-semibold text-slate-900 dark:text-slate-100 ${proseSizeClass}`}>
                      <span className="font-bold text-orange-800 dark:text-orange-300">ভুল: </span>
                      {renderInlineRichText(item.mistake)}
                    </div>
                    <div className={`text-slate-700 dark:text-slate-300 ${proseSizeClass}`}>
                      <span className="font-bold text-emerald-700 dark:text-emerald-400">সমাধান: </span>
                      {renderInlineRichText(item.fix)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 7. Structured Interview Preparation System (Key Responsibilities + 6 Q&As + Board Advice) */}
          {(role.interviewGuide || role.interviewTipsBn.length > 0) && (
            <div className="pt-7 space-y-5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-violet-100 dark:bg-violet-950 text-violet-700 dark:text-violet-300 flex items-center justify-center shrink-0">
                  <HelpCircle className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                    ৭. ইন্টারভিউ প্রস্তুতি: মূল দায়িত্বসমূহ, প্রশ্নোত্তর ও বোর্ড পরামর্শ
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    চাকরির ইন্টারভিউ বোর্ড ও প্রমোশন ভাইভার পূর্ণাঙ্গ প্রস্তুতি গাইড
                  </p>
                </div>
              </div>

              {role.interviewGuide ? (
                <div className="space-y-5 max-w-4xl">
                  {/* Part A: Key Responsibilities */}
                  <div className="bg-violet-50/60 dark:bg-violet-950/25 border border-violet-200/80 dark:border-violet-900/60 rounded-2xl p-4 sm:p-5 space-y-3.5">
                    <div className="space-y-1">
                      <h4 className="text-sm sm:text-[15px] font-extrabold text-violet-950 dark:text-violet-200">
                        ১. মূল দায়িত্বসমূহ (Key Responsibilities)
                      </h4>
                      <p className="text-xs sm:text-sm text-violet-900/80 dark:text-violet-200/80">
                        ইন্টারভিউ বোর্ডে আপনার কাজের পরিধি সম্পর্কে জানতে চাইলে সংক্ষেপে এই বিষয়গুলো বলতে পারেন:
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {role.interviewGuide.keyResponsibilities.map((item, idx) => (
                        <div
                          key={idx}
                          className="bg-white dark:bg-slate-900/90 border border-violet-200/70 dark:border-violet-900/50 rounded-xl p-3.5 space-y-1 shadow-2xs"
                        >
                          <div className="flex items-start gap-2">
                            <span className="w-5 h-5 rounded-md bg-violet-600 text-white font-mono text-[11px] font-bold tabular-nums flex items-center justify-center shrink-0 mt-0.5">
                              {idx + 1}
                            </span>
                            <div className={`font-extrabold text-slate-900 dark:text-white ${proseSizeClass}`}>
                              {item.title}
                            </div>
                          </div>
                          <div className={`pl-7 text-slate-700 dark:text-slate-300 ${proseSizeClass}`}>
                            {renderInlineRichText(item.detail)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Part B: 6 Interview Questions & Answers */}
                  <div className="space-y-3">
                    <h4 className="text-sm sm:text-[15px] font-extrabold text-slate-900 dark:text-white">
                      ২. ইন্টারভিউতে সচরাচর যে প্রশ্নগুলো করা হয়
                    </h4>

                    <div className="space-y-3">
                      {role.interviewGuide.questions.map((qa, i) => (
                        <div
                          key={i}
                          className="bg-slate-50/90 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl p-4 space-y-2"
                        >
                          <div className={`font-extrabold text-slate-900 dark:text-white ${proseSizeClass}`}>
                            <span className="text-violet-700 dark:text-violet-300">
                              {`প্রশ্ন ${i + 1}: `}
                            </span>
                            {qa.question}
                          </div>
                          <div className={`text-slate-700 dark:text-slate-200 leading-relaxed ${proseSizeClass}`}>
                            <span className="font-extrabold text-emerald-700 dark:text-emerald-400">
                              {'উত্তর: '}
                            </span>
                            {renderInlineRichText(qa.answer)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Part C: Interview Board Tip */}
                  <div className="bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 rounded-xl p-4 sm:p-5 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <div className={`text-emerald-950 dark:text-emerald-100 ${proseSizeClass}`}>
                      <span className="font-extrabold text-emerald-800 dark:text-emerald-300">
                        {'পরামর্শ: '}
                      </span>
                      {renderInlineRichText(role.interviewGuide.boardAdvice)}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5 max-w-4xl">
                  {role.interviewTipsBn.map((qa, i) => (
                    <div
                      key={i}
                      className={`bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl p-4 text-slate-800 dark:text-slate-200 ${proseSizeClass}`}
                    >
                      {renderMultilineRichText(qa)}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 8. Pro Mentor Advice */}
          <div className="pt-7">
            <div className="bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 rounded-xl p-4 sm:p-5 flex items-start gap-3 max-w-4xl">
              <Sparkles className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="text-sm font-extrabold text-amber-950 dark:text-amber-200">
                  ৮. বড় পদে ওঠার অভিজ্ঞ পরামর্শ
                </h4>
                <p className={`text-amber-950/90 dark:text-amber-100/90 ${proseSizeClass}`}>
                  {renderInlineRichText(role.proAdviceBn)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Book Page Turners */}
        {showFooterPager && (
          <div className="px-5 py-4 bg-amber-50/50 dark:bg-slate-800/50 border-t border-amber-200/70 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={!prevRole}
              onClick={() => {
                if (prevRole) handleSelectRole(prevRole.id, true);
              }}
              className="android-press min-h-[44px] px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 disabled:bg-slate-100 dark:disabled:bg-slate-800/80 disabled:text-slate-500 dark:disabled:text-slate-300 disabled:border-slate-200 dark:disabled:border-slate-700 disabled:cursor-not-allowed text-xs font-bold flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="truncate max-w-[140px] sm:max-w-xs">
                {prevRole ? `${prevRole.chapterNo}. ${prevRole.roleTitleBn}` : 'শুরু'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => toggleMarkRead(role.id)}
              className={`android-press min-h-[44px] px-4 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                isRead
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
              }`}
            >
              <BookmarkCheck className="w-4 h-4" />
              <span>{isRead ? 'পড়া সম্পন্ন' : 'পড়া শেষ লিখুন'}</span>
            </button>

            <button
              type="button"
              disabled={!nextRole}
              onClick={() => {
                if (nextRole) handleSelectRole(nextRole.id, true);
              }}
              className="android-press min-h-[44px] px-4 py-2 rounded-xl bg-slate-900 dark:bg-indigo-600 text-white disabled:bg-slate-100 dark:disabled:bg-slate-800/80 disabled:border disabled:border-slate-200 dark:disabled:border-slate-700 disabled:text-slate-500 dark:disabled:text-slate-300 disabled:cursor-not-allowed text-xs font-bold flex items-center gap-2 cursor-pointer"
            >
              <span className="truncate max-w-[140px] sm:max-w-xs">
                {nextRole ? `${nextRole.chapterNo}. ${nextRole.roleTitleBn}` : 'সমাপ্ত'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </article>
    );
  };

  return (
    <div className="space-y-5">
      {/* 1. Book Cover & Reader Controls */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div
              className="w-12 h-12 rounded-2xl text-white flex items-center justify-center shrink-0 shadow-sm"
              style={{ backgroundColor: 'var(--theme-accent)' }}
            >
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {lang === 'bn'
                  ? `বিস্তারিত গার্মেন্টস ও টেক্সটাইল পাঠ্যবই · ৮ অধ্যায়ে ${toBnDigits(CAREER_BOOK_ROLES.length)}টি পদ · পড়া সম্পন্ন ${toBnDigits(readIds.length)}/${toBnDigits(CAREER_BOOK_ROLES.length)}`
                  : `Detailed Garments Career Textbook · 8 Chapters · ${CAREER_BOOK_ROLES.length} Roles · Completed ${readIds.length}/${CAREER_BOOK_ROLES.length}`}
              </p>
              <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-0.5 text-balance">
                {lang === 'bn'
                  ? 'কার কোন পদ, কী কাজ, কী শিখতে হবে, সূত্র ও নিয়ম-কারণ বই'
                  : 'Garments Designations, Duties, Formulas, Rules & Viva Handbook'}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-2xl leading-relaxed">
                {lang === 'bn'
                  ? 'প্রতিটি পদের সকাল-সন্ধ্যা কাজের রুটিন, অঙ্ক-সূত্র (SMV, AQL, 4-Point, GSM, শ্রিঙ্কেজ), কাজের নিয়ম-কারণ ও প্রতিটি পদের পূর্ণাঙ্গ ইন্টারভিউ প্রস্তুতি (মূল দায়িত্ব, ৬টি প্রশ্নোত্তর ও বোর্ড পরামর্শ) পড়ুন।'
                  : 'Complete textbook per rank: daily routines, hands-on floor formulas, strict rules, and full interview prep (Key Responsibilities, 6 Q&As & board advice).'}
              </p>
            </div>
          </div>

          {/* Book Reader Controls */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setLargeText((prev) => !prev)}
              className={`android-press min-h-[42px] px-3.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                largeText
                  ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-400 text-amber-800 dark:text-amber-200'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
              }`}
            >
              <Type className="w-3.5 h-3.5" />
              <span>{largeText ? 'স্বাভাবিক অক্ষর' : 'বড় অক্ষরে পড়ুন'}</span>
            </button>

            <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
              <button
                type="button"
                onClick={() => setReaderMode('single')}
                className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                  readerMode === 'single'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                ১ পদ করে পড়ুন
              </button>
              <button
                type="button"
                onClick={() => setReaderMode('fullbook')}
                className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                  readerMode === 'fullbook'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                পুরো বই একসাথে
              </button>
            </div>
          </div>
        </div>

        {/* Search & Chapter Filter */}
        <div className="flex flex-col gap-3 pt-1">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                lang === 'bn'
                  ? 'পদ, সূত্র বা প্রশ্ন খুঁজুন: ক্লিনার, সুইপার, লোডার, ইনপুট, স্পট, ETP, ড্রাইভার, SMV, AQL, ফায়ার...'
                  : 'Search rank, formula or question: Cleaner, Sweeper, Loader, Input, Spot, ETP, Driver, SMV, AQL...'
              }
              className="w-full min-h-[44px] pl-10 pr-10 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* 8 Chapter Filter Strip */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {CAREER_CHAPTERS.map((chap) => {
              const active = selectedChapter === chap.id;
              return (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => setSelectedChapter(chap.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap border transition cursor-pointer flex items-center gap-1.5 ${
                    active
                      ? 'bg-slate-900 dark:bg-indigo-600 text-white border-slate-900 dark:border-indigo-500 shadow-xs'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-700'
                  }`}
                >
                  <span className="font-mono opacity-80">{chap.no}</span>
                  <span>·</span>
                  <span>{lang === 'bn' ? chap.bn : chap.en}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Collapsible Book Table of Contents Grid */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xs space-y-3">
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <h2 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
              {lang === 'bn'
                ? `সূচিপত্র (${filteredRoles.length}টি পদবি — ট্যাপ করে অধ্যায় খুলুন)`
                : `Book Table of Contents (${filteredRoles.length} Roles)`}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setShowToc((prev) => !prev)}
            className="min-h-[34px] px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1 cursor-pointer"
          >
            <span>{showToc ? 'সূচিপত্র লুকান' : 'সূচিপত্র দেখুন'}</span>
            {showToc ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        {showToc && (
          <>
            {filteredRoles.length === 0 ? (
              <div className="py-10 text-center space-y-3">
                <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                  এই নামে কোনো পদ বা সূত্র খুঁজে পাওয়া যায়নি।
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedChapter('all');
                    setSearchQuery('');
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-indigo-600 text-white text-xs font-bold cursor-pointer"
                >
                  সব {toBnDigits(CAREER_BOOK_ROLES.length)}টি পদ দেখুন
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {filteredRoles.map((role) => {
                  const isSelected = readerMode === 'single' && activeRole.id === role.id;
                  const isRead = readIds.includes(role.id);
                  return (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => handleSelectRole(role.id, true)}
                      className={`android-press text-left p-3 rounded-xl border transition flex items-start gap-2.5 cursor-pointer ${
                        isSelected
                          ? 'bg-indigo-50/80 dark:bg-indigo-950/50 border-indigo-500 ring-2 ring-indigo-500/20'
                          : 'bg-slate-50/70 dark:bg-slate-800/40 hover:bg-white dark:hover:bg-slate-800 border-slate-200/80 dark:border-slate-800'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-lg font-mono text-xs font-extrabold tabular-nums flex items-center justify-center shrink-0 mt-0.5 ${
                          isSelected
                            ? 'bg-indigo-600 text-white'
                            : isRead
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-200/80 dark:bg-slate-700 text-slate-700 dark:text-slate-200'
                        }`}
                      >
                        {role.chapterNo}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-extrabold text-slate-900 dark:text-slate-100 leading-snug">
                          {role.roleTitleBn}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                          {role.levelTagBn}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </>
        )}
      </section>

      {/* 3. Book Reader Area */}
      <div ref={pageRef} className="scroll-mt-16 space-y-6">
        {readerMode === 'single' ? (
          renderRolePage(activeRole, true)
        ) : filteredRoles.length > 0 ? (
          filteredRoles.map((role) => renderRolePage(role, false))
        ) : null}
      </div>
    </div>
  );
};
