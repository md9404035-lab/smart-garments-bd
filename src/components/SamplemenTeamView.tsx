import React, { useState, useRef } from 'react';
import { ProductionLogEntry, Sample, Sampleman } from '../types/sample';
import { Language } from '../utils/translations';
import { TeamProfileCommentModal, loadLocalTeamComments } from './TeamProfileCommentModal';
import {
  computeSamplemanStats,
  getCurrentMonthIso,
  getTodayIso,
} from '../data/initialProductionLogs';
import { SamplemanProductionBoard } from './SamplemanProductionBoard';
import { SamplemanProductionModal } from './SamplemanProductionModal';
import {
  Users,
  Phone,
  Edit3,
  Trash2,
  Plus,
  Camera,
  X,
  Save,
  CheckCircle2,
  RotateCcw,
  MessageSquare,
  Crown,
  ArrowUp,
  ArrowDown,
  LayoutGrid,
  ListOrdered,
  ShieldCheck,
  BarChart3,
  ClipboardList,
} from 'lucide-react';

export type TeamOrderFilterMode = 'All' | 'Active' | 'Sewing' | 'Delivered';

interface SamplemenTeamViewProps {
  teamMembers: Sampleman[];
  samples: Sample[];
  lang: Language;
  onAddMember: (member: Sampleman) => void;
  onUpdateMember: (member: Sampleman, previousName?: string) => void;
  onDeleteMember: (id: string) => void;
  onMoveMember?: (id: string, direction: 'up' | 'down') => void;
  onResetTeam?: () => void;
  onOpenNewSample?: () => void;
  onAssignWorkToMember?: (memberName: string) => void;
  onFilterBySampleman: (samplemanName: string, filterMode?: TeamOrderFilterMode) => void;
  onViewFloorByStatus?: (filterMode: 'Active' | 'Delivered' | 'All') => void;
  onToast?: (msg: string) => void;
  productionLogs?: ProductionLogEntry[];
  onAddProductionLog?: (entry: ProductionLogEntry) => void;
  onDeleteProductionLog?: (id: string) => void;
}

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

function formatSerial(num: number, lang: Language): string {
  const padded = String(num).padStart(2, '0');
  if (lang !== 'bn') return `#${padded}`;
  return (
    '#' +
    padded
      .split('')
      .map((ch) => BN_DIGITS[Number(ch)] ?? ch)
      .join('')
  );
}

function toBnNumber(num: number, lang: Language): string {
  if (lang !== 'bn') return String(num);
  return String(num)
    .split('')
    .map((ch) => BN_DIGITS[Number(ch)] ?? ch)
    .join('');
}

function compressImageToDataUrl(file: File, maxSize = 240, quality = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const targetW = Math.max(1, Math.round(img.width * scale));
        const targetH = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, targetW, targetH);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export const SamplemenTeamView: React.FC<SamplemenTeamViewProps> = ({
  teamMembers,
  samples,
  lang,
  onAddMember,
  onUpdateMember,
  onDeleteMember,
  onMoveMember,
  onResetTeam,
  onOpenNewSample,
  onAssignWorkToMember,
  onFilterBySampleman,
  onViewFloorByStatus,
  onToast,
  productionLogs = [],
  onAddProductionLog,
  onDeleteProductionLog,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<Sampleman | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmResetTeam, setConfirmResetTeam] = useState(false);
  const [commentMember, setCommentMember] = useState<Sampleman | null>(null);
  const [prodStatsMember, setProdStatsMember] = useState<Sampleman | null>(null);
  const [localCommentRefresh, setLocalCommentRefresh] = useState(0);
  const [viewMode, setViewMode] = useState<'cards' | 'serial-table'>('cards');

  const todayIso = getTodayIso();
  const currentMonthIso = getCurrentMonthIso();

  // Modal Form State
  const [nameInput, setNameInput] = useState('');
  const [titleInput, setTitleInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [experienceInput, setExperienceInput] = useState(5);
  const [dailyTargetInput, setDailyTargetInput] = useState(10);
  const [monthlyTargetInput, setMonthlyTargetInput] = useState(250);
  const [specialtyInput, setSpecialtyInput] = useState('');
  const [machinesInput, setMachinesInput] = useState('');
  const [photoUrlInput, setPhotoUrlInput] = useState('');
  const [isAdminInput, setIsAdminInput] = useState(false);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [isProcessingPhoto, setIsProcessingPhoto] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const localCommentsList = loadLocalTeamComments();
  const getMemberCommentCount = (memberId: string) => {
    void localCommentRefresh;
    return localCommentsList.filter((c) => c.memberId === memberId).length;
  };

  const matchesMemberSample = (sampleSampleman: string, memberName: string) => {
    const sampleLower = sampleSampleman.toLowerCase();
    const memberLower = memberName.toLowerCase();
    const firstToken = memberLower.split(/[\s(]+/)[0];
    return (
      sampleLower === memberLower ||
      sampleLower.includes(memberLower) ||
      (firstToken.length >= 2 && sampleLower.includes(firstToken))
    );
  };

  const getMemberActiveCount = (memberName: string) =>
    samples.filter(
      (s) =>
        s.status !== 'Delivered' &&
        s.status !== 'Rejected' &&
        matchesMemberSample(s.sampleman, memberName)
    ).length;

  // Floor & Team summary stats
  const totalMembersCount = teamMembers.length;
  const sectionAdmins = teamMembers.filter((m) => m.isAdmin);
  const avgExpYears =
    totalMembersCount > 0
      ? Math.round(
          teamMembers.reduce((sum, m) => sum + (Number(m.experienceYears) || 0), 0) /
            totalMembersCount
        )
      : 0;
  const activeSamplesCount = samples.filter(
    (s) => s.status !== 'Delivered' && s.status !== 'Rejected'
  ).length;
  const deliveredSamplesCount = samples.filter((s) => s.status === 'Delivered').length;
  const rejectedSamplesCount = samples.filter((s) => s.status === 'Rejected').length;

  const openAddModal = () => {
    setEditingMember(null);
    setNameInput('');
    setTitleInput(lang === 'bn' ? 'স্যাম্পলম্যান (Sampleman)' : 'Sample Master');
    setPhoneInput('+880 17');
    setExperienceInput(5);
    setDailyTargetInput(10);
    setMonthlyTargetInput(250);
    setSpecialtyInput('');
    setMachinesInput('Single Needle Lockstitch, 4-Thread Overlock');
    setPhotoUrlInput('');
    setIsAdminInput(false);
    setPhotoError(null);
    setIsModalOpen(true);
  };

  const openEditModal = (member: Sampleman) => {
    setEditingMember(member);
    setNameInput(member.name);
    setTitleInput(member.title);
    setPhoneInput(member.phone);
    setExperienceInput(member.experienceYears);
    setDailyTargetInput(member.dailyTargetPcs ?? 10);
    setMonthlyTargetInput(member.monthlyTargetPcs ?? 250);
    setSpecialtyInput(member.specialty);
    setMachinesInput(member.machines.join(', '));
    setPhotoUrlInput(member.photoUrl || '');
    setIsAdminInput(Boolean(member.isAdmin));
    setPhotoError(null);
    setIsModalOpen(true);
  };

  const handlePhotoFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setPhotoError(
        lang === 'bn' ? 'দয়া করে একটি ছবি ফাইল (JPG/PNG) নির্বাচন করুন।' : 'Please select an image file.'
      );
      return;
    }
    setPhotoError(null);
    setIsProcessingPhoto(true);
    try {
      const dataUrl = await compressImageToDataUrl(file, 260, 0.82);
      setPhotoUrlInput(dataUrl);
    } catch {
      setPhotoError(
        lang === 'bn' ? 'ছবিটি প্রসেস করা যায়নি, অন্য ছবি চেষ্টা করুন।' : 'Could not process image file.'
      );
    } finally {
      setIsProcessingPhoto(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSaveMember = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = nameInput.trim();
    if (!cleanName) return;

    const parsedMachines = machinesInput
      .split(',')
      .map((m) => m.trim())
      .filter(Boolean);

    const avatarInitial = cleanName.charAt(0).toUpperCase();
    const cleanPhoto = photoUrlInput.trim() || undefined;

    if (editingMember) {
      const updated: Sampleman = {
        ...editingMember,
        name: cleanName,
        title: titleInput.trim() || 'Sampleman',
        phone: phoneInput.trim() || 'N/A',
        experienceYears: Number(experienceInput) || 1,
        dailyTargetPcs: Math.max(1, Number(dailyTargetInput) || 10),
        monthlyTargetPcs: Math.max(10, Number(monthlyTargetInput) || 250),
        specialty: specialtyInput.trim() || 'General Garment Sampling',
        machines: parsedMachines.length > 0 ? parsedMachines : ['Single Needle Lockstitch'],
        avatarInitial,
        photoUrl: cleanPhoto,
        isAdmin: isAdminInput,
      };
      onUpdateMember(updated, editingMember.name);
    } else {
      const newMember: Sampleman = {
        id: `sm-${Date.now()}`,
        name: cleanName,
        title: titleInput.trim() || 'Sampleman',
        phone: phoneInput.trim() || '+880',
        experienceYears: Number(experienceInput) || 1,
        dailyTargetPcs: Math.max(1, Number(dailyTargetInput) || 10),
        monthlyTargetPcs: Math.max(10, Number(monthlyTargetInput) || 250),
        specialty: specialtyInput.trim() || 'General Garment Sampling',
        machines: parsedMachines.length > 0 ? parsedMachines : ['Single Needle Lockstitch'],
        avatarInitial,
        photoUrl: cleanPhoto,
        isAdmin: isAdminInput,
      };
      onAddMember(newMember);
    }
    setIsModalOpen(false);
  };

  const primarySectionAdmin = sectionAdmins[0] || teamMembers[0];

  return (
    <div className="space-y-6">
      {/* =========================================================================
          TOP CHAMBERS ("এডমিনের ঘর" + "টিম কতজন আছে ও সিরিয়াল")
      ========================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* CHAMBER 1: এডমিনের ঘর (Admin Chamber) — 6 cols */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 rounded-2xl border border-amber-300/90 dark:border-amber-700/70 overflow-hidden shadow-xs flex flex-col justify-between">
          {/* Colored Top Chamber Roof Bar */}
          <div className="h-2 w-full bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500" />

          <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-rose-600 text-white flex items-center justify-center shadow-sm shrink-0">
                  <Crown className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 leading-tight">
                      {lang === 'bn' ? 'এডমিনের ঘর (Admin Chamber)' : 'Admin Control Chamber'}
                    </h3>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                      <ShieldCheck className="w-3 h-3" />
                      <span>{lang === 'bn' ? 'সেকশন ইনচার্জ ঘর' : 'Admin Desk'}</span>
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {primarySectionAdmin
                      ? `${lang === 'bn' ? 'সেকশন ইনচার্জ:' : 'Section In-charge:'} ${primarySectionAdmin.name} · ${primarySectionAdmin.phone}`
                      : lang === 'bn'
                      ? 'স্যাম্পল সেকশন ফ্লোর কন্ট্রোল ও ডেলিভারি মনিটরিং'
                      : 'Sample section floor control & delivery monitoring'}
                  </p>
                </div>
              </div>
            </div>

            {/* Admin Chamber Mini Floor Metrics */}
            <div className="grid grid-cols-3 gap-2.5 text-center">
              <button
                type="button"
                onClick={() => onViewFloorByStatus?.('Active')}
                className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 border border-slate-200 dark:border-slate-700 transition"
              >
                <span className="text-lg font-black font-mono tabular-nums text-indigo-700 dark:text-indigo-400 block">
                  {toBnNumber(activeSamplesCount, lang)}
                </span>
                <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                  {lang === 'bn' ? 'চলতি কাজ' : 'Active'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onViewFloorByStatus?.('Delivered')}
                className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 border border-slate-200 dark:border-slate-700 transition"
              >
                <span className="text-lg font-black font-mono tabular-nums text-emerald-700 dark:text-emerald-400 block">
                  {toBnNumber(deliveredSamplesCount, lang)}
                </span>
                <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                  {lang === 'bn' ? 'ডেলিভারি' : 'Delivered'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onViewFloorByStatus?.('All')}
                className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 hover:bg-rose-50 dark:hover:bg-rose-950/50 border border-slate-200 dark:border-slate-700 transition"
              >
                <span className="text-lg font-black font-mono tabular-nums text-rose-700 dark:text-rose-400 block">
                  {toBnNumber(rejectedSamplesCount, lang)}
                </span>
                <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                  {lang === 'bn' ? 'রিজেক্ট' : 'Rejected'}
                </span>
              </button>
            </div>

            {/* Section Admins List & Quick Controls */}
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="text-slate-600 dark:text-slate-300">
                <span className="font-bold text-slate-800 dark:text-slate-100">
                  {lang === 'bn' ? 'ইনচার্জ/এডমিন:' : 'Admins:'}
                </span>{' '}
                {sectionAdmins.length > 0
                  ? sectionAdmins.map((a) => a.name.split('(')[0].trim()).join(', ')
                  : lang === 'bn'
                  ? 'এডিট থেকে মেম্বারকে এডমিন করুন'
                  : 'Mark any member as Admin'}
              </div>

              <div className="flex items-center gap-2">
                {onOpenNewSample && (
                  <button
                    type="button"
                    onClick={onOpenNewSample}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white font-semibold flex items-center gap-1 transition"
                  >
                    <Plus className="w-3.5 h-3.5 text-amber-400" />
                    <span>{lang === 'bn' ? 'নতুন স্যাম্পল' : 'New Sample'}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* CHAMBER 2: টিম কতজন আছে & সিরিয়াল কন্ট্রোল (Team Headcount Chamber) — 6 cols */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 rounded-2xl border border-cyan-300/80 dark:border-cyan-800/70 overflow-hidden shadow-xs flex flex-col justify-between">
          {/* Colored Top Chamber Roof Bar */}
          <div className="h-2 w-full bg-gradient-to-r from-cyan-500 via-indigo-500 to-violet-600" />

          <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 text-white flex items-center justify-center shadow-sm shrink-0">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 leading-tight">
                    {lang === 'bn'
                      ? 'স্যাম্পল সেকশন টিম ও সিরিয়াল রোস্টার'
                      : 'Sample Team Roster & Serial Order'}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {lang === 'bn'
                      ? 'প্রতিটি সদস্যের সিরিয়াল (#০১, #০২...), মোট জনবল, মোবাইল, ছবি ও কমেন্ট'
                      : 'Ordered serial numbers, live headcount, contacts & floor files'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={openAddModal}
                className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs flex items-center gap-1.5 transition shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>{lang === 'bn' ? 'নতুন মেম্বার যোগ' : 'Add Member'}</span>
              </button>
            </div>

            {/* Headcount Boxes: কতজন আছে */}
            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="p-2.5 rounded-xl bg-cyan-50/70 dark:bg-cyan-950/40 border border-cyan-200 dark:border-cyan-800/70">
                <span className="text-xl font-black font-mono tabular-nums text-cyan-700 dark:text-cyan-300 block">
                  {toBnNumber(totalMembersCount, lang)} {lang === 'bn' ? 'জন' : ''}
                </span>
                <span className="text-[11px] font-bold text-slate-700 dark:text-slate-200">
                  {lang === 'bn' ? 'মোট টিম আছে' : 'Total Members'}
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/70">
                <span className="text-xl font-black font-mono tabular-nums text-amber-700 dark:text-amber-300 block">
                  {toBnNumber(sectionAdmins.length, lang)} {lang === 'bn' ? 'জন' : ''}
                </span>
                <span className="text-[11px] font-bold text-slate-700 dark:text-slate-200">
                  {lang === 'bn' ? 'এডমিন / ইনচার্জ' : 'Admins / Leads'}
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/70">
                <span className="text-xl font-black font-mono tabular-nums text-indigo-700 dark:text-indigo-300 block">
                  {toBnNumber(avgExpYears, lang)} {lang === 'bn' ? 'বছর' : 'yrs'}
                </span>
                <span className="text-[11px] font-bold text-slate-700 dark:text-slate-200">
                  {lang === 'bn' ? 'গড় অভিজ্ঞতা' : 'Avg Experience'}
                </span>
              </div>
            </div>

            {/* View Switcher (Cards with Serial vs Serial Roster Table) */}
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-slate-500 dark:text-slate-400 font-medium">
                {lang === 'bn'
                  ? 'তীর (↑↓) বাটনে টিমের সিরিয়াল আগে-পরে করুন'
                  : 'Use ↑↓ arrows to reorder team serial'}
              </span>

              <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
                <button
                  type="button"
                  onClick={() => setViewMode('cards')}
                  className={`px-2.5 py-1 rounded-md font-semibold flex items-center gap-1 transition ${
                    viewMode === 'cards'
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>{lang === 'bn' ? 'কার্ড ভিউ' : 'Cards'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('serial-table')}
                  className={`px-2.5 py-1 rounded-md font-semibold flex items-center gap-1 transition ${
                    viewMode === 'serial-table'
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <ListOrdered className="w-3.5 h-3.5" />
                  <span>{lang === 'bn' ? 'সিরিয়াল তালিকা' : 'Serial List'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          TEAM PRODUCTION & PERFORMANCE BOARD (দৈনিক ও মাসিক প্রোডাকশন বোর্ড)
      ========================================================================== */}
      {onAddProductionLog && onDeleteProductionLog && (
        <SamplemanProductionBoard
          teamMembers={teamMembers}
          productionLogs={productionLogs}
          samples={samples}
          lang={lang}
          onAddLog={onAddProductionLog}
          onDeleteLog={onDeleteProductionLog}
          compactDefault={false}
        />
      )}

      {/* =========================================================================
          TEAM ROSTER: SERIAL TABLE OR FRAMED MEMBER CARDS
      ========================================================================== */}
      {teamMembers.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-10 text-center space-y-3">
          <Users className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto" />
          <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
            {lang === 'bn' ? 'টিমে কোনো সদস্য নেই' : 'No team members added yet'}
          </p>
          <button
            type="button"
            onClick={openAddModal}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold inline-flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>{lang === 'bn' ? 'টিম মেম্বার যোগ করুন' : 'Add Team Member'}</span>
          </button>
        </div>
      ) : viewMode === 'serial-table' ? (
        /* SERIAL ROSTER TABLE */
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {lang === 'bn'
                ? `টিম সিরিয়াল ও প্রোডাকশন তালিকা (মোট ${toBnNumber(totalMembersCount, lang)} জন)`
                : `Team Serial & Production Roster (${totalMembersCount} Members)`}
            </h4>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold border-b border-slate-200 dark:border-slate-700">
                <tr>
                  <th className="p-3.5">{lang === 'bn' ? 'সিরিয়াল' : 'Serial'}</th>
                  <th className="p-3.5">{lang === 'bn' ? 'নাম ও পদবী' : 'Name & Role'}</th>
                  <th className="p-3.5">{lang === 'bn' ? 'মোবাইল' : 'Phone'}</th>
                  <th className="p-3.5 text-right">{lang === 'bn' ? 'আজ (পিস)' : 'Daily'}</th>
                  <th className="p-3.5 text-right">{lang === 'bn' ? 'মাস (পিস)' : 'Monthly'}</th>
                  <th className="p-3.5 text-right">{lang === 'bn' ? 'QC পাস / গ্রেড' : 'QC & Grade'}</th>
                  <th className="p-3.5">{lang === 'bn' ? 'চলতি কাজ' : 'Active'}</th>
                  <th className="p-3.5">{lang === 'bn' ? 'সিরিয়াল পরিবর্তন' : 'Reorder'}</th>
                  <th className="p-3.5">{lang === 'bn' ? 'অ্যাকশন' : 'Actions'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300 font-medium">
                {teamMembers.map((sm, idx) => {
                  const activeJobs = getMemberActiveCount(sm.name);
                  const stats = computeSamplemanStats(
                    sm,
                    productionLogs,
                    samples,
                    todayIso,
                    currentMonthIso
                  );
                  return (
                    <tr key={sm.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/60">
                      <td className="p-3.5 font-mono font-black text-indigo-700 dark:text-indigo-400 whitespace-nowrap">
                        {formatSerial(idx + 1, lang)}
                      </td>
                      <td className="p-3.5">
                        <div className="flex items-center gap-2.5">
                          {sm.photoUrl ? (
                            <img
                              src={sm.photoUrl}
                              alt={sm.name}
                              referrerPolicy="no-referrer"
                              className="w-8 h-8 rounded-full object-cover border border-slate-300 dark:border-slate-700 shrink-0"
                            />
                          ) : (
                            <div className="w-8 h-8 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                              {sm.avatarInitial}
                            </div>
                          )}
                          <div>
                            <div className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                              <span>{sm.name}</span>
                              {sm.isAdmin && (
                                <Crown className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                              )}
                            </div>
                            <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                              {sm.title}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="p-3.5 font-mono whitespace-nowrap">
                        <a
                          href={`tel:${sm.phone.replace(/\s+/g, '')}`}
                          className="hover:text-indigo-600 dark:hover:text-indigo-400"
                        >
                          {sm.phone}
                        </a>
                      </td>
                      <td className="p-3.5 font-mono tabular-nums text-right whitespace-nowrap">
                        <span className="font-black text-indigo-700 dark:text-indigo-300">
                          {toBnNumber(stats.dailyPcs, lang)}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          {' '}
                          / {toBnNumber(stats.dailyTarget, lang)}
                        </span>
                      </td>
                      <td className="p-3.5 font-mono tabular-nums text-right whitespace-nowrap">
                        <span className="font-black text-emerald-700 dark:text-emerald-300">
                          {toBnNumber(stats.monthlyPcs, lang)}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          {' '}
                          / {toBnNumber(stats.monthlyTarget, lang)}
                        </span>
                      </td>
                      <td className="p-3.5 font-mono tabular-nums text-right whitespace-nowrap">
                        <span className="font-bold text-slate-800 dark:text-slate-200">
                          {toBnNumber(stats.qcPassRatePct, lang)}%
                        </span>{' '}
                        <span
                          className={`inline-block px-1.5 py-0.5 rounded text-[10px] font-black ${
                            stats.gradeTone === 'emerald'
                              ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                              : stats.gradeTone === 'indigo'
                              ? 'bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300'
                              : stats.gradeTone === 'amber'
                              ? 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {lang === 'bn' ? stats.gradeLabelBn : stats.gradeLabelEn}
                        </span>
                      </td>
                      <td className="p-3.5">
                        <button
                          type="button"
                          onClick={() => onFilterBySampleman(sm.name, 'All')}
                          className="font-mono font-bold text-indigo-600 dark:text-indigo-400 hover:underline whitespace-nowrap"
                        >
                          {toBnNumber(activeJobs, lang)} {lang === 'bn' ? 'টি কাজ' : 'jobs'}
                        </button>
                      </td>
                      <td className="p-3.5">
                        {onMoveMember && (
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() => onMoveMember(sm.id, 'up')}
                              aria-label="Move up"
                              className="p-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 disabled:bg-slate-100 dark:disabled:bg-slate-800/60 disabled:text-slate-400 dark:disabled:text-slate-500 disabled:cursor-not-allowed"
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={idx === teamMembers.length - 1}
                              onClick={() => onMoveMember(sm.id, 'down')}
                              aria-label="Move down"
                              className="p-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 disabled:bg-slate-100 dark:disabled:bg-slate-800/60 disabled:text-slate-400 dark:disabled:text-slate-500 disabled:cursor-not-allowed"
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </td>
                      <td className="p-3.5">
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setProdStatsMember(sm)}
                            className="px-2 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-bold text-[11px] flex items-center gap-1 whitespace-nowrap"
                            title={lang === 'bn' ? 'নিজস্ব হিসাব ও পারফরম্যান্স' : 'Personal Record'}
                          >
                            <ClipboardList className="w-3.5 h-3.5" />
                            <span>{lang === 'bn' ? 'হিসাব' : 'Record'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setCommentMember(sm)}
                            className="p-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800"
                            title={lang === 'bn' ? 'কমেন্ট ও ফাইল' : 'Comments'}
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => openEditModal(sm)}
                            className="p-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800"
                            title={lang === 'bn' ? 'এডিট' : 'Edit'}
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setConfirmDeleteId(confirmDeleteId === sm.id ? null : sm.id)
                            }
                            className="p-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800"
                            title={lang === 'bn' ? 'ডিলিট' : 'Delete'}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* FRAMED TEAM CARDS WITH SERIAL NUMBERS */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {teamMembers.map((sm, idx) => {
            const isConfirmingDelete = confirmDeleteId === sm.id;
            const activeJobs = getMemberActiveCount(sm.name);
            const stats = computeSamplemanStats(
              sm,
              productionLogs,
              samples,
              todayIso,
              currentMonthIso
            );

            return (
              <div
                key={sm.id}
                className={`bg-white dark:bg-slate-900 rounded-2xl border shadow-xs overflow-hidden flex flex-col justify-between hover:shadow-md transition ${
                  sm.isAdmin
                    ? 'border-amber-300 dark:border-amber-700/80'
                    : 'border-slate-200/80 dark:border-slate-800'
                }`}
              >
                {/* Top Serial & Role Strip ("ঘরের ডিজাইন") */}
                <div
                  className={`px-4 py-2 flex items-center justify-between gap-2 text-xs border-b ${
                    sm.isAdmin
                      ? 'bg-gradient-to-r from-amber-50 to-orange-50/70 dark:from-amber-950/60 dark:to-orange-950/40 border-amber-200 dark:border-amber-800/70'
                      : 'bg-slate-50 dark:bg-slate-800/80 border-slate-100 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-black text-xs px-2 py-0.5 rounded bg-indigo-600 text-white shadow-xs tabular-nums">
                      {lang === 'bn' ? `সিরিয়াল ${formatSerial(idx + 1, lang)}` : `Serial ${formatSerial(idx + 1, lang)}`}
                    </span>
                    {sm.isAdmin && (
                      <span className="inline-flex items-center gap-1 font-bold text-[11px] text-amber-800 dark:text-amber-300">
                        <Crown className="w-3.5 h-3.5 text-amber-500" />
                        <span>{lang === 'bn' ? 'এডমিন / ইনচার্জ' : 'Admin'}</span>
                      </span>
                    )}
                  </div>

                  {/* Serial Move Up/Down */}
                  {onMoveMember && (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => onMoveMember(sm.id, 'up')}
                        title={lang === 'bn' ? 'সিরিয়াল উপরে তুলুন' : 'Move up serial'}
                        className="p-1 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-950 disabled:bg-slate-100 dark:disabled:bg-slate-800/60 disabled:text-slate-400 dark:disabled:text-slate-500 disabled:cursor-not-allowed transition"
                      >
                        <ArrowUp className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === teamMembers.length - 1}
                        onClick={() => onMoveMember(sm.id, 'down')}
                        title={lang === 'bn' ? 'সিরিয়াল নিচে নামান' : 'Move down serial'}
                        className="p-1 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-950 disabled:bg-slate-100 dark:disabled:bg-slate-800/60 disabled:text-slate-400 dark:disabled:text-slate-500 disabled:cursor-not-allowed transition"
                      >
                        <ArrowDown className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Header with photo/avatar + Edit & Delete buttons */}
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div className="flex items-center gap-3 min-w-0">
                        {sm.photoUrl ? (
                          <img
                            src={sm.photoUrl}
                            alt={sm.name}
                            referrerPolicy="no-referrer"
                            className="w-14 h-14 rounded-full object-cover border-2 border-indigo-200 dark:border-indigo-700 shadow-xs shrink-0 bg-slate-100 dark:bg-slate-800"
                          />
                        ) : (
                          <div className="w-14 h-14 rounded-full bg-indigo-600 text-white font-bold text-xl flex items-center justify-center shadow-xs shrink-0">
                            {sm.avatarInitial}
                          </div>
                        )}
                        <div className="min-w-0">
                          <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm leading-snug truncate">
                            {sm.name}
                          </h4>
                          <span className="text-xs text-indigo-600 dark:text-indigo-400 font-medium block truncate">
                            {sm.title}
                          </span>
                          <div className="flex items-center gap-2 mt-1 text-[10px] font-mono">
                            <span className="font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                              {toBnNumber(sm.experienceYears, lang)}{' '}
                              {lang === 'bn' ? 'বছরের অভিজ্ঞতা' : 'yrs exp'}
                            </span>
                            <span className="font-bold text-emerald-700 dark:text-emerald-400">
                              {toBnNumber(activeJobs, lang)}{' '}
                              {lang === 'bn' ? 'টি কাজ' : 'active'}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => openEditModal(sm)}
                          className="p-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/70 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-800 transition"
                          title={lang === 'bn' ? 'প্রোফাইল ও ছবি এডিট করুন' : 'Edit member & photo'}
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(isConfirmingDelete ? null : sm.id)}
                          className="p-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 dark:hover:bg-rose-900/70 text-rose-700 dark:text-rose-300 border border-rose-200/80 dark:border-rose-800 transition"
                          title={lang === 'bn' ? 'সদস্য ডিলিট করুন' : 'Delete member'}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {isConfirmingDelete && (
                      <div className="mb-3 p-2.5 rounded-lg bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 flex items-center justify-between gap-2 text-xs">
                        <span className="text-rose-800 dark:text-rose-200 font-semibold">
                          {lang === 'bn' ? 'এই মেম্বার মুছবেন?' : 'Remove member?'}
                        </span>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-2 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-medium"
                          >
                            {lang === 'bn' ? 'না' : 'No'}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onDeleteMember(sm.id);
                              setConfirmDeleteId(null);
                            }}
                            className="px-2 py-0.5 rounded bg-rose-600 hover:bg-rose-700 text-white font-bold"
                          >
                            {lang === 'bn' ? 'হ্যাঁ, মুছুন' : 'Delete'}
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Per-Sampleman Daily & Monthly Production Scorecard */}
                    <div className="mb-3 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[11px] font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1">
                          <BarChart3 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                          <span>
                            {lang === 'bn' ? 'প্রোডাকশন ও পারফরম্যান্স' : 'Production & Rating'}
                          </span>
                        </span>
                        <span
                          className={`text-[10px] font-black font-mono px-1.5 py-0.5 rounded ${
                            stats.gradeTone === 'emerald'
                              ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                              : stats.gradeTone === 'indigo'
                              ? 'bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300'
                              : stats.gradeTone === 'amber'
                              ? 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {lang === 'bn' ? stats.gradeLabelBn : stats.gradeLabelEn}
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-1.5 text-center">
                        <div className="bg-white dark:bg-slate-900 rounded-lg p-1.5 border border-slate-200/70 dark:border-slate-700">
                          <span className="text-sm font-black font-mono tabular-nums text-indigo-700 dark:text-indigo-300 block">
                            {toBnNumber(stats.dailyPcs, lang)}
                          </span>
                          <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 block">
                            {lang === 'bn' ? `আজ (/${toBnNumber(stats.dailyTarget, lang)})` : `Today (/${stats.dailyTarget})`}
                          </span>
                        </div>

                        <div className="bg-white dark:bg-slate-900 rounded-lg p-1.5 border border-slate-200/70 dark:border-slate-700">
                          <span className="text-sm font-black font-mono tabular-nums text-emerald-700 dark:text-emerald-300 block">
                            {toBnNumber(stats.monthlyPcs, lang)}
                          </span>
                          <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 block">
                            {lang === 'bn' ? `মাসে (/${toBnNumber(stats.monthlyTarget, lang)})` : `Month (/${stats.monthlyTarget})`}
                          </span>
                        </div>

                        <div className="bg-white dark:bg-slate-900 rounded-lg p-1.5 border border-slate-200/70 dark:border-slate-700">
                          <span className="text-sm font-black font-mono tabular-nums text-amber-700 dark:text-amber-300 block">
                            {toBnNumber(stats.qcPassRatePct, lang)}%
                          </span>
                          <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 block">
                            {lang === 'bn' ? 'QC পাস' : 'QC Pass'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Specialty */}
                    <div className="text-xs text-slate-600 dark:text-slate-300 mb-3 bg-slate-50 dark:bg-slate-800/70 p-2.5 rounded-lg border border-slate-100 dark:border-slate-800">
                      <strong className="text-slate-800 dark:text-slate-200 block text-[11px] mb-0.5 uppercase tracking-wider">
                        {lang === 'bn' ? 'বিশেষ দক্ষতা:' : 'Specialty:'}
                      </strong>
                      <span className="leading-relaxed">{sm.specialty}</span>
                    </div>

                    {/* Machines */}
                    <div className="mb-4">
                      <span className="text-[11px] text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider block mb-1">
                        {lang === 'bn' ? 'অনুমোদিত মেশিন:' : 'Machines:'}
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {sm.machines.map((m, mIdx) => (
                          <span
                            key={mIdx}
                            className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded border border-slate-200/60 dark:border-slate-700 font-mono"
                          >
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    {/* Assign New Work with Buyer Selection */}
                    {onAssignWorkToMember && (
                      <button
                        type="button"
                        onClick={() => onAssignWorkToMember(sm.name)}
                        className="android-press w-full mb-2 py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center justify-between gap-2 transition cursor-pointer shadow-xs"
                      >
                        <span className="flex items-center gap-1.5">
                          <Plus className="w-3.5 h-3.5 text-amber-300" />
                          <span>
                            {lang === 'bn'
                              ? 'বায়ার সিলেক্ট করে কাজ দিন'
                              : 'Assign Work (Select Buyer)'}
                          </span>
                        </span>
                        <span className="text-[10px] font-mono text-indigo-100">
                          + {lang === 'bn' ? 'স্যাম্পল' : 'Assign'}
                        </span>
                      </button>
                    )}

                    {/* Personal Production Record & Scorecard Modal Trigger */}
                    <button
                      type="button"
                      onClick={() => setProdStatsMember(sm)}
                      className="w-full mb-2 py-2 px-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200 border border-emerald-200/80 dark:border-emerald-800 text-xs font-bold flex items-center justify-between gap-2 transition cursor-pointer"
                    >
                      <span className="flex items-center gap-1.5">
                        <ClipboardList className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span>
                          {lang === 'bn'
                            ? 'নিজস্ব প্রোডাকশন ও পারফরম্যান্স রেকর্ড'
                            : 'Personal Production Record'}
                        </span>
                      </span>
                      <span className="px-2 py-0.5 rounded bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-mono tabular-nums text-[10px]">
                        {toBnNumber(stats.monthlyPcs, lang)} {lang === 'bn' ? 'পিস' : 'pcs'}
                      </span>
                    </button>

                    {/* Comment & File/Photo Share Action */}
                    <button
                      type="button"
                      onClick={() => setCommentMember(sm)}
                      className="w-full mb-3 py-2 px-3 rounded-xl bg-blue-50 dark:bg-blue-950/50 hover:bg-blue-100 dark:hover:bg-blue-900/60 text-blue-800 dark:text-blue-200 border border-blue-200/80 dark:border-blue-800 text-xs font-bold flex items-center justify-between gap-2 transition"
                    >
                      <span className="flex items-center gap-1.5">
                        <MessageSquare className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                        <span>
                          {lang === 'bn' ? 'কমেন্ট, ফাইল ও ছবি পাঠান' : 'Comments, Photo & Files'}
                        </span>
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-mono text-[10px]">
                        {getMemberCommentCount(sm.id)}
                      </span>
                    </button>

                    {/* Action Footer: Mobile Number + View All Orders */}
                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                      <a
                        href={`tel:${sm.phone.replace(/\s+/g, '')}`}
                        className="text-[11px] text-slate-700 dark:text-slate-200 hover:text-indigo-700 dark:hover:text-indigo-300 font-mono font-semibold flex items-center gap-1.5 bg-slate-50 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 px-2.5 py-1.5 rounded-lg border border-slate-200/80 dark:border-slate-700 transition truncate"
                        title={lang === 'bn' ? 'কল করতে ক্লিক করুন' : 'Tap to call'}
                      >
                        <Phone className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        <span className="truncate">{sm.phone}</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => onFilterBySampleman(sm.name, 'All')}
                        className="text-xs font-bold text-indigo-600 dark:text-indigo-300 hover:text-indigo-800 dark:hover:text-indigo-200 bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 px-3 py-1.5 rounded-lg transition whitespace-nowrap shrink-0"
                      >
                        {lang === 'bn' ? 'সব কাজ ➔' : 'All Orders ➔'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Optional Reset Default Team */}
      {onResetTeam && (
        <div className="flex justify-end">
          {confirmResetTeam ? (
            <div className="flex items-center gap-2 bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 px-3 py-1.5 rounded-xl text-xs">
              <span className="text-rose-800 dark:text-rose-200 font-semibold">
                {lang === 'bn' ? 'ডিফল্ট টিম লিস্টে ফিরবেন?' : 'Reset team to defaults?'}
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetTeam();
                  setConfirmResetTeam(false);
                }}
                className="px-2.5 py-0.5 bg-rose-600 text-white rounded font-bold"
              >
                {lang === 'bn' ? 'হ্যাঁ' : 'Yes'}
              </button>
              <button
                type="button"
                onClick={() => setConfirmResetTeam(false)}
                className="px-2.5 py-0.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded"
              >
                {lang === 'bn' ? 'না' : 'No'}
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmResetTeam(true)}
              className="text-xs text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 flex items-center gap-1 transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'ডিফল্ট টিম রিসেট' : 'Reset Default Team'}</span>
            </button>
          )}
        </div>
      )}

      {/* Add / Edit Team Member Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-2xl max-w-lg w-full overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-150">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-900 text-white">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                  <Users className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-bold leading-tight">
                    {editingMember
                      ? lang === 'bn'
                        ? 'টিম মেম্বার এডিট করুন'
                        : 'Edit Team Member'
                      : lang === 'bn'
                      ? 'নতুন টিম মেম্বার যোগ করুন'
                      : 'Add New Team Member'}
                  </h3>
                  <p className="text-[11px] text-slate-300">
                    {lang === 'bn'
                      ? 'নাম, ছবি, মোবাইল নাম্বার, এডমিন রোল ও কাজের বিবরণ সেভ করুন'
                      : 'Save name, photo, mobile number, admin role & skills'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveMember} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              {/* Photo Upload + Preview */}
              <div className="flex flex-col sm:flex-row items-center gap-4 bg-slate-50 dark:bg-slate-800/80 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                <div className="relative shrink-0">
                  {photoUrlInput ? (
                    <img
                      src={photoUrlInput}
                      alt={nameInput || 'Member'}
                      className="w-20 h-20 rounded-full object-cover border-2 border-indigo-500 shadow-sm bg-white"
                    />
                  ) : (
                    <div className="w-20 h-20 rounded-full bg-indigo-600 text-white text-2xl font-bold flex items-center justify-center border-2 border-indigo-200">
                      {(nameInput.trim() || 'S').charAt(0).toUpperCase()}
                    </div>
                  )}
                </div>

                <div className="flex-1 w-full space-y-2">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200">
                    {lang === 'bn' ? 'প্রোফাইল ছবি (Photo):' : 'Profile Photo:'}
                  </label>
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoFileChange}
                      className="hidden"
                    />
                    <button
                      type="button"
                      disabled={isProcessingPhoto}
                      onClick={() => fileInputRef.current?.click()}
                      className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg flex items-center gap-1.5 transition"
                    >
                      <Camera className="w-3.5 h-3.5" />
                      <span>
                        {isProcessingPhoto
                          ? lang === 'bn'
                            ? 'লোড হচ্ছে...'
                            : 'Processing...'
                          : lang === 'bn'
                          ? 'গ্যালারি থেকে ছবি দিন'
                          : 'Upload Photo'}
                      </span>
                    </button>

                    {photoUrlInput && (
                      <button
                        type="button"
                        onClick={() => setPhotoUrlInput('')}
                        className="px-2.5 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-semibold rounded-lg"
                      >
                        {lang === 'bn' ? 'ছবি মুছুন' : 'Remove'}
                      </button>
                    )}
                  </div>
                  <input
                    type="url"
                    value={photoUrlInput.startsWith('data:') ? '' : photoUrlInput}
                    onChange={(e) => setPhotoUrlInput(e.target.value)}
                    placeholder={
                      lang === 'bn'
                        ? 'অথবা ছবির URL লিংক পেস্ট করুন (ঐচ্ছিক)'
                        : 'Or paste image URL (optional)'
                    }
                    className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-[11px] text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  {photoError && <p className="text-[11px] text-rose-600 font-semibold">{photoError}</p>}
                </div>
              </div>

              {/* Name & Mobile Number */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {lang === 'bn' ? 'পুরো নাম *' : 'Full Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder={lang === 'bn' ? 'যেমন: রফিক মোল্লা (Rafiq)' : 'e.g. Rafiq Mollah'}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {lang === 'bn' ? 'মোবাইল নাম্বার *' : 'Mobile Number *'}
                  </label>
                  <input
                    type="tel"
                    required
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value)}
                    placeholder="+880 17XX-XXXXXX"
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-xs font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              {/* Title & Experience */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {lang === 'bn' ? 'পদবী / রোল' : 'Title / Role'}
                  </label>
                  <input
                    type="text"
                    value={titleInput}
                    onChange={(e) => setTitleInput(e.target.value)}
                    placeholder="Senior Sample Master"
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {lang === 'bn' ? 'অভিজ্ঞতা (বছর)' : 'Exp (Years)'}
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={60}
                    value={experienceInput}
                    onChange={(e) => setExperienceInput(Number(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-xs font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              {/* Daily & Monthly Production Targets */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {lang === 'bn' ? 'দৈনিক টার্গেট (পিস/দিন)' : 'Daily Target (Pcs/Day)'}
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={200}
                    value={dailyTargetInput}
                    onChange={(e) => setDailyTargetInput(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-xs font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {lang === 'bn' ? 'মাসিক টার্গেট (পিস/মাস)' : 'Monthly Target (Pcs/Month)'}
                  </label>
                  <input
                    type="number"
                    min={10}
                    max={5000}
                    value={monthlyTargetInput}
                    onChange={(e) => setMonthlyTargetInput(Math.max(10, Number(e.target.value) || 10))}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-xs font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              {/* Section Admin Role Toggle */}
              <label className="flex items-center gap-2.5 p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 cursor-pointer text-xs">
                <input
                  type="checkbox"
                  checked={isAdminInput}
                  onChange={(e) => setIsAdminInput(e.target.checked)}
                  className="rounded accent-amber-600"
                />
                <Crown className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                <span className="font-bold text-amber-950 dark:text-amber-200">
                  {lang === 'bn'
                    ? 'এই সদস্যকে "এডমিনের ঘরে" সেকশন ইনচার্জ / এডমিন হিসেবে রাখুন'
                    : 'Designate as Section Admin / Incharge'}
                </span>
              </label>

              {/* Specialty */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {lang === 'bn' ? 'বিশেষ দক্ষতা (Specialty)' : 'Specialty'}
                </label>
                <input
                  type="text"
                  value={specialtyInput}
                  onChange={(e) => setSpecialtyInput(e.target.value)}
                  placeholder={
                    lang === 'bn'
                      ? 'যেমন: টি-শার্ট, পোলো শার্ট, ডেনিম ও প্যাটার্ন কাটিং'
                      : 'e.g. Polo Shirts, Knitwear & Tailored Collars'
                  }
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* Machines */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {lang === 'bn'
                    ? 'মেশিনসমূহ (কমা দিয়ে আলাদা লিখুন)'
                    : 'Machines (comma-separated)'}
                </label>
                <input
                  type="text"
                  value={machinesInput}
                  onChange={(e) => setMachinesInput(e.target.value)}
                  placeholder="Single Needle Lockstitch, 4-Thread Overlock, Flatlock"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-xs font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                >
                  {lang === 'bn' ? 'বাতিল' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-sm flex items-center gap-1.5 transition"
                >
                  {editingMember ? <Save className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
                  <span>
                    {editingMember
                      ? lang === 'bn'
                        ? 'আপডেট সেভ করুন'
                        : 'Save Changes'
                      : lang === 'bn'
                      ? 'টিমে যোগ করুন'
                      : 'Add Member'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Per-Member Profile Comments, Photo Capture & File Copy/Paste Modal */}
      <TeamProfileCommentModal
        member={commentMember}
        isOpen={Boolean(commentMember)}
        onClose={() => {
          setCommentMember(null);
          setLocalCommentRefresh((c) => c + 1);
        }}
        lang={lang}
        onToast={onToast}
      />

      {/* Per-Member Personal Production & Performance Record Modal */}
      {onAddProductionLog && onDeleteProductionLog && (
        <SamplemanProductionModal
          member={prodStatsMember}
          isOpen={Boolean(prodStatsMember)}
          onClose={() => setProdStatsMember(null)}
          logs={productionLogs}
          samples={samples}
          lang={lang}
          onAddLog={onAddProductionLog}
          onDeleteLog={onDeleteProductionLog}
        />
      )}
    </div>
  );
};
