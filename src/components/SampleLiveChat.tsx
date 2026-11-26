import React, { useState, useEffect, useRef } from 'react';
import {
  MessageSquare,
  Send,
  Trash2,
  Edit3,
  Inbox,
  Sparkles,
  Camera,
  Paperclip,
  Copy,
  Check,
  Download,
  FileText,
  X,
  ClipboardPaste,
  AlertTriangle,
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

export type ChatChannel = 'general' | 'cutting' | 'sewing' | 'qc' | 'urgent';
export type ChatRole = 'User' | 'Admin';

export interface LocalChatMessage {
  id: string;
  senderName: string;
  senderRole: ChatRole;
  designation: string;
  channel: ChatChannel;
  text: string;
  attachmentName?: string;
  attachmentMime?: string;
  attachmentSize?: number;
  attachmentData?: string;
  copiedText?: string;
  targetMemberId?: string;
  targetMemberName?: string;
  createdAtMs: number;
  editedAtMs?: number;
}

interface LocalChatProfile {
  displayName: string;
  designation: string;
  role: ChatRole;
}

interface SampleLiveChatProps {
  lang: Language;
}

const LOCAL_CHAT_MESSAGES_KEY = 'smart_garments_live_chat_v1';
const LOCAL_CHAT_PROFILE_KEY = 'smart_garments_chat_profile_v1';
const CHAT_UPDATED_EVENT = 'smart_garments_chat_updated';

const DESIGNATION_OPTIONS = [
  { value: 'Sampleman', bn: 'স্যাম্পলম্যান (Sampleman)', en: 'Sampleman' },
  { value: 'Pattern Master', bn: 'প্যাটার্ন মাস্টার (Pattern Master)', en: 'Pattern Master' },
  { value: 'Merchandiser', bn: 'মার্চেন্ডাইজার (Merchandiser)', en: 'Merchandiser' },
  { value: 'QC Inspector', bn: 'কোয়ালিটি কন্ট্রোল (QC)', en: 'QC Inspector' },
  { value: 'Cutting Master', bn: 'কাটিং মাস্টার (Cutting)', en: 'Cutting Master' },
  { value: 'Supervisor / Admin', bn: 'সুপারভাইজার / ইনচার্জ', en: 'Supervisor / In-charge' },
];

const CHANNELS: { id: ChatChannel; bn: string; en: string; badgeClass: string }[] = [
  { id: 'general', bn: 'সাধারণ', en: 'General', badgeClass: 'bg-slate-100 text-slate-700 border-slate-200' },
  { id: 'cutting', bn: 'কাটিং', en: 'Cutting', badgeClass: 'bg-amber-100 text-amber-800 border-amber-200' },
  { id: 'sewing', bn: 'সুইং', en: 'Sewing', badgeClass: 'bg-indigo-100 text-indigo-800 border-indigo-200' },
  { id: 'qc', bn: 'QC অডিট', en: 'QC Audit', badgeClass: 'bg-purple-100 text-purple-800 border-purple-200' },
  { id: 'urgent', bn: 'জরুরি', en: 'Urgent', badgeClass: 'bg-rose-100 text-rose-800 border-rose-200' },
];

const QUICK_MESSAGES_BN = [
  'স্যাম্পল কাটিং রেডি আছে ✂️',
  'সুইং শেষ, ফিনিশিংয়ে যাচ্ছে 🧵',
  'QC মেজারমেন্ট পাস ✅',
  'প্যাটার্ন আপডেট দরকার 📐',
  'বায়ার কমেন্ট / স্পেক চেক করুন 📋',
];

const QUICK_MESSAGES_EN = [
  'Sample cutting ready ✂️',
  'Sewing complete, moving to finishing 🧵',
  'QC measurement passed ✅',
  'Pattern update needed 📐',
  'Check buyer comments / spec 📋',
];

function sanitizeBounded(val: string, maxLen: number): string {
  return val.trim().slice(0, maxLen);
}

export function loadLocalChatMessages(): LocalChatMessage[] {
  try {
    const raw = localStorage.getItem(LOCAL_CHAT_MESSAGES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore
  }
  return [];
}

function saveLocalChatMessages(list: LocalChatMessage[]): void {
  try {
    localStorage.setItem(LOCAL_CHAT_MESSAGES_KEY, JSON.stringify(list.slice(-150)));
  } catch {
    // ignore
  }
  window.dispatchEvent(new CustomEvent(CHAT_UPDATED_EVENT));
}

export function loadLocalChatProfile(): LocalChatProfile {
  try {
    const raw = localStorage.getItem(LOCAL_CHAT_PROFILE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<LocalChatProfile>;
      if (parsed.displayName) {
        return {
          displayName: parsed.displayName,
          designation: parsed.designation || 'Sampleman',
          role: parsed.role === 'Admin' ? 'Admin' : 'User',
        };
      }
    }
  } catch {
    // ignore
  }
  return {
    displayName: 'স্যাম্পল টিম',
    designation: 'Sampleman',
    role: 'User',
  };
}

export function pushLocalLiveChatMessage(params: {
  text: string;
  channel?: ChatChannel;
  senderName?: string;
  designation?: string;
  senderRole?: ChatRole;
  attachmentName?: string;
  attachmentMime?: string;
  attachmentSize?: number;
  attachmentData?: string;
  copiedText?: string;
  targetMemberId?: string;
  targetMemberName?: string;
}): void {
  const profile = loadLocalChatProfile();
  const entry: LocalChatMessage = {
    id: `msg_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    senderName: sanitizeBounded(params.senderName || profile.displayName, 60) || 'স্যাম্পল টিম',
    senderRole: params.senderRole || profile.role,
    designation: sanitizeBounded(params.designation || profile.designation, 40) || 'Sampleman',
    channel: params.channel || 'general',
    text: sanitizeBounded(params.text, 1000),
    attachmentName: params.attachmentName,
    attachmentMime: params.attachmentMime,
    attachmentSize: params.attachmentSize,
    attachmentData: params.attachmentData,
    copiedText: params.copiedText,
    targetMemberId: params.targetMemberId,
    targetMemberName: params.targetMemberName,
    createdAtMs: Date.now(),
  };
  const existing = loadLocalChatMessages();
  saveLocalChatMessages([...existing, entry]);
}

export const SampleLiveChat: React.FC<SampleLiveChatProps> = ({ lang }) => {
  const initialProfile = loadLocalChatProfile();

  const [displayName, setDisplayName] = useState(initialProfile.displayName);
  const [designation, setDesignation] = useState(initialProfile.designation);
  const [selectedRole, setSelectedRole] = useState<ChatRole>(initialProfile.role);
  const [isEditingProfile, setIsEditingProfile] = useState(false);

  const [messages, setMessages] = useState<LocalChatMessage[]>(() => loadLocalChatMessages());
  const [messageText, setMessageText] = useState('');
  const [activeFilterChannel, setActiveFilterChannel] = useState<'all' | ChatChannel>('all');
  const [sendChannel, setSendChannel] = useState<ChatChannel>('general');

  const [confirmClearOpen, setConfirmClearOpen] = useState(false);
  const [editingMsgId, setEditingMsgId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState('');
  const [editingChannel, setEditingChannel] = useState<ChatChannel>('general');
  const [uiError, setUiError] = useState<string | null>(null);

  const [pendingAttachment, setPendingAttachment] = useState<ProcessedAttachment | null>(null);
  const [isProcessingFile, setIsProcessingFile] = useState(false);
  const [copiedIndicatorId, setCopiedIndicatorId] = useState<string | null>(null);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; name: string } | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const chatFileInputRef = useRef<HTMLInputElement | null>(null);
  const chatCameraInputRef = useRef<HTMLInputElement | null>(null);

  // Sync messages across components or browser tabs
  useEffect(() => {
    const syncMessages = () => setMessages(loadLocalChatMessages());
    window.addEventListener(CHAT_UPDATED_EVENT, syncMessages);
    window.addEventListener('storage', syncMessages);
    return () => {
      window.removeEventListener(CHAT_UPDATED_EVENT, syncMessages);
      window.removeEventListener('storage', syncMessages);
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, activeFilterChannel]);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = sanitizeBounded(displayName, 60) || (lang === 'bn' ? 'স্যাম্পল টিম' : 'Sample Team');
    const profile: LocalChatProfile = {
      displayName: cleanName,
      designation: sanitizeBounded(designation, 40) || 'Sampleman',
      role: selectedRole,
    };
    setDisplayName(cleanName);
    try {
      localStorage.setItem(LOCAL_CHAT_PROFILE_KEY, JSON.stringify(profile));
    } catch {
      // ignore
    }
    setIsEditingProfile(false);
  };

  const handleAttachFile = async (file: File) => {
    setUiError(null);
    setIsProcessingFile(true);
    try {
      const processed = await processSelectedFile(file);
      setPendingAttachment(processed);
      if (processed.notice) {
        setUiError(processed.notice);
      }
    } catch {
      setUiError(
        lang === 'bn'
          ? 'ফাইল বা ছবিটি প্রসেস করা যায়নি।'
          : 'Could not process the selected file or photo.'
      );
    } finally {
      setIsProcessingFile(false);
    }
  };

  const handlePasteFromInput = async (e: React.ClipboardEvent<HTMLInputElement>) => {
    const { file } = await extractFilesFromDataTransfer(e.clipboardData);
    if (file) {
      e.preventDefault();
      await handleAttachFile(file);
    }
  };

  const handleManualClipboardPaste = async () => {
    setUiError(null);
    try {
      if (navigator.clipboard && 'read' in navigator.clipboard) {
        const items = await navigator.clipboard.read();
        for (const item of items) {
          const imgType = item.types.find((t) => t.startsWith('image/'));
          if (imgType) {
            const blob = await item.getType(imgType);
            const pastedFile = new File([blob], `clipboard_${Date.now()}.png`, {
              type: imageTypeSafe(imgType),
            });
            await handleAttachFile(pastedFile);
            return;
          }
          if (item.types.includes('text/plain')) {
            const blob = await item.getType('text/plain');
            const clipText = (await blob.text()).trim();
            if (clipText) {
              setMessageText((prev) => (prev ? `${prev} ${clipText}` : clipText).slice(0, 1000));
              return;
            }
          }
        }
      }
      if (navigator.clipboard && navigator.clipboard.readText) {
        const clipText = (await navigator.clipboard.readText()).trim();
        if (clipText) {
          setMessageText((prev) => (prev ? `${prev} ${clipText}` : clipText).slice(0, 1000));
          return;
        }
      }
      setUiError(
        lang === 'bn'
          ? 'ক্লিপবোর্ড থেকে সরাসরি পড়তে পারিনি—ইনপুট বক্সে Ctrl+V / পেস্ট ব্যবহার করুন।'
          : 'Press Ctrl+V / Paste directly inside the message box.'
      );
    } catch {
      setUiError(
        lang === 'bn'
          ? 'ব্রাউজার অনুমতি দেয়নি—ইনপুট বক্সে Ctrl+V / পেস্ট চাপুন।'
          : 'Clipboard access blocked—press Ctrl+V / Paste inside the message box.'
      );
    }
  };

  const handleCopyItem = async (id: string, textToCopy: string, imageDataUrl?: string) => {
    let ok = false;
    if (imageDataUrl) {
      ok = await copyImageDataUrlToClipboard(imageDataUrl);
    }
    if (!ok) {
      ok = await copyTextToClipboard(textToCopy);
    }
    if (ok) {
      setCopiedIndicatorId(id);
      setTimeout(() => setCopiedIndicatorId(null), 1800);
    }
  };

  const handleSendMessage = (customText?: string) => {
    setUiError(null);
    const attachment = customText === undefined ? pendingAttachment : null;
    const raw =
      customText !== undefined
        ? customText
        : messageText.trim() ||
          (attachment
            ? attachment.attachmentMime.startsWith('image/')
              ? `📷 ${lang === 'bn' ? 'ছবি পাঠানো হয়েছে' : 'Photo shared'}: ${attachment.attachmentName}`
              : `📎 ${lang === 'bn' ? 'ফাইল পাঠানো হয়েছে' : 'File shared'}: ${attachment.attachmentName}`
            : '');

    const cleanText = sanitizeBounded(raw, 1000);
    if (!cleanText) return;

    pushLocalLiveChatMessage({
      text: cleanText,
      channel: sendChannel,
      senderName: displayName,
      designation,
      senderRole: selectedRole,
      attachmentName: attachment?.attachmentName,
      attachmentMime: attachment?.attachmentMime,
      attachmentSize: attachment?.attachmentSize,
      attachmentData: attachment?.attachmentData,
      copiedText: attachment?.copiedText,
    });

    if (customText === undefined) {
      setMessageText('');
      setPendingAttachment(null);
    }
    setMessages(loadLocalChatMessages());
  };

  const handleStartEdit = (msg: LocalChatMessage) => {
    setEditingMsgId(msg.id);
    setEditingText(msg.text);
    setEditingChannel(msg.channel);
  };

  const handleSaveEdit = (msgId: string) => {
    const cleanText = sanitizeBounded(editingText, 1000);
    if (!cleanText) return;
    const next = messages.map((m) =>
      m.id === msgId
        ? { ...m, text: cleanText, channel: editingChannel, editedAtMs: Date.now() }
        : m
    );
    saveLocalChatMessages(next);
    setMessages(next);
    setEditingMsgId(null);
    setEditingText('');
  };

  const handleDeleteSingleMessage = (msgId: string) => {
    const next = messages.filter((m) => m.id !== msgId);
    saveLocalChatMessages(next);
    setMessages(next);
  };

  const handleClearAllChats = () => {
    saveLocalChatMessages([]);
    setMessages([]);
    setConfirmClearOpen(false);
  };

  const filteredMessages =
    activeFilterChannel === 'all'
      ? messages
      : messages.filter((m) => m.channel === activeFilterChannel);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex flex-col h-[78vh] min-h-[540px] max-h-[820px] w-full bg-white dark:bg-slate-900 shadow-xl rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
        {/* Header */}
        <div className="bg-blue-600 text-white px-4 sm:px-6 py-3.5 flex flex-wrap justify-between items-center gap-3 shadow-md shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center font-bold text-lg shadow-inner shrink-0">
              <MessageSquare className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0">
              <h1 className="text-base md:text-lg font-bold leading-tight truncate">
                {lang === 'bn' ? 'স্যাম্পল সেকশন ফ্লোর চ্যাট ও নোটবোর্ড' : 'Sample Section Floor Chat'}
              </h1>
              <p className="text-xs text-blue-100 mt-0.5 truncate">
                {lang === 'bn'
                  ? `নাম: ${displayName} (${selectedRole === 'Admin' ? 'ইনচার্জ' : 'টিম'}) · ${designation}`
                  : `Name: ${displayName} (${selectedRole}) · ${designation}`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 flex-wrap">
            {messages.length > 0 && (
              <button
                type="button"
                onClick={() => setConfirmClearOpen(true)}
                className="bg-red-500 hover:bg-red-600 text-xs px-3 py-1.5 rounded-lg text-white font-semibold transition shadow-sm flex items-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'সব মুছুন' : 'Clear All'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setIsEditingProfile((prev) => !prev)}
              className="bg-blue-700/60 hover:bg-blue-800 text-white text-xs px-3 py-1.5 rounded-lg font-semibold transition flex items-center gap-1.5"
              title={lang === 'bn' ? 'নাম ও পদবী পরিবর্তন করুন' : 'Edit Profile'}
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'নাম/পদবী সেট' : 'Set Profile'}</span>
            </button>
          </div>
        </div>

        {/* Inline Profile Editor */}
        {isEditingProfile && (
          <form
            onSubmit={handleSaveProfile}
            className="bg-blue-50 dark:bg-slate-800 border-b border-blue-200 dark:border-slate-700 px-4 py-3 grid grid-cols-1 sm:grid-cols-4 gap-2 items-end shrink-0"
          >
            <div>
              <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                {lang === 'bn' ? 'আপনার নাম' : 'Your Name'}
              </label>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                maxLength={60}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                {lang === 'bn' ? 'পদবী' : 'Designation'}
              </label>
              <select
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white"
              >
                {DESIGNATION_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {lang === 'bn' ? opt.bn : opt.en}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                {lang === 'bn' ? 'রোল' : 'Role'}
              </label>
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value as ChatRole)}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white"
              >
                <option value="User">{lang === 'bn' ? 'টিম সদস্য (User)' : 'Team Member'}</option>
                <option value="Admin">{lang === 'bn' ? 'ইনচার্জ / এডমিন' : 'In-charge / Admin'}</option>
              </select>
            </div>
            <button
              type="submit"
              className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold"
            >
              {lang === 'bn' ? 'সেভ করুন' : 'Save Profile'}
            </button>
          </form>
        )}

        {/* Inline Clear Confirmation Banner */}
        {confirmClearOpen && (
          <div className="bg-rose-50 dark:bg-rose-950/60 border-b border-rose-200 dark:border-rose-800 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2 text-xs text-rose-800 dark:text-rose-200 font-semibold">
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>
                {lang === 'bn'
                  ? 'আপনি কি নিশ্চিতভাবে সব চ্যাট মেসেজ মুছে ফেলতে চান?'
                  : 'Are you sure you want to delete all chat messages?'}
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setConfirmClearOpen(false)}
                className="px-3 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold"
              >
                {lang === 'bn' ? 'বাতিল' : 'Cancel'}
              </button>
              <button
                type="button"
                onClick={handleClearAllChats}
                className="px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold"
              >
                {lang === 'bn' ? 'হ্যাঁ, সব মুছুন' : 'Yes, Clear All'}
              </button>
            </div>
          </div>
        )}

        {/* Channel Filter Strip */}
        <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 py-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
          <button
            type="button"
            onClick={() => setActiveFilterChannel('all')}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition whitespace-nowrap ${
              activeFilterChannel === 'all'
                ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            {lang === 'bn' ? `সব মেসেজ (${messages.length})` : `All (${messages.length})`}
          </button>
          {CHANNELS.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => setActiveFilterChannel(ch.id)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition whitespace-nowrap ${
                activeFilterChannel === ch.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {lang === 'bn' ? ch.bn : ch.en}
            </button>
          ))}
        </div>

        {/* Inline Error Alert */}
        {uiError && (
          <div className="bg-rose-50 dark:bg-rose-950/60 border-b border-rose-200 dark:border-rose-800 px-4 py-2 text-xs text-rose-700 dark:text-rose-200 flex items-center justify-between shrink-0">
            <span>{uiError}</span>
            <button
              type="button"
              onClick={() => setUiError(null)}
              className="font-bold underline ml-3"
            >
              OK
            </button>
          </div>
        )}

        {/* Chat Messages Area */}
        <div className="flex-1 p-4 md:p-6 overflow-y-auto space-y-4 bg-slate-50 dark:bg-slate-950/50">
          {filteredMessages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 py-16">
              <Inbox className="w-10 h-10 mb-2 opacity-60" />
              <p className="text-sm font-medium text-center">
                {lang === 'bn'
                  ? 'কোনো মেসেজ নেই। নিচে লিখে বা ছবি/ফাইল দিয়ে প্রথম মেসেজ পাঠান!'
                  : 'No messages yet. Be the first to send a message or photo!'}
              </p>
            </div>
          ) : (
            filteredMessages.map((msg) => {
              const isMe = msg.senderName === displayName;
              const isAdminMsg = msg.senderRole === 'Admin';
              const chMeta = CHANNELS.find((c) => c.id === msg.channel);
              const timeStr = new Date(msg.createdAtMs).toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              });

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} group`}
                >
                  <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                      {msg.senderName}
                    </span>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                        isAdminMsg
                          ? 'bg-red-100 dark:bg-red-950 text-red-600 dark:text-red-300 border border-red-200 dark:border-red-800'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {msg.senderRole}
                    </span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                      · {msg.designation}
                    </span>
                    {chMeta && msg.channel !== 'general' && (
                      <span
                        className={`text-[10px] px-1.5 py-0.2 rounded border font-semibold ${chMeta.badgeClass}`}
                      >
                        {lang === 'bn' ? chMeta.bn : chMeta.en}
                      </span>
                    )}
                  </div>

                  <div className="flex items-end gap-1.5 max-w-[88%] md:max-w-[78%]">
                    {editingMsgId !== msg.id && (
                      <div className="flex items-center gap-0.5 opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition">
                        <button
                          type="button"
                          onClick={() => handleStartEdit(msg)}
                          className="text-slate-400 hover:text-blue-600 p-1 rounded transition"
                          title={lang === 'bn' ? 'মেসেজ এডিট করুন' : 'Edit message'}
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteSingleMessage(msg.id)}
                          className="text-slate-400 hover:text-rose-600 p-1 rounded transition"
                          title={lang === 'bn' ? 'মেসেজ মুছুন' : 'Delete message'}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}

                    {editingMsgId === msg.id ? (
                      <div className="bg-white dark:bg-slate-900 border-2 border-blue-400 rounded-2xl p-2.5 shadow-md space-y-2 min-w-[240px] sm:min-w-[300px]">
                        <div className="flex items-center gap-2">
                          <select
                            value={editingChannel}
                            onChange={(e) => setEditingChannel(e.target.value as ChatChannel)}
                            className="px-2 py-1 border border-slate-300 dark:border-slate-700 rounded-lg text-[11px] font-semibold bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                          >
                            {CHANNELS.map((ch) => (
                              <option key={ch.id} value={ch.id}>
                                {lang === 'bn' ? ch.bn : ch.en}
                              </option>
                            ))}
                          </select>
                          <span className="text-[11px] font-bold text-blue-700 dark:text-blue-300">
                            {lang === 'bn' ? 'মেসেজ এডিট' : 'Edit Message'}
                          </span>
                        </div>
                        <input
                          type="text"
                          value={editingText}
                          onChange={(e) => setEditingText(e.target.value)}
                          maxLength={1000}
                          className="w-full px-3 py-1.5 border border-slate-300 dark:border-slate-700 rounded-lg text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <div className="flex justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => setEditingMsgId(null)}
                            className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-[11px] font-semibold"
                          >
                            {lang === 'bn' ? 'বাতিল' : 'Cancel'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleSaveEdit(msg.id)}
                            disabled={!editingText.trim()}
                            className="px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-[11px] font-bold"
                          >
                            {lang === 'bn' ? 'সেভ' : 'Save'}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div
                        className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed break-words whitespace-pre-wrap space-y-2 ${
                          isMe
                            ? 'bg-blue-600 text-white rounded-br-none shadow-sm'
                            : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-800 rounded-bl-none shadow-sm'
                        }`}
                      >
                        {msg.targetMemberName && (
                          <div
                            className={`text-[10px] font-bold px-2 py-0.5 rounded inline-block ${
                              isMe
                                ? 'bg-blue-500 text-white'
                                : 'bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800'
                            }`}
                          >
                            {lang === 'bn'
                              ? `প্রোফাইল ট্যাগ: ${msg.targetMemberName}`
                              : `Profile: ${msg.targetMemberName}`}
                          </div>
                        )}

                        <div>{msg.text}</div>

                        {msg.attachmentData && msg.attachmentMime?.startsWith('image/') && (
                          <div className="pt-1 space-y-1.5">
                            <img
                              src={msg.attachmentData}
                              alt={msg.attachmentName || 'Photo'}
                              onClick={() =>
                                setLightboxImage({
                                  src: msg.attachmentData!,
                                  name: msg.attachmentName || 'photo.jpg',
                                })
                              }
                              className="max-h-52 rounded-xl border border-black/10 object-cover cursor-pointer hover:opacity-95 transition"
                            />
                            <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
                              <button
                                type="button"
                                onClick={() =>
                                  handleCopyItem(
                                    `${msg.id}-img`,
                                    msg.text,
                                    msg.attachmentData
                                  )
                                }
                                className={`px-2 py-0.5 rounded font-semibold flex items-center gap-1 ${
                                  isMe
                                    ? 'bg-blue-700/80 hover:bg-blue-800 text-white'
                                    : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200'
                                }`}
                              >
                                {copiedIndicatorId === `${msg.id}-img` ? (
                                  <Check className="w-3 h-3" />
                                ) : (
                                  <Copy className="w-3 h-3" />
                                )}
                                <span>
                                  {copiedIndicatorId === `${msg.id}-img`
                                    ? lang === 'bn'
                                      ? 'কপি হয়েছে'
                                      : 'Copied'
                                    : lang === 'bn'
                                    ? 'ছবি কপি'
                                    : 'Copy Photo'}
                                </span>
                              </button>
                              <a
                                href={msg.attachmentData}
                                download={msg.attachmentName || 'sample_photo.jpg'}
                                className={`px-2 py-0.5 rounded font-semibold flex items-center gap-1 ${
                                  isMe
                                    ? 'bg-blue-700/80 hover:bg-blue-800 text-white'
                                    : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200'
                                }`}
                              >
                                <Download className="w-3 h-3" />
                                <span>{lang === 'bn' ? 'ডাউনলোড' : 'Download'}</span>
                              </a>
                            </div>
                          </div>
                        )}

                        {msg.attachmentName && !msg.attachmentMime?.startsWith('image/') && (
                          <div
                            className={`p-2 rounded-xl border text-xs flex items-center justify-between gap-2 ${
                              isMe
                                ? 'bg-blue-700/60 border-blue-400/40 text-white'
                                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100'
                            }`}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <FileText className="w-4 h-4 shrink-0" />
                              <div className="min-w-0">
                                <div className="font-bold truncate">{msg.attachmentName}</div>
                                {msg.attachmentSize !== undefined && (
                                  <div className="text-[10px] opacity-80">
                                    {formatBytes(msg.attachmentSize)}
                                  </div>
                                )}
                              </div>
                            </div>
                            {msg.attachmentData && (
                              <a
                                href={msg.attachmentData}
                                download={msg.attachmentName}
                                className={`px-2 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 shrink-0 ${
                                  isMe
                                    ? 'bg-white text-blue-700'
                                    : 'bg-indigo-600 text-white'
                                }`}
                              >
                                <Download className="w-3 h-3" />
                                <span>{lang === 'bn' ? 'ডাউনলোড' : 'Save'}</span>
                              </a>
                            )}
                          </div>
                        )}

                        {msg.copiedText && (
                          <div
                            className={`p-2 rounded-xl border text-[11px] font-mono max-h-32 overflow-y-auto whitespace-pre-wrap ${
                              isMe
                                ? 'bg-blue-700/50 border-blue-400/40 text-blue-50'
                                : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                            }`}
                          >
                            {msg.copiedText}
                          </div>
                        )}

                        <div className="flex justify-end pt-0.5">
                          <button
                            type="button"
                            onClick={() =>
                              handleCopyItem(
                                msg.id,
                                msg.copiedText ? `${msg.text}\n\n${msg.copiedText}` : msg.text
                              )
                            }
                            className={`text-[10px] px-1.5 py-0.5 rounded flex items-center gap-1 opacity-75 hover:opacity-100 transition ${
                              isMe
                                ? 'text-blue-100 hover:bg-blue-700'
                                : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                            }`}
                            title={lang === 'bn' ? 'মেসেজ/ফাইল কপি করুন' : 'Copy text'}
                          >
                            {copiedIndicatorId === msg.id ? (
                              <Check className="w-3 h-3" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                            <span>
                              {copiedIndicatorId === msg.id
                                ? lang === 'bn'
                                  ? 'কপি ✓'
                                  : 'Copied'
                                : lang === 'bn'
                                ? 'কপি'
                                : 'Copy'}
                            </span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  <span className="text-[10px] text-slate-400 mt-1 px-1">
                    {timeStr}
                    {msg.editedAtMs ? (lang === 'bn' ? ' · (সম্পাদিত)' : ' · (edited)') : ''}
                  </span>
                </div>
              );
            })
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Pending Attachment Preview Bar */}
        {pendingAttachment && (
          <div className="px-4 py-2.5 bg-indigo-50 dark:bg-indigo-950/50 border-t border-indigo-200 dark:border-indigo-800 flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              {pendingAttachment.attachmentData &&
              pendingAttachment.attachmentMime.startsWith('image/') ? (
                <img
                  src={pendingAttachment.attachmentData}
                  alt={pendingAttachment.attachmentName}
                  className="w-12 h-12 rounded-lg object-cover border border-indigo-300 shrink-0"
                />
              ) : (
                <div className="w-10 h-10 rounded-lg bg-indigo-600 text-white flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
              )}
              <div className="min-w-0 text-xs">
                <div className="font-bold text-indigo-950 dark:text-indigo-100 truncate">
                  {pendingAttachment.attachmentName}
                </div>
                <div className="text-[11px] text-indigo-700 dark:text-indigo-300">
                  {formatBytes(pendingAttachment.attachmentSize)} ·{' '}
                  {lang === 'bn' ? 'পাঠানোর জন্য প্রস্তুত' : 'Ready to send'}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setPendingAttachment(null)}
              className="p-1.5 rounded-lg bg-white dark:bg-slate-800 hover:bg-rose-50 text-slate-500 hover:text-rose-600 border border-indigo-200 dark:border-slate-700"
              title={lang === 'bn' ? 'বাতিল করুন' : 'Remove attachment'}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Quick Sample Room Floor Presets */}
        <div className="px-4 py-2 bg-slate-50 dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800 flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
          <Sparkles className="w-3.5 h-3.5 text-blue-500 shrink-0" />
          {(lang === 'bn' ? QUICK_MESSAGES_BN : QUICK_MESSAGES_EN).map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => handleSendMessage(preset)}
              className="text-[11px] bg-white dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950 text-slate-700 dark:text-slate-200 hover:text-blue-700 border border-slate-200 dark:border-slate-700 px-2.5 py-1 rounded-full transition whitespace-nowrap shrink-0"
            >
              {preset}
            </button>
          ))}
        </div>

        {/* Message Input Area with Camera, File & Paste */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="p-3 sm:p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2 shrink-0"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <select
                value={sendChannel}
                onChange={(e) => setSendChannel(e.target.value as ChatChannel)}
                aria-label="Message topic"
                className="px-2.5 py-1.5 border border-slate-300 dark:border-slate-700 rounded-lg text-xs font-semibold bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {CHANNELS.map((ch) => (
                  <option key={ch.id} value={ch.id}>
                    {lang === 'bn' ? ch.bn : ch.en}
                  </option>
                ))}
              </select>

              <input
                ref={chatCameraInputRef}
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
                onClick={() => chatCameraInputRef.current?.click()}
                className="px-2.5 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800 text-xs font-bold flex items-center gap-1 transition"
              >
                <Camera className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>{lang === 'bn' ? 'ছবি তুলুন' : 'Camera'}</span>
              </button>

              <input
                ref={chatFileInputRef}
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
                onClick={() => chatFileInputRef.current?.click()}
                className="px-2.5 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 hover:bg-indigo-100 text-indigo-800 dark:text-indigo-200 border border-indigo-200 dark:border-indigo-800 text-xs font-bold flex items-center gap-1 transition"
              >
                <Paperclip className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                <span>{lang === 'bn' ? 'ফাইল / ছবি' : 'File / Photo'}</span>
              </button>

              <button
                type="button"
                disabled={isProcessingFile}
                onClick={handleManualClipboardPaste}
                className="px-2.5 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/50 hover:bg-amber-100 text-amber-900 dark:text-amber-200 border border-amber-200 dark:border-amber-800 text-xs font-bold flex items-center gap-1 transition"
                title={lang === 'bn' ? 'কপি করা ফাইল/ছবি/টেক্সট পেস্ট করুন' : 'Paste copied file/photo/text'}
              >
                <ClipboardPaste className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                <span>{lang === 'bn' ? 'পেস্ট করুন' : 'Paste'}</span>
              </button>
            </div>

            {isProcessingFile && (
              <span className="text-[11px] font-semibold text-indigo-600">
                {lang === 'bn' ? 'ফাইল তৈরি হচ্ছে...' : 'Processing...'}
              </span>
            )}
          </div>

          <div className="flex-1 flex gap-2 items-center">
            <input
              type="text"
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              onPaste={handlePasteFromInput}
              maxLength={1000}
              placeholder={
                lang === 'bn'
                  ? 'কমেন্ট লিখুন অথবা কপি করা ছবি/টেক্সট এখানে Ctrl+V পেস্ট করুন...'
                  : 'Type a comment or paste a copied photo/text (Ctrl+V)...'
              }
              className="flex-1 px-4 py-3 border border-slate-300 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:bg-white transition"
            />
            <button
              type="submit"
              disabled={isProcessingFile || (!messageText.trim() && !pendingAttachment)}
              className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-5 py-3 rounded-xl font-semibold transition shadow-md shadow-blue-600/20 flex items-center justify-center gap-1.5 text-sm shrink-0"
            >
              <span>{lang === 'bn' ? 'পাঠান' : 'Send'}</span>
              <Send className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>

      {/* Image Lightbox Modal */}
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

function imageTypeSafe(mime: string): string {
  return mime && mime.startsWith('image/') ? mime : 'image/png';
}
