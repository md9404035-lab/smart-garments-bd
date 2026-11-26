import React, { useState, useEffect, useRef } from 'react';
import {
  MessageSquare,
  Camera,
  Paperclip,
  ClipboardPaste,
  Send,
  Copy,
  Check,
  Download,
  FileText,
  Edit3,
  Trash2,
  Share2,
  AlertTriangle,
  X,
} from 'lucide-react';
import { Language } from '../utils/translations';
import {
  ProcessedAttachment,
  processSelectedFile,
  formatBytes,
  copyTextToClipboard,
  copyImageDataUrlToClipboard,
  extractFilesFromDataTransfer,
} from '../utils/attachmentHelper';
import { loadLocalChatProfile, pushLocalLiveChatMessage } from './SampleLiveChat';

export interface SampleCommentItem {
  id: string;
  memberId: string;
  memberName: string;
  authorName: string;
  authorRole: 'User' | 'Admin';
  text: string;
  attachmentName?: string;
  attachmentMime?: string;
  attachmentSize?: number;
  attachmentData?: string;
  copiedText?: string;
  localCreatedAt: number;
  editedAt?: number;
}

const LOCAL_SAMPLE_COMMENTS_KEY = 'smart_garments_sample_comments_v1';
const ID_PATTERN = /^[a-zA-Z0-9_\-]+$/;

function sanitizeBounded(val: string, maxLen: number): string {
  return val.trim().slice(0, maxLen);
}

export function normalizeSampleMemberId(sampleId: string): string {
  const safe = sampleId.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 100) || '1';
  const candidate = `sample_${safe}`;
  return ID_PATTERN.test(candidate) ? candidate : `sample_${Date.now()}`;
}

function makeCommentId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}_${Date.now()}_${rand}`.slice(0, 128);
}

export function loadLocalSampleComments(): SampleCommentItem[] {
  try {
    const raw = localStorage.getItem(LOCAL_SAMPLE_COMMENTS_KEY);
    if (raw) return JSON.parse(raw) as SampleCommentItem[];
  } catch {
    // ignore
  }
  return [];
}

function saveLocalSampleComments(list: SampleCommentItem[]) {
  try {
    localStorage.setItem(LOCAL_SAMPLE_COMMENTS_KEY, JSON.stringify(list));
  } catch {
    // ignore
  }
}

export async function persistInitialSampleComment(params: {
  sampleId: string;
  styleNo: string;
  text: string;
  attachment?: ProcessedAttachment | null;
  authorName?: string;
  isAdmin?: boolean;
}): Promise<void> {
  const cleanMemberId = normalizeSampleMemberId(params.sampleId);
  const cleanMemberName = sanitizeBounded(params.styleNo || params.sampleId, 80);
  const rawText =
    params.text.trim() ||
    (params.attachment
      ? params.attachment.attachmentMime.startsWith('image/')
        ? `📷 ফটো সংযুক্ত: ${params.attachment.attachmentName}`
        : `📎 ফাইল সংযুক্ত: ${params.attachment.attachmentName}`
      : '');
  const cleanText = sanitizeBounded(rawText, 1000);
  if (!cleanText) return;

  const localItem: SampleCommentItem = {
    id: makeCommentId('slocal'),
    memberId: cleanMemberId,
    memberName: cleanMemberName,
    authorName: params.authorName || 'মার্চেন্ডাইজার / টিম',
    authorRole: params.isAdmin ? 'Admin' : 'User',
    text: cleanText,
    attachmentName: params.attachment?.attachmentName,
    attachmentMime: params.attachment?.attachmentMime,
    attachmentSize: params.attachment?.attachmentSize,
    attachmentData: params.attachment?.attachmentData,
    copiedText: params.attachment?.copiedText,
    localCreatedAt: Date.now(),
  };
  const existing = loadLocalSampleComments();
  saveLocalSampleComments([...existing, localItem]);
}

interface SampleCommentPanelProps {
  sampleId: string;
  sampleLabel: string;
  lang: Language;
  onToast?: (msg: string) => void;
  compact?: boolean;
}

export const SampleCommentPanel: React.FC<SampleCommentPanelProps> = ({
  sampleId,
  sampleLabel,
  lang,
  onToast,
  compact = false,
}) => {
  const memberKey = normalizeSampleMemberId(sampleId);

  const [localComments, setLocalComments] = useState<SampleCommentItem[]>(() =>
    loadLocalSampleComments()
  );
  const [commentText, setCommentText] = useState('');
  const [pendingAttachment, setPendingAttachment] = useState<ProcessedAttachment | null>(null);
  const [isProcessingFile, setIsProcessingFile] = useState(false);
  const [uiError, setUiError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState('');
  const [lightboxImage, setLightboxImage] = useState<{ src: string; name: string } | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const cameraInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setLocalComments(loadLocalSampleComments());
  }, [sampleId]);

  const sampleComments = localComments.filter((c) => c.memberId === memberKey);

  const handleAttachFile = async (file: File) => {
    setUiError(null);
    setIsProcessingFile(true);
    try {
      const processed = await processSelectedFile(file);
      setPendingAttachment(processed);
      if (processed.notice) setUiError(processed.notice);
    } catch {
      setUiError(
        lang === 'bn'
          ? 'ছবি বা ফাইল প্রসেস করা যায়নি।'
          : 'Could not process the selected file or photo.'
      );
    } finally {
      setIsProcessingFile(false);
    }
  };

  const handlePasteEvent = async (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    const { file } = await extractFilesFromDataTransfer(e.clipboardData);
    if (file) {
      e.preventDefault();
      await handleAttachFile(file);
    }
  };

  const handlePasteButton = async () => {
    setUiError(null);
    try {
      if (navigator.clipboard && 'read' in navigator.clipboard) {
        const items = await navigator.clipboard.read();
        for (const item of items) {
          const imgType = item.types.find((t) => t.startsWith('image/'));
          if (imgType) {
            const blob = await item.getType(imgType);
            const f = new File([blob], `pasted_photo_${Date.now()}.png`, { type: imgType });
            await handleAttachFile(f);
            return;
          }
          if (item.types.includes('text/plain')) {
            const blob = await item.getType('text/plain');
            const txt = (await blob.text()).trim();
            if (txt) {
              setCommentText((prev) => (prev ? `${prev}\n${txt}` : txt).slice(0, 1000));
              return;
            }
          }
        }
      }
      if (navigator.clipboard && navigator.clipboard.readText) {
        const txt = (await navigator.clipboard.readText()).trim();
        if (txt) {
          setCommentText((prev) => (prev ? `${prev}\n${txt}` : txt).slice(0, 1000));
          return;
        }
      }
      setUiError(
        lang === 'bn'
          ? 'ক্লিপবোর্ড থেকে সরাসরি পড়তে পারিনি—কমেন্ট বক্সে Ctrl+V পেস্ট চাপুন।'
          : 'Press Ctrl+V directly inside the comment box.'
      );
    } catch {
      setUiError(
        lang === 'bn'
          ? 'ব্রাউজার অনুমতি দেয়নি—কমেন্ট বক্সে Ctrl+V পেস্ট ব্যবহার করুন।'
          : 'Clipboard blocked—press Ctrl+V inside the comment box.'
      );
    }
  };

  const handleCopyComment = async (id: string, textToCopy: string, imageDataUrl?: string) => {
    let ok = false;
    if (imageDataUrl) {
      ok = await copyImageDataUrlToClipboard(imageDataUrl);
    }
    if (!ok) {
      ok = await copyTextToClipboard(textToCopy);
    }
    if (ok) {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    }
  };

  const postCurrentComment = () => {
    setUiError(null);
    const attachment = pendingAttachment;
    const rawText =
      commentText.trim() ||
      (attachment
        ? attachment.attachmentMime.startsWith('image/')
          ? `📷 ${lang === 'bn' ? 'ছবি পাঠানো হয়েছে' : 'Photo shared'}: ${attachment.attachmentName}`
          : `📎 ${lang === 'bn' ? 'ফাইল পাঠানো হয়েছে' : 'File shared'}: ${attachment.attachmentName}`
        : '');

    const cleanText = sanitizeBounded(rawText, 1000);
    if (!cleanText) return;

    const cleanMemberName = sanitizeBounded(sampleLabel || sampleId, 80);
    const profile = loadLocalChatProfile();

    const localItem: SampleCommentItem = {
      id: makeCommentId('slocal'),
      memberId: memberKey,
      memberName: cleanMemberName,
      authorName: profile.displayName || (lang === 'bn' ? 'মার্চেন্ডাইজার / টিম' : 'Merchandiser / Team'),
      authorRole: profile.role,
      text: cleanText,
      attachmentName: attachment?.attachmentName,
      attachmentMime: attachment?.attachmentMime,
      attachmentSize: attachment?.attachmentSize,
      attachmentData: attachment?.attachmentData,
      copiedText: attachment?.copiedText,
      localCreatedAt: Date.now(),
    };

    const nextLocal = [...localComments, localItem];
    setLocalComments(nextLocal);
    saveLocalSampleComments(nextLocal);
    setCommentText('');
    setPendingAttachment(null);
  };

  const handleSaveCommentEdit = (item: SampleCommentItem) => {
    const cleanText = sanitizeBounded(editingText, 1000);
    if (!cleanText) return;

    const next = localComments.map((c) =>
      c.id === item.id ? { ...c, text: cleanText, editedAt: Date.now() } : c
    );
    setLocalComments(next);
    saveLocalSampleComments(next);
    setEditingId(null);
    setEditingText('');
  };

  const handleDeleteComment = (item: SampleCommentItem) => {
    const next = localComments.filter((c) => c.id !== item.id);
    setLocalComments(next);
    saveLocalSampleComments(next);
  };

  const handleSendToTeamChat = (item: SampleCommentItem) => {
    pushLocalLiveChatMessage({
      text: `[${sampleLabel}] ${item.text}`,
      channel: 'general',
      attachmentName: item.attachmentName,
      attachmentMime: item.attachmentMime,
      attachmentSize: item.attachmentSize,
      attachmentData: item.attachmentData,
      copiedText: item.copiedText,
      targetMemberId: item.memberId,
      targetMemberName: item.memberName,
    });
    if (onToast) {
      onToast(
        lang === 'bn'
          ? 'কমেন্ট, ছবি ও ফাইল ফ্লোর চ্যাটে পাঠানো হয়েছে!'
          : 'Forwarded to Floor Chat!'
      );
    }
  };

  return (
    <div className="border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden bg-white dark:bg-slate-900 flex flex-col">
      {uiError && (
        <div className="px-4 py-2 bg-rose-50 dark:bg-rose-950/50 border-b border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{uiError}</span>
          </div>
          <button type="button" onClick={() => setUiError(null)} className="font-bold underline">
            OK
          </button>
        </div>
      )}

      {/* Comments Stream */}
      <div
        className={`p-3.5 sm:p-4 space-y-2.5 bg-slate-50 dark:bg-slate-950/50 overflow-y-auto ${
          compact ? 'max-h-56' : 'max-h-72 min-h-[180px]'
        }`}
      >
        {sampleComments.length === 0 ? (
          <div className="py-6 text-center text-slate-400 dark:text-slate-500 space-y-1.5">
            <MessageSquare className="w-7 h-7 mx-auto opacity-60" />
            <p className="text-xs font-medium">
              {lang === 'bn'
                ? 'এখনো কোনো কমেন্ট বা ফাইল নেই। নিচ থেকে ক্যামেরায় ছবি তুলে, ফাইল অ্যাটাচ করে বা পেস্ট করে পাঠান!'
                : 'No comments or files yet. Capture a photo, attach a system file, or paste below!'}
            </p>
          </div>
        ) : (
          sampleComments.map((c) => {
            const timeLabel = new Date(c.localCreatedAt).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            });

            return (
              <div
                key={c.id}
                className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-3 shadow-2xs space-y-2"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      {c.authorName}
                    </span>
                    {c.authorRole === 'Admin' && (
                      <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-300 font-bold">
                        Admin
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-slate-400">
                    {timeLabel}
                    {c.editedAt ? (lang === 'bn' ? ' · (সম্পাদিত)' : ' · (edited)') : ''}
                  </span>
                </div>

                {editingId === c.id ? (
                  <div className="space-y-2">
                    <textarea
                      rows={2}
                      value={editingText}
                      onChange={(e) => setEditingText(e.target.value)}
                      maxLength={1000}
                      className="w-full px-3 py-2 border border-indigo-300 dark:border-indigo-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <div className="flex justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-[11px] font-semibold"
                      >
                        {lang === 'bn' ? 'বাতিল' : 'Cancel'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSaveCommentEdit(c)}
                        className="px-2.5 py-1 rounded bg-indigo-600 text-white text-[11px] font-bold"
                      >
                        {lang === 'bn' ? 'সেভ' : 'Save'}
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-slate-800 dark:text-slate-200 whitespace-pre-wrap break-words leading-relaxed">
                    {c.text}
                  </p>
                )}

                {c.attachmentData && c.attachmentMime?.startsWith('image/') && (
                  <div className="pt-1">
                    <img
                      src={c.attachmentData}
                      alt={c.attachmentName || 'Captured photo'}
                      onClick={() =>
                        setLightboxImage({
                          src: c.attachmentData!,
                          name: c.attachmentName || 'photo.jpg',
                        })
                      }
                      className="max-h-40 rounded-xl border border-slate-200 dark:border-slate-700 object-cover cursor-pointer hover:opacity-95 transition"
                    />
                  </div>
                )}

                {c.attachmentName && !c.attachmentMime?.startsWith('image/') && (
                  <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <FileText className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                      <div className="min-w-0">
                        <div className="font-bold text-slate-800 dark:text-slate-100 truncate">
                          {c.attachmentName}
                        </div>
                        {c.attachmentSize !== undefined && (
                          <div className="text-[10px] text-slate-500 dark:text-slate-400">
                            {formatBytes(c.attachmentSize)}
                          </div>
                        )}
                      </div>
                    </div>
                    {c.attachmentData && (
                      <a
                        href={c.attachmentData}
                        download={c.attachmentName}
                        className="px-2.5 py-1 bg-indigo-600 text-white rounded text-[10px] font-bold flex items-center gap-1 shrink-0"
                      >
                        <Download className="w-3 h-3" />
                        <span>{lang === 'bn' ? 'ডাউনলোড' : 'Save'}</span>
                      </a>
                    )}
                  </div>
                )}

                {c.copiedText && (
                  <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-mono text-slate-700 dark:text-slate-300 max-h-24 overflow-y-auto whitespace-pre-wrap">
                    {c.copiedText}
                  </div>
                )}

                <div className="pt-1.5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        handleCopyComment(
                          c.id,
                          c.copiedText ? `${c.text}\n\n${c.copiedText}` : c.text
                        )
                      }
                      className="px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold flex items-center gap-1 transition"
                    >
                      {copiedId === c.id ? (
                        <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                      <span>
                        {copiedId === c.id
                          ? lang === 'bn'
                            ? 'কপি ✓'
                            : 'Copied'
                          : lang === 'bn'
                          ? 'কপি'
                          : 'Copy'}
                      </span>
                    </button>

                    {c.attachmentData && c.attachmentMime?.startsWith('image/') && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyComment(`${c.id}-img`, c.text, c.attachmentData)
                          }
                          className="px-2 py-1 rounded-md bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 font-semibold flex items-center gap-1 transition"
                        >
                          <Copy className="w-3 h-3" />
                          <span>
                            {copiedId === `${c.id}-img`
                              ? lang === 'bn'
                                ? 'ছবি কপি ✓'
                                : 'Photo Copied'
                              : lang === 'bn'
                              ? 'ছবি কপি'
                              : 'Copy Photo'}
                          </span>
                        </button>
                        <a
                          href={c.attachmentData}
                          download={c.attachmentName || 'photo.jpg'}
                          className="px-2 py-1 rounded-md bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 text-emerald-700 dark:text-emerald-300 font-semibold flex items-center gap-1 transition"
                        >
                          <Download className="w-3 h-3" />
                          <span>{lang === 'bn' ? 'সেভ' : 'Save'}</span>
                        </a>
                      </>
                    )}

                    <button
                      type="button"
                      onClick={() => handleSendToTeamChat(c)}
                      className="px-2 py-1 rounded-md bg-blue-50 dark:bg-blue-950/50 hover:bg-blue-100 dark:hover:bg-blue-900/60 text-blue-700 dark:text-blue-300 font-semibold flex items-center gap-1 transition"
                    >
                      <Share2 className="w-3 h-3" />
                      <span>
                        {lang === 'bn' ? 'টিম চ্যাটে পাঠান' : 'To Team Chat'}
                      </span>
                    </button>
                  </div>

                  {editingId !== c.id && (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(c.id);
                          setEditingText(c.text);
                        }}
                        className="p-1 rounded text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 transition"
                        title={lang === 'bn' ? 'এডিট' : 'Edit'}
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteComment(c)}
                        className="p-1 rounded text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/60 transition"
                        title={lang === 'bn' ? 'মুছুন' : 'Delete'}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Pending Attachment Preview */}
      {pendingAttachment && (
        <div className="px-4 py-2 bg-indigo-50 dark:bg-indigo-950/50 border-t border-indigo-200 dark:border-indigo-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            {pendingAttachment.attachmentData &&
            pendingAttachment.attachmentMime.startsWith('image/') ? (
              <img
                src={pendingAttachment.attachmentData}
                alt={pendingAttachment.attachmentName}
                className="w-10 h-10 rounded-lg object-cover border border-indigo-300 shrink-0"
              />
            ) : (
              <div className="w-9 h-9 rounded-lg bg-indigo-600 text-white flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4" />
              </div>
            )}
            <div className="min-w-0 text-xs">
              <div className="font-bold text-indigo-950 dark:text-indigo-100 truncate">
                {pendingAttachment.attachmentName}
              </div>
              <div className="text-[11px] text-indigo-700 dark:text-indigo-300">
                {formatBytes(pendingAttachment.attachmentSize)}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setPendingAttachment(null)}
            className="p-1 rounded-lg bg-white dark:bg-slate-800 text-slate-500 hover:text-rose-600 border border-indigo-200 dark:border-slate-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Composer Toolbar & Comment Box */}
      <div className="p-3.5 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <input
            ref={cameraInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleAttachFile(f);
              e.target.value = '';
            }}
            className="hidden"
          />
          <button
            type="button"
            disabled={isProcessingFile}
            onClick={() => cameraInputRef.current?.click()}
            className="px-2.5 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800 text-xs font-bold flex items-center gap-1 transition"
          >
            <Camera className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>{lang === 'bn' ? 'ফটো ক্যামেরা' : 'Camera Photo'}</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,.pdf,.txt,.csv,.json,.doc,.docx,.xls,.xlsx"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleAttachFile(f);
              e.target.value = '';
            }}
            className="hidden"
          />
          <button
            type="button"
            disabled={isProcessingFile}
            onClick={() => fileInputRef.current?.click()}
            className="px-2.5 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-800 dark:text-indigo-200 border border-indigo-200 dark:border-indigo-800 text-xs font-bold flex items-center gap-1 transition"
          >
            <Paperclip className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>{lang === 'bn' ? 'সিস্টেম ফাইল / ছবি' : 'System File'}</span>
          </button>

          <button
            type="button"
            disabled={isProcessingFile}
            onClick={handlePasteButton}
            className="px-2.5 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/50 hover:bg-amber-100 dark:hover:bg-amber-900/60 text-amber-900 dark:text-amber-200 border border-amber-200 dark:border-amber-800 text-xs font-bold flex items-center gap-1 transition"
          >
            <ClipboardPaste className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span>{lang === 'bn' ? 'কপি ফাইল পেস্ট' : 'Paste'}</span>
          </button>
        </div>

        <div className="flex gap-2 items-end">
          <textarea
            rows={2}
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            onPaste={handlePasteEvent}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                e.preventDefault();
                postCurrentComment();
              }
            }}
            maxLength={1000}
            placeholder={
              lang === 'bn'
                ? 'মার্চেন্ডাইজার কমেন্ট লিখুন বা ফাইল/ছবি পেস্ট (Ctrl+V) করুন...'
                : 'Write merchandiser comment or paste file/photo (Ctrl+V)...'
            }
            className="flex-1 px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
          />
          <button
            type="button"
            onClick={postCurrentComment}
            disabled={isProcessingFile || (!commentText.trim() && !pendingAttachment)}
            className="px-3.5 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm shrink-0 transition"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{lang === 'bn' ? 'পাঠান' : 'Post'}</span>
          </button>
        </div>
      </div>

      {/* Photo Lightbox */}
      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-slate-900 rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-700"
          >
            <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">
                {lightboxImage.name}
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={lightboxImage.src}
                  download={lightboxImage.name}
                  className="px-2.5 py-1 bg-indigo-600 text-white rounded-lg text-xs font-bold flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{lang === 'bn' ? 'ডাউনলোড' : 'Download'}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setLightboxImage(null)}
                  className="p-1 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-4 bg-slate-950 flex items-center justify-center max-h-[75vh]">
              <img
                src={lightboxImage.src}
                alt={lightboxImage.name}
                className="max-h-[68vh] max-w-full rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
