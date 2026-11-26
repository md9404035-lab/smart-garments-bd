import React, { useState, useEffect, useRef } from 'react';
import {
  Sample,
  SampleStatus,
  SampleType,
  TargetMarket,
  GarmentCategory,
  POMItem,
  Sampleman,
  SampleAttachment,
} from '../types/sample';
import { SAMPLEMEN_DATA } from '../data/samplemen';
import { ALL_GARMENTS_CATALOG } from '../data/allGarmentsCatalog';
import { BuyerSelectField } from './BuyerSelectField';
import { Language } from '../utils/translations';
import {
  SampleCommentPanel,
  persistInitialSampleComment,
} from './SampleCommentPanel';
import {
  processSelectedFile,
  formatBytes,
  extractFilesFromDataTransfer,
  ProcessedAttachment,
} from '../utils/attachmentHelper';
import {
  X,
  Sparkles,
  Plus,
  FileText,
  Save,
  Camera,
  Paperclip,
  ClipboardPaste,
  Trash2,
  Download,
  MessageSquare,
} from 'lucide-react';

interface NewSampleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddSample: (sample: Sample) => void;
  sampleToEdit?: Sample | null;
  initialStatus?: SampleStatus;
  initialSampleman?: string;
  onUpdateSample?: (updatedSample: Sample) => void;
  teamMembers?: Sampleman[];
  lang: Language;
  onToast?: (msg: string) => void;
}

const PRESETS = [
  {
    name: 'H&M Pique Polo',
    buyer: 'H&M',
    styleNo: 'HM-POLO-2026',
    styleName: 'Men Slim Fit Pique Polo',
    category: 'Polo Shirt' as GarmentCategory,
    type: 'Fit Sample' as SampleType,
    country: 'Europe' as TargetMarket,
    sampleman: 'রফিক মোল্লা (Rafiq Mollah)',
    fabricGsm: '220 GSM 100% Combed Cotton Pique',
    size: 'M',
    notes: 'ইউরোপিয়ান রেগুলার স্লিম ফিট। কলার ও কাফের জ্যাকার্ড উইভ যাতে নিখুঁত থাকে।',
  },
  {
    name: 'Zara Cargo Pant',
    buyer: 'Zara',
    styleNo: 'ZR-UTILITY-CARGO',
    styleName: 'Wide Leg Cargo Trouser',
    category: 'Denim / Pants' as GarmentCategory,
    type: 'Proto Sample' as SampleType,
    country: 'USA' as TargetMarket,
    sampleman: 'কবীর হোসেন (Kabir Hossain)',
    fabricGsm: '280 GSM Cotton Canvas Ripstop',
    size: '32/32',
    notes: 'আমেরিকান রিলাক্সড হিপ। সাইড কার্গো পকেট ফ্ল্যাপে মেটাল স্ন্যাপ বাটন ব্যবহার হবে।',
  },
  {
    name: 'Uniqlo Dry-Fit Tee',
    buyer: 'Uniqlo',
    styleNo: 'UQ-DRY-2026',
    styleName: 'Active Crew Neck T-Shirt',
    category: 'T-Shirt' as GarmentCategory,
    type: 'Proto Sample' as SampleType,
    country: 'Japan' as TargetMarket,
    sampleman: 'আব্দুল আলীম (Abdul Alim)',
    fabricGsm: '170 GSM Modal Cotton Poly blend',
    size: 'L (Asian Spec)',
    notes: 'জাপানি সাইজ রুলস—হাতার লেন্থ ছোট রাখুন, আর্মহোল হাই কাট।',
  },
];

export const NewSampleModal: React.FC<NewSampleModalProps> = ({
  isOpen,
  onClose,
  onAddSample,
  sampleToEdit,
  initialStatus = 'Cutting',
  initialSampleman,
  onUpdateSample,
  teamMembers = SAMPLEMEN_DATA,
  lang,
  onToast,
}) => {
  const defaultSampleman = initialSampleman || teamMembers[0]?.name || SAMPLEMEN_DATA[0].name;
  const [buyer, setBuyer] = useState('');
  const [styleNo, setStyleNo] = useState('');
  const [styleName, setStyleName] = useState('');
  const [category, setCategory] = useState<GarmentCategory>('T-Shirt');
  const [type, setType] = useState<SampleType>('Fit Sample');
  const [country, setCountry] = useState<TargetMarket>('Europe');
  const [sampleman, setSampleman] = useState(defaultSampleman);
  const [status, setStatus] = useState<SampleStatus>(initialStatus);
  const [deadline, setDeadline] = useState('2026-11-03T17:00');
  const [fabricGsm, setFabricGsm] = useState('');
  const [colorway, setColorway] = useState('Classic Black / Heather');
  const [size, setSize] = useState('M');
  const [targetQty, setTargetQty] = useState(2);
  const [notes, setNotes] = useState('');
  const [rejectReason, setRejectReason] = useState('');

  // Merchandiser Attachments + Draft Comment State
  const [attachments, setAttachments] = useState<SampleAttachment[]>([]);
  const [draftComment, setDraftComment] = useState('');
  const [draftAttachment, setDraftAttachment] = useState<ProcessedAttachment | null>(null);
  const [fileNotice, setFileNotice] = useState<string | null>(null);
  const [isProcessingFile, setIsProcessingFile] = useState(false);

  const systemFileInputRef = useRef<HTMLInputElement | null>(null);
  const cameraInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setFileNotice(null);
    if (sampleToEdit) {
      setBuyer(sampleToEdit.buyer);
      setStyleNo(sampleToEdit.styleNo);
      setStyleName(sampleToEdit.styleName);
      setCategory(sampleToEdit.category);
      setType(sampleToEdit.type);
      setCountry(sampleToEdit.country);
      setSampleman(sampleToEdit.sampleman);
      setStatus(sampleToEdit.status);
      setDeadline(sampleToEdit.deadline);
      setFabricGsm(sampleToEdit.fabricGsm);
      setColorway(sampleToEdit.colorway);
      setSize(sampleToEdit.size);
      setTargetQty(sampleToEdit.targetQty);
      setNotes(sampleToEdit.notes);
      setRejectReason(sampleToEdit.rejectReason || '');
      setAttachments(sampleToEdit.attachments || []);
      setDraftComment('');
      setDraftAttachment(null);
    } else {
      setBuyer('');
      setStyleNo('');
      setStyleName('');
      setCategory('T-Shirt');
      setType('Fit Sample');
      setCountry('Europe');
      setSampleman(initialSampleman || teamMembers[0]?.name || SAMPLEMEN_DATA[0].name);
      setStatus(initialStatus || 'Cutting');
      setDeadline('2026-11-03T17:00');
      setFabricGsm('');
      setColorway('Classic Black / Heather');
      setSize('M');
      setTargetQty(2);
      setNotes('');
      setRejectReason('');
      setAttachments([]);
      setDraftComment('');
      setDraftAttachment(null);
    }
  }, [isOpen, sampleToEdit, initialStatus, initialSampleman]);

  if (!isOpen) return null;

  const handleApplyPreset = (preset: (typeof PRESETS)[0]) => {
    setBuyer(preset.buyer);
    setStyleNo(preset.styleNo);
    setStyleName(preset.styleName);
    setCategory(preset.category);
    setType(preset.type);
    setCountry(preset.country);
    setSampleman(preset.sampleman);
    setFabricGsm(preset.fabricGsm);
    setSize(preset.size);
    setNotes(preset.notes);
  };

  const handleFilesSelected = async (files: FileList | File[]) => {
    const fileArray = Array.from(files);
    if (fileArray.length === 0) return;
    setFileNotice(null);
    setIsProcessingFile(true);
    try {
      const added: SampleAttachment[] = [];
      let lastProcessed: ProcessedAttachment | null = null;
      for (const file of fileArray) {
        const processed = await processSelectedFile(file);
        lastProcessed = processed;
        if (processed.notice) setFileNotice(processed.notice);
        added.push({
          id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          name: processed.attachmentName,
          mime: processed.attachmentMime,
          size: processed.attachmentSize,
          dataUrl: processed.attachmentData,
          copiedText: processed.copiedText,
          addedAt: new Date().toISOString(),
          addedBy: lang === 'bn' ? 'মার্চেন্ডাইজার' : 'Merchandiser',
        });
      }
      setAttachments((prev) => [...prev, ...added]);
      if (!sampleToEdit && lastProcessed && !draftAttachment) {
        setDraftAttachment(lastProcessed);
      }
    } catch {
      setFileNotice(
        lang === 'bn'
          ? 'ফাইল বা ছবিটি প্রসেস করা যায়নি।'
          : 'Could not process the selected file or photo.'
      );
    } finally {
      setIsProcessingFile(false);
    }
  };

  const handlePasteFromClipboard = async () => {
    setFileNotice(null);
    try {
      if (navigator.clipboard && 'read' in navigator.clipboard) {
        const items = await navigator.clipboard.read();
        for (const item of items) {
          const imgType = item.types.find((t) => t.startsWith('image/'));
          if (imgType) {
            const blob = await item.getType(imgType);
            const f = new File([blob], `pasted_photo_${Date.now()}.png`, { type: imgType });
            await handleFilesSelected([f]);
            return;
          }
          if (item.types.includes('text/plain')) {
            const blob = await item.getType('text/plain');
            const txt = (await blob.text()).trim();
            if (txt) {
              setDraftComment((prev) => (prev ? `${prev}\n${txt}` : txt).slice(0, 1000));
              return;
            }
          }
        }
      }
      if (navigator.clipboard && navigator.clipboard.readText) {
        const txt = (await navigator.clipboard.readText()).trim();
        if (txt) {
          setDraftComment((prev) => (prev ? `${prev}\n${txt}` : txt).slice(0, 1000));
          return;
        }
      }
      setFileNotice(
        lang === 'bn'
          ? 'কমেন্ট বা নোট বক্সে Ctrl+V চাপলে কপি করা ফাইল/ছবি যুক্ত হবে।'
          : 'Press Ctrl+V inside the comment box to paste a file or photo.'
      );
    } catch {
      setFileNotice(
        lang === 'bn'
          ? 'ব্রাউজার অনুমতি দেয়নি—বক্সে Ctrl+V পেস্ট ব্যবহার করুন।'
          : 'Clipboard blocked—press Ctrl+V inside the comment box.'
      );
    }
  };

  const handleBoxPaste = async (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    const { file } = await extractFilesFromDataTransfer(e.clipboardData);
    if (file) {
      e.preventDefault();
      await handleFilesSelected([file]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const randomId = `SR-${Math.floor(1000 + Math.random() * 9000)}`;

    const defaultPoms: POMItem[] = [
      { id: 'pom-1', name: '1/2 Chest Width', bnName: 'চেস্ট প্রস্থ (১/২)', specVal: 52.0, unit: 'cm', tolerance: 0.5, status: 'Pending' },
      { id: 'pom-2', name: 'Total Body Length (HSP)', bnName: 'বডি দৈর্ঘ্য', specVal: 72.0, unit: 'cm', tolerance: 1.0, status: 'Pending' },
      { id: 'pom-3', name: 'Across Shoulder', bnName: 'শোল্ডার প্রস্থ', specVal: 45.0, unit: 'cm', tolerance: 0.5, status: 'Pending' },
      { id: 'pom-4', name: 'Sleeve Length', bnName: 'হাতার দৈর্ঘ্য', specVal: 22.5, unit: 'cm', tolerance: 0.5, status: 'Pending' },
      { id: 'pom-5', name: 'Bottom Hem Opening', bnName: 'নিচের ঘের (১/২)', specVal: 51.0, unit: 'cm', tolerance: 0.5, status: 'Pending' },
    ];

    if (sampleToEdit && onUpdateSample) {
      onUpdateSample({
        ...sampleToEdit,
        buyer: buyer || sampleToEdit.buyer,
        styleNo: styleNo || sampleToEdit.styleNo,
        styleName: styleName || sampleToEdit.styleName,
        category,
        type,
        country,
        sampleman,
        status,
        deadline: deadline || sampleToEdit.deadline,
        fabricGsm: fabricGsm || sampleToEdit.fabricGsm,
        colorway,
        size,
        targetQty,
        notes,
        attachments,
        rejectReason: status === 'Rejected' ? rejectReason.trim() || undefined : undefined,
      });
      onClose();
      return;
    }

    const newSample: Sample = {
      id: randomId,
      buyer: buyer || 'Target Fashion',
      styleNo: styleNo || `ST-${Date.now().toString().slice(-4)}`,
      styleName: styleName || 'Garment Sample Development',
      category,
      type,
      country,
      sampleman,
      status,
      priority: 'High',
      deadline: deadline || new Date().toISOString().slice(0, 16),
      createdAt: new Date().toISOString().slice(0, 16),
      fabricGsm: fabricGsm || '180 GSM 100% Cotton Single Jersey',
      colorway,
      size,
      targetQty,
      notes,
      machineReqs: ['Overlock 4-Thread', 'Single Needle Lockstitch'],
      poms: defaultPoms,
      attachments: attachments.length > 0 ? attachments : undefined,
      ...(status === 'Rejected' && rejectReason.trim()
        ? { rejectReason: rejectReason.trim() }
        : {}),
    };

    onAddSample(newSample);

    if (draftComment.trim() || draftAttachment) {
      await persistInitialSampleComment({
        sampleId: newSample.id,
        styleNo: newSample.styleNo,
        text: draftComment,
        attachment: draftAttachment,
        authorName: lang === 'bn' ? 'মার্চেন্ডাইজার' : 'Merchandiser',
        isAdmin: false,
      });
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl max-w-2xl w-full max-h-[92vh] flex flex-col overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/70 dark:bg-slate-950/60 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 leading-tight">
                {sampleToEdit
                  ? lang === 'bn'
                    ? `স্যাম্পল এডিট ও ফাইল/কমেন্ট (${sampleToEdit.id})`
                    : `Edit Sample & Files (${sampleToEdit.id})`
                  : lang === 'bn'
                  ? 'নতুন স্যাম্পল রিকোয়েস্ট (+ যোগ)'
                  : 'New Sample Requisition (+ Add)'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'bn'
                  ? 'মার্চেন্ডাইজার স্পেক, সিস্টেম ফাইল, ক্যামেরা ছবি ও কমেন্ট সিস্টেম'
                  : 'Merchandiser spec sheet, system files, camera photos & comment system'}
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

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1">
          {/* Quick Presets */}
          <div>
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-1.5">
              {lang === 'bn' ? 'দ্রুত ডেমো প্রিসেট লোড করুন:' : 'Quick Presets:'}
            </span>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((p, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleApplyPreset(p)}
                  className="px-2.5 py-1 text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 hover:text-indigo-600 dark:hover:text-indigo-300 border border-slate-200 dark:border-slate-700 rounded-md transition flex items-center gap-1 text-slate-700 dark:text-slate-200"
                >
                  <Sparkles className="w-3 h-3 text-indigo-500" />
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          {/* Style & Buyer */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {lang === 'bn' ? 'বায়ারের নাম সিলেক্ট করুন * (সব বায়ার)' : 'Select Buyer * (All Buyers)'}
              </label>
              <BuyerSelectField
                required
                value={buyer}
                onChange={(selectedName, suggestedMarket) => {
                  setBuyer(selectedName);
                  if (suggestedMarket) {
                    setCountry(suggestedMarket);
                  }
                }}
                lang={lang}
                placeholder={lang === 'bn' ? 'বায়ার সিলেক্ট করুন (H&M, Zara, Walmart...)' : 'Select Buyer (H&M, Zara, Walmart...)'}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {lang === 'bn' ? 'স্টাইল নম্বর *' : 'Style Number *'}
              </label>
              <input
                type="text"
                required
                value={styleNo}
                onChange={(e) => setStyleNo(e.target.value)}
                placeholder="e.g. HM-POLO-2026"
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 text-xs text-slate-900 dark:text-slate-100 font-mono focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none"
              />
            </div>
          </div>

          {/* Style Name & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {lang === 'bn' ? 'পোশাকের বিবরণ / গার্মেন্টস নাম *' : 'Garment / Style Name *'}
              </label>
              <input
                type="text"
                required
                list="all-garments-names-list"
                value={styleName}
                onChange={(e) => setStyleName(e.target.value)}
                placeholder="e.g. Crew Neck T-Shirt, Cargo Trouser, Hoodie..."
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 text-xs text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none"
              />
              <datalist id="all-garments-names-list">
                {ALL_GARMENTS_CATALOG.map((g) => (
                  <option key={g.id} value={g.nameEn}>
                    {g.nameBn}
                  </option>
                ))}
              </datalist>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {lang === 'bn' ? 'গার্মেন্টস ক্যাটাগরি' : 'Garment Category'}
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as GarmentCategory)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 text-xs text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none"
              >
                <option value="T-Shirt">T-Shirt (টি-শার্ট)</option>
                <option value="Polo Shirt">Polo Shirt (পোলো শার্ট)</option>
                <option value="Hoodie / Sweatshirt">Hoodie / Sweatshirt (হুডি)</option>
                <option value="Shirt (Woven)">Shirt Woven (শার্ট)</option>
                <option value="Denim / Pants">Denim / Pants (জিন্স / প্যান্ট)</option>
                <option value="Jacket / Outerwear">Jacket / Outerwear (জ্যাকেট)</option>
                <option value="Activewear">Activewear / Leggings</option>
                <option value="Kids Wear">Kids Wear</option>
              </select>
            </div>
          </div>

          {/* Sample Type & Destination Market */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {lang === 'bn' ? 'স্যাম্পলের ধরন' : 'Sample Type'}
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as SampleType)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 text-xs text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none"
              >
                <option value="Proto Sample">Proto Sample (প্রাথমিক ডিজাইন স্যাম্পল)</option>
                <option value="Fit Sample">Fit Sample (ফিট ও মেজারমেন্ট টেস্ট)</option>
                <option value="Size Set">Size Set (সকল সাইজ সেট)</option>
                <option value="Salesman Sample">Salesman Sample / SMS</option>
                <option value="PP Sample">PP Sample (প্রি-প্রোডাকশন)</option>
                <option value="Photo Sample">Photo Shoot Sample</option>
                <option value="GPT / Wash">GPT / Wash Sample</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {lang === 'bn' ? 'মার্কেট / বায়ারের দেশ' : 'Destination Market'}
              </label>
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value as TargetMarket)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 text-xs text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none"
              >
                <option value="Europe">Europe / UK (ইউরোপ - Regular/Slim Fit)</option>
                <option value="USA">USA (আমেরিকা - Relaxed/Vanity Fit)</option>
                <option value="Japan">Japan / Asia (জাপান - Short Sleeves/Fitted)</option>
                <option value="UK">UK (যুক্তরাজ্য - Standard Metric)</option>
                <option value="Australia">Australia</option>
              </select>
            </div>
          </div>

          {/* Sampleman & Deadline */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {lang === 'bn' ? 'অ্যাসাইনকৃত স্যাম্পল মাস্টার / স্যাম্পলম্যান' : 'Assigned Sampleman'}
              </label>
              <select
                value={sampleman}
                onChange={(e) => setSampleman(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 text-xs text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none"
              >
                {sampleman && !teamMembers.some((tm) => tm.name === sampleman) && (
                  <option value={sampleman}>{sampleman}</option>
                )}
                {teamMembers.map((sm) => (
                  <option key={sm.id} value={sm.name}>
                    {sm.name} ({sm.phone})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {lang === 'bn' ? 'ডেলিভারি ডেডলাইন *' : 'Delivery Deadline *'}
              </label>
              <input
                type="datetime-local"
                required
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-xs text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none font-mono"
              />
            </div>
          </div>

          {/* Fabric GSM & Size */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {lang === 'bn' ? 'ফেব্রিক ও জিএসএম (GSM)' : 'Fabric Composition & GSM'}
              </label>
              <input
                type="text"
                value={fabricGsm}
                onChange={(e) => setFabricGsm(e.target.value)}
                placeholder="e.g. 180 GSM 100% Combed Cotton Single Jersey"
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 text-xs text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {lang === 'bn' ? 'স্যাম্পল সাইজ' : 'Sample Size'}
              </label>
              <input
                type="text"
                value={size}
                onChange={(e) => setSize(e.target.value)}
                placeholder="e.g. M or 32/32"
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 text-xs text-slate-900 dark:text-slate-100 font-bold focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none"
              />
            </div>
          </div>

          {/* Stage & Colorway */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {lang === 'bn' ? 'ফ্লোর স্টেজ (Stage)' : 'Floor Stage'}
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as SampleStatus)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 text-xs text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none"
              >
                <option value="Cutting">Cutting (কাটিং)</option>
                <option value="Printing">Printing (প্রিন্টিং)</option>
                <option value="Embroidery">Embroidery (এমব্রয়ডারি)</option>
                <option value="Sewing">Sewing (স্যুইং)</option>
                <option value="Wash">Wash (ওয়াশ)</option>
                <option value="Finishing">Finishing (ফিনিশিং)</option>
                <option value="QC">QC (অডিট)</option>
                <option value="Ready">Ready (রেডি)</option>
                <option value="Delivered">Delivered (ডেলিভার্ড)</option>
                <option value="Rejected">Rejected (রিজেক্ট / বাতিল)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {lang === 'bn' ? 'কালার (Colorway)' : 'Colorway'}
              </label>
              <input
                type="text"
                value={colorway}
                onChange={(e) => setColorway(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 text-xs text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {lang === 'bn' ? 'টার্গেট সংখ্যা (Qty)' : 'Target Qty'}
              </label>
              <input
                type="number"
                min={1}
                value={targetQty}
                onChange={(e) => setTargetQty(Number(e.target.value) || 1)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 text-xs text-slate-900 dark:text-slate-100 font-mono focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none"
              />
            </div>
          </div>

          {status === 'Rejected' && (
            <div className="bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 rounded-lg p-3">
              <label className="block text-xs font-semibold text-rose-800 dark:text-rose-200 mb-1">
                {lang === 'bn'
                  ? 'রিজেক্ট / বাতিলের কারণ (ঐচ্ছিক)'
                  : 'Rejection / Cancellation Reason (optional)'}
              </label>
              <input
                type="text"
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder={
                  lang === 'bn'
                    ? 'যেমন: বায়ার স্টাইল বাতিল করেছে / কাপড়ে ত্রুটি / মেজারমেন্ট ফেইল'
                    : 'e.g. Buyer dropped style / Fabric defect / Measurement fail'
                }
                className="w-full bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-800 rounded-lg p-2 text-xs text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 outline-none"
              />
            </div>
          )}

          {/* Notes */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              {lang === 'bn'
                ? 'বিশেষ নির্দেশিকা / টেক প্যাক নোট'
                : 'Tech Pack Instructions / Critical Notes'}
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              onPaste={handleBoxPaste}
              placeholder={
                lang === 'bn'
                  ? 'সিম এলাউন্স, ওয়াশিং শ্রিঙ্কেজ বা ক্রিটিক্যাল মেজারমেন্টের কোনো পয়েন্ট...'
                  : 'Critical sewing notes, SPI, shrinkage allowance, or special finishing instructions...'
              }
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 text-xs text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none"
            />
          </div>

          {/* Merchandiser System Files, Camera Photo & Clipboard Attachments */}
          <div className="rounded-xl border border-indigo-200/80 dark:border-indigo-900/70 bg-indigo-50/40 dark:bg-indigo-950/20 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                  <Paperclip className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                  <span>
                    {lang === 'bn'
                      ? 'সিস্টেম ফাইল, ফটো ক্যামেরা ও টেক প্যাক সংযুক্তি'
                      : 'System Files, Camera Photos & Tech Pack Attachments'}
                  </span>
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {lang === 'bn'
                    ? 'মার্চেন্ডাইজাররা এখান থেকে PDF, Excel, Word, স্কেচ বা ক্যামেরায় ছবি তুলে ও পেস্ট করে পাঠাতে পারবেন'
                    : 'Merchandisers can attach PDF/Excel/Word/specs, take camera photos, or paste copied files'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <input
                ref={cameraInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={(e) => {
                  if (e.target.files) handleFilesSelected(e.target.files);
                  e.target.value = '';
                }}
                className="hidden"
              />
              <button
                type="button"
                disabled={isProcessingFile}
                onClick={() => cameraInputRef.current?.click()}
                className="px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition"
              >
                <Camera className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'ফটো ক্যামেরা (ছবি তুলুন)' : 'Take Camera Photo'}</span>
              </button>

              <input
                ref={systemFileInputRef}
                type="file"
                multiple
                accept="image/*,.pdf,.txt,.csv,.json,.doc,.docx,.xls,.xlsx"
                onChange={(e) => {
                  if (e.target.files) handleFilesSelected(e.target.files);
                  e.target.value = '';
                }}
                className="hidden"
              />
              <button
                type="button"
                disabled={isProcessingFile}
                onClick={() => systemFileInputRef.current?.click()}
                className="px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition"
              >
                <Paperclip className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'সিস্টেম ফাইল / গ্যালারি' : 'System File / Gallery'}</span>
              </button>

              <button
                type="button"
                disabled={isProcessingFile}
                onClick={handlePasteFromClipboard}
                className="px-3 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition"
              >
                <ClipboardPaste className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'কপি ফাইল/ছবি পেস্ট' : 'Paste Copied File'}</span>
              </button>
            </div>

            {fileNotice && (
              <p className="text-[11px] font-medium text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 rounded-lg px-3 py-1.5">
                {fileNotice}
              </p>
            )}

            {attachments.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {attachments.map((att) => (
                  <div
                    key={att.id}
                    className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2 text-xs"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      {att.dataUrl && att.mime.startsWith('image/') ? (
                        <img
                          src={att.dataUrl}
                          alt={att.name}
                          className="w-9 h-9 rounded object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                        />
                      ) : (
                        <div className="w-9 h-9 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                          <FileText className="w-4 h-4" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="font-semibold text-slate-800 dark:text-slate-100 truncate">
                          {att.name}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          {formatBytes(att.size)}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      {att.dataUrl && (
                        <a
                          href={att.dataUrl}
                          download={att.name}
                          className="p-1 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400"
                          title={lang === 'bn' ? 'ডাউনলোড' : 'Download'}
                        >
                          <Download className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          setAttachments((prev) => prev.filter((item) => item.id !== att.id))
                        }
                        className="p-1 text-slate-400 hover:text-rose-600"
                        title={lang === 'bn' ? 'সরান' : 'Remove'}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Merchandiser Comment System Inside +যোগ Modal */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>
                {lang === 'bn'
                  ? 'মার্চেন্ডাইজার কমেন্ট সিস্টেম (টিমের সবার জন্য)'
                  : 'Merchandiser Comment System'}
              </span>
            </label>

            {sampleToEdit ? (
              <SampleCommentPanel
                sampleId={sampleToEdit.id}
                sampleLabel={`${sampleToEdit.id} (${styleNo || sampleToEdit.styleNo})`}
                lang={lang}
                onToast={onToast}
                compact
              />
            ) : (
              <textarea
                rows={2}
                value={draftComment}
                onChange={(e) => setDraftComment(e.target.value)}
                onPaste={handleBoxPaste}
                maxLength={1000}
                placeholder={
                  lang === 'bn'
                    ? 'মার্চেন্ডাইজারের প্রথম কমেন্ট লিখুন বা Ctrl+V দিয়ে ফাইল/ছবি পেস্ট করুন (সাবমিট করলে টিমের কমেন্টে যুক্ত হবে)...'
                    : 'Write initial merchandiser comment or Ctrl+V paste file/photo (posted automatically on submit)...'
                }
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none"
              />
            )}
          </div>

          {/* Submit CTA */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white transition"
            >
              {lang === 'bn' ? 'বাতিল' : 'Cancel'}
            </button>
            <button
              type="submit"
              disabled={isProcessingFile}
              className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-bold py-2.5 px-5 rounded-lg shadow-sm transition flex items-center gap-1.5"
            >
              {sampleToEdit ? <Save className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              <span>
                {sampleToEdit
                  ? lang === 'bn'
                    ? 'আপডেট ও ফাইল সেভ করুন'
                    : 'Save Changes'
                  : lang === 'bn'
                  ? 'ফ্লোরে ও কমেন্টে পাঠান'
                  : 'Create & Send to Floor'}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
