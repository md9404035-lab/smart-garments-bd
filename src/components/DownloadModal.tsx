import React, { useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { Language } from '../utils/translations';
import { EMBROIDERY_PRINT_WASH_CATALOG } from '../data/embroideryPrintWashCatalog';
import {
  MACHINE_TIMING_SPECS,
  SPARE_PARTS_CATALOG,
  PARTS_PARTY_DIRECTORY,
} from '../data/machineTimingAndParts';
import {
  Download,
  X,
  Smartphone,
  Monitor,
  Share2,
  Check,
  Copy,
  ExternalLink,
  Layers,
  FileCode2,
  AlertTriangle,
  FolderArchive,
  Globe,
  GitBranch,
  CheckCircle2,
} from 'lucide-react';
import { Sample } from '../types/sample';
import JSZip from 'jszip';
import {
  getShareableAppUrl,
  getWhatsAppShareUrl,
  isRunningInDevPreview,
  getSavedPublicUrl,
  saveCustomPublicUrl,
} from '../utils/shareLink';
import {
  CAPACITOR_CONFIG_JSON,
  GITHUB_APK_WORKFLOW_YML,
  generateFullGitHubApkZip,
} from '../utils/githubZipExport';

export type DownloadModalTab = 'share' | 'install' | 'files' | 'github-apk';

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  samples: Sample[];
  initialTab?: DownloadModalTab;
}

export const DownloadModal: React.FC<DownloadModalProps> = ({
  isOpen,
  onClose,
  lang,
  samples,
  initialTab = 'share',
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedHtml, setCopiedHtml] = useState(false);
  const [activeTab, setActiveTab] = useState<DownloadModalTab>(initialTab);
  const [isZipping, setIsZipping] = useState(false);
  const [showHtmlCode, setShowHtmlCode] = useState(false);
  const [customUrlInput, setCustomUrlInput] = useState('');
  const [urlSavedNotice, setUrlSavedNotice] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);
  const [copiedWorkflow, setCopiedWorkflow] = useState(false);
  const [copiedCapacitor, setCopiedCapacitor] = useState(false);
  const [isBuildingGithubZip, setIsBuildingGithubZip] = useState(false);

  const handleDownloadFullGitHubZip = async () => {
    setIsBuildingGithubZip(true);
    setDownloadError(null);
    setDownloadSuccess(null);
    try {
      const { blob, fileCount } = await generateFullGitHubApkZip();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'smart_sample_room_github_apk_project.zip';
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }, 300);
      setDownloadSuccess(
        lang === 'bn'
          ? `সম্পূর্ণ GitHub-রেডি প্রোজেক্ট ZIP (${fileCount}টি ফাইল) ডাউনলোড হয়েছে! আনজিপ করে GitHub-এ আপলোড করুন।`
          : `Full GitHub-ready source ZIP (${fileCount} files) downloaded! Unzip and push to GitHub.`
      );
    } catch (err) {
      console.error(err);
      setDownloadError(
        lang === 'bn'
          ? 'প্রিভিউ ফ্রেম ডাউনলোড আটকে দিলে "বড় ব্রাউজার ট্যাবে খুলুন" দিয়ে ডাউনলোড দিন।'
          : 'Download blocked in preview frame. Open in full browser tab to download.'
      );
    } finally {
      setIsBuildingGithubZip(false);
    }
  };

  const copyPlainText = async (text: string, onSuccess: () => void) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        throw new Error('no clipboard');
      }
      onSuccess();
    } catch {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        onSuccess();
      } catch {
        // Ignore
      }
    }
  };

  React.useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      setDownloadError(null);
      setDownloadSuccess(null);
      setCopiedHtml(false);
      setShowHtmlCode(false);
      setUrlSavedNotice(false);
      setCustomUrlInput(getSavedPublicUrl());
    }
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  const isInsideIframe = typeof window !== 'undefined' && window.self !== window.top;
  const isDevSession = isRunningInDevPreview();

  const publicAppUrl = getShareableAppUrl();
  const currentBrowserUrl = typeof window !== 'undefined' ? window.location.href : publicAppUrl;
  const hasSavedCustomUrl = Boolean(getSavedPublicUrl());
  const whatsappShareUrl = getWhatsAppShareUrl(lang, publicAppUrl);

  const handleSaveCustomUrl = () => {
    const cleaned = saveCustomPublicUrl(customUrlInput);
    setCustomUrlInput(cleaned);
    setUrlSavedNotice(true);
    setTimeout(() => setUrlSavedNotice(false), 2500);
  };

  const handleCopyLink = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(publicAppUrl);
      } else {
        throw new Error('no clipboard');
      }
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      try {
        const ta = document.createElement('textarea');
        ta.value = publicAppUrl;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 2500);
      } catch {
        setDownloadError(
          lang === 'bn'
            ? 'লিংক কপি করা যায়নি। উপরের বক্স থেকে ম্যানুয়ালি কপি করুন।'
            : 'Could not copy link automatically. Copy from the input box above.'
        );
      }
    }
  };

  // Build 100% Zero-CDN Standalone Interactive Offline HTML File (works on ANY mobile browser offline)
  const buildStandaloneHtml = () => {
    const safeSamplesJson = JSON.stringify(samples).replace(/<\//g, '<\\/');
    const safeGuideJson = JSON.stringify(
      EMBROIDERY_PRINT_WASH_CATALOG.map((item) => ({
        id: item.id,
        category: item.category,
        nameBn: item.nameBn,
        shortTagBn: item.shortTagBn,
        appearanceBn: item.appearanceBn,
        fabricsSuitedBn: item.fabricsSuitedBn,
        technicalSpecBn: item.technicalSpecBn,
        qualityCheckBn: item.qualityCheckBn,
        rejectCausesBn: item.rejectCausesBn,
      }))
    ).replace(/<\//g, '<\\/');
    const safeTimingJson = JSON.stringify(
      MACHINE_TIMING_SPECS.map(({ imageUrl: _img, ...rest }) => rest)
    ).replace(/<\//g, '<\\/');
    const safePartsJson = JSON.stringify(
      SPARE_PARTS_CATALOG.map(({ imageUrl: _img, ...rest }) => rest)
    ).replace(/<\//g, '<\\/');
    const safePartiesJson = JSON.stringify(
      PARTS_PARTY_DIRECTORY.map(({ imageUrl: _img, ...rest }) => rest)
    ).replace(/<\//g, '<\\/');

    return `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Smart Garments Academy — অফলাইন মোবাইল অ্যাপ (আসাদুল ইসলাম)</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Noto Sans Bengali", Arial, sans-serif; background: #f1f5f9; color: #0f172a; line-height: 1.5; }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }
    header { background: #0f172a; color: #fff; border-bottom: 1px solid #1e293b; position: sticky; top: 0; z-index: 40; box-shadow: 0 4px 12px rgba(15,23,42,.2); }
    .container { max-width: 1120px; margin: 0 auto; padding: 14px 16px; }
    .hdr-inner { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; }
    .brand { display: flex; align-items: center; gap: 10px; }
    .logo { background: #4f46e5; color: #fff; width: 34px; height: 34px; border-radius: 9px; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 16px; }
    .brand h1 { font-size: 16px; font-weight: 800; }
    .brand p { font-size: 11px; color: #a5b4fc; }
    .btn { border: 0; border-radius: 9px; padding: 8px 12px; font-size: 12px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 6px; transition: opacity .15s; text-decoration: none; }
    .btn:hover { opacity: .9; }
    .btn-dark { background: #0f172a; color: #fff; }
    .btn-indigo { background: #4f46e5; color: #fff; }
    .btn-emerald { background: #059669; color: #fff; }
    .btn-rose { background: #fff1f2; color: #be123c; border: 1px solid #fecdd3; }
    .btn-amber { background: rgba(245,158,11,.2); color: #fcd34d; border: 1px solid rgba(245,158,11,.35); }
    .card { background: #fff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 16px; box-shadow: 0 1px 3px rgba(15,23,42,.04); margin-bottom: 18px; }
    .notice { background: #ecfdf5; border: 1px solid #a7f3d0; color: #064e3b; border-radius: 14px; padding: 14px 16px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 18px; font-size: 12px; }
    .section-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; border-bottom: 1px solid #f1f5f9; padding-bottom: 12px; margin-bottom: 14px; }
    .section-head h2 { font-size: 16px; font-weight: 800; color: #0f172a; }
    .section-head p { font-size: 12px; color: #64748b; }
    .pills { display: flex; flex-wrap: wrap; gap: 6px; }
    .pill { padding: 6px 10px; border-radius: 9px; border: 1px solid #cbd5e1; background: #f8fafc; color: #334155; font-size: 11px; font-weight: 700; cursor: pointer; }
    .pill.active { background: #0f172a; color: #fff; border-color: #0f172a; }
    .pill.rej.active { background: #e11d48; color: #fff; border-color: #e11d48; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(270px, 1fr)); gap: 12px; }
    .sample-card { border: 1px solid #e2e8f0; background: #f8fafc; border-radius: 12px; padding: 13px; font-size: 12px; display: flex; flex-direction: column; gap: 7px; }
    .sample-card.rejected { background: #fff1f2; border-color: #fda4af; }
    .badge { padding: 3px 8px; border-radius: 6px; font-size: 11px; font-weight: 800; background: #fff; border: 1px solid #e2e8f0; color: #1e293b; }
    .badge.rejected { background: #e11d48; color: #fff; border-color: #e11d48; }
    .form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; margin-bottom: 14px; }
    label { display: block; font-size: 11px; font-weight: 700; color: #475569; margin-bottom: 4px; }
    input, select { width: 100%; border: 1px solid #cbd5e1; border-radius: 9px; padding: 8px 10px; font-size: 12px; background: #fff; color: #0f172a; }
    .qc-out { margin-top: 10px; padding: 11px 13px; border-radius: 10px; font-size: 12px; font-weight: 700; display: none; }
    .qc-out.pass { display: block; background: #ecfdf5; color: #065f46; border: 1px solid #a7f3d0; }
    .qc-out.fail { display: block; background: #fff1f2; color: #9f1239; border: 1px solid #fecdd3; }
    .frac-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(105px, 1fr)); gap: 10px; text-align: center; }
    .frac-box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 10px; font-size: 12px; }
    .frac-box strong { display: block; font-size: 15px; color: #4338ca; }
    .guide-card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 13px; font-size: 12px; display: flex; flex-direction: column; gap: 6px; }
    .guide-spec { background: #fff; border: 1px solid #e2e8f0; border-radius: 8px; padding: 7px 9px; font-size: 11px; }
  </style>
</head>
<body>
  <header>
    <div class="container hdr-inner">
      <div class="brand">
        <div class="logo">✂</div>
        <div>
          <h1>Smart Garments Academy</h1>
          <p>ডেভেলপার: আসাদুল ইসলাম • অফলাইন HTML</p>
        </div>
      </div>
      <a href="${publicAppUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-amber">ক্লাউড ভার্সন ↗</a>
    </div>
  </header>

  <main class="container">
    <div class="notice">
      <div>
        <strong style="display:block;font-size:13px;">✓ অফলাইন মোবাইল HTML মোড চালু আছে (No Internet Required)</strong>
        এই একক ফাইলে আপনার ${samples.length}টি স্যাম্পল, ১১টি স্টেজ (কাটিং, প্রিন্টিং, এমব্রয়ডারি, স্যুইং, ওয়াশ, QC ও রিজেক্ট), QC চেকার এবং ৩৮টি প্রিন্ট-এমব্রয়ডারি-ওয়াশ গাইড সংযুক্ত আছে।
      </div>
    </div>

    <!-- Section 1: Floor Sample Board & Stage-wise Reject -->
    <section class="card">
      <div class="section-head">
        <div>
          <h2>১. ফ্লোর স্যাম্পল বোর্ড ও স্টেজ রিজেক্ট ট্র্যাকার</h2>
          <p>স্টেজ বাছাই করুন, নতুন স্যাম্পল যোগ করুন বা যেকোনো স্টেজে Reject / Restore করুন</p>
        </div>
        <div id="stage-filters" class="pills"></div>
      </div>

      <div class="form-grid" style="background:#f8fafc;padding:10px;border-radius:12px;border:1px solid #e2e8f0;">
        <input id="add-id" type="text" placeholder="SR নং (যেমন: SR-9035)">
        <input id="add-style" type="text" placeholder="স্টাইল ও বায়ার নাম">
        <input id="add-op" type="text" placeholder="অপারেটর / স্যাম্পলম্যান">
        <select id="add-stage">
          <option value="Cutting">কাটিং (Cutting)</option>
          <option value="Printing">প্রিন্টিং (Printing)</option>
          <option value="Embroidery">এমব্রয়ডারি (Embroidery)</option>
          <option value="Sewing">স্যুইং (Sewing)</option>
          <option value="Wash">ওয়াশ (Wash)</option>
          <option value="Finishing">ফিনিশিং (Finishing)</option>
          <option value="QC">QC অডিট (QC)</option>
        </select>
        <button onclick="addOfflineSample()" class="btn btn-indigo">+ স্যাম্পল যোগ</button>
      </div>

      <div id="samples-grid" class="grid"></div>
    </section>

    <!-- Section 2: Measurement QC Checker -->
    <section class="card">
      <div class="section-head">
        <div>
          <h2>২. মেজারমেন্ট QC টলারেন্স ও রিজেক্ট চেকার</h2>
          <p>রিকোয়ার্ড মাপ, টলারেন্স (±) এবং তৈরি মাপ দিয়ে সাথে সাথে Pass / Reject দেখুন</p>
        </div>
      </div>
      <div class="form-grid">
        <div>
          <label>বায়ার স্পেক (cm)</label>
          <input id="qc-spec" type="number" step="0.1" value="52.0" class="mono">
        </div>
        <div>
          <label>টলারেন্স (± cm)</label>
          <input id="qc-tol" type="number" step="0.1" value="0.5" class="mono">
        </div>
        <div>
          <label>তৈরি মাপ (cm)</label>
          <input id="qc-act" type="number" step="0.1" value="52.8" class="mono">
        </div>
        <div style="display:flex;align-items:flex-end;">
          <button onclick="checkQC()" class="btn btn-indigo" style="width:100%;">QC যাচাই করুন</button>
        </div>
      </div>
      <div id="qc-output" class="qc-out"></div>
    </section>

    <!-- Section 3: Print, Embroidery & Wash Guide -->
    <section class="card">
      <div class="section-head">
        <div>
          <h2>৩. ১২ প্রকার এমব্রয়ডারি, ১৪ প্রকার প্রিন্টিং ও ১২ প্রকার ওয়াশ গাইড</h2>
          <p>কাপড়ের ধরন, মেশিন/মেস/তাপমাত্রা ও রিজেক্ট হওয়ার কারণ</p>
        </div>
        <div id="guide-filters" class="pills"></div>
      </div>
      <div id="guide-grid" class="grid"></div>
    </section>

    <!-- Section 4: Fraction Reference -->
    <section class="card">
      <div class="section-head">
        <h2>৪. ফিতার ভগ্নাংশ ⇄ সেন্টিমিটার চার্ট</h2>
      </div>
      <div class="frac-grid mono">
        <div class="frac-box"><strong>1/16"</strong><span>0.159 cm</span></div>
        <div class="frac-box"><strong>1/8"</strong><span>0.318 cm</span></div>
        <div class="frac-box"><strong>1/4"</strong><span>0.635 cm</span></div>
        <div class="frac-box"><strong>3/8"</strong><span>0.953 cm</span></div>
        <div class="frac-box"><strong>1/2"</strong><span>1.270 cm</span></div>
        <div class="frac-box"><strong>1"</strong><span>2.540 cm</span></div>
      </div>
    </section>

    <!-- Section 5: Sewing Machine Timing, OEM Spare Parts & Parts Party Directory -->
    <section class="card">
      <div class="section-head">
        <div>
          <h2>৫. সুইং মেশিন টাইমিং, আসল পার্টস কোড ও পার্টস পার্টি</h2>
          <p>সব গার্মেন্টস মেশিনের টাইমিং (mm), OEM পার্ট নং ও পার্টস সাপ্লায়ার জোন</p>
        </div>
      </div>
      <div id="timing-grid" class="grid" style="margin-bottom:16px;"></div>
      <div class="section-head"><h2>স্পেয়ার পার্টস ও পার্ট নাম্বার</h2></div>
      <div id="parts-grid" class="grid" style="margin-bottom:16px;"></div>
      <div class="section-head"><h2>পার্টস পার্টি ও বাংলাদেশের প্রধান মার্কেট</h2></div>
      <div id="parties-grid" class="grid"></div>
    </section>
  </main>

  <script>
    const INITIAL_DATA = ${safeSamplesJson};
    const GUIDES = ${safeGuideJson};
    const TIMINGS = ${safeTimingJson};
    const PARTS = ${safePartsJson};
    const PARTIES = ${safePartiesJson};
    const STORE_KEY = 'smart_garments_offline_html_v2';
    let SAMPLES = INITIAL_DATA;
    try {
      const saved = localStorage.getItem(STORE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length) SAMPLES = parsed;
      }
    } catch (e) {}

    let activeStage = 'All';
    let activeGuideCat = 'all';

    const STAGES = [
      { id: 'All', label: 'সব' },
      { id: 'Cutting', label: 'কাটিং' },
      { id: 'Printing', label: 'প্রিন্টিং' },
      { id: 'Embroidery', label: 'এমব্রয়ডারি' },
      { id: 'Sewing', label: 'স্যুইং' },
      { id: 'Wash', label: 'ওয়াশ' },
      { id: 'Finishing', label: 'ফিনিশিং' },
      { id: 'QC', label: 'QC অডিট' },
      { id: 'Ready', label: 'রেডি' },
      { id: 'Delivered', label: 'ডেলিভারি' },
      { id: 'Rejected', label: 'রিজেক্ট' }
    ];

    const STAGE_FLOW = ['Cutting', 'Printing', 'Embroidery', 'Sewing', 'Wash', 'Finishing', 'QC', 'Ready', 'Delivered'];

    function persist() {
      try { localStorage.setItem(STORE_KEY, JSON.stringify(SAMPLES)); } catch (e) {}
    }

    function esc(str) {
      return String(str || '').replace(/[&<>"']/g, function(m) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
      });
    }

    function renderSamples() {
      const filterBar = document.getElementById('stage-filters');
      filterBar.innerHTML = STAGES.map(function(st) {
        const count = st.id === 'All' ? SAMPLES.length : SAMPLES.filter(function(s) { return s.status === st.id; }).length;
        const active = activeStage === st.id;
        return '<button onclick="activeStage=\\'' + st.id + '\\';renderSamples()" class="pill ' +
          (st.id === 'Rejected' ? 'rej ' : '') + (active ? 'active' : '') + '">' + st.label + ' (' + count + ')</button>';
      }).join('');

      const list = activeStage === 'All' ? SAMPLES : SAMPLES.filter(function(s) { return s.status === activeStage; });
      const grid = document.getElementById('samples-grid');
      if (!list.length) {
        grid.innerHTML = '<div style="grid-column:1/-1;padding:20px;text-align:center;font-size:12px;color:#64748b;border:1px dashed #cbd5e1;border-radius:12px;">এই স্টেজে কোনো স্যাম্পল নেই</div>';
        return;
      }
      grid.innerHTML = list.map(function(s) {
        const idx = SAMPLES.findIndex(function(x) { return x.id === s.id; });
        const isRej = s.status === 'Rejected';
        return '<div class="sample-card ' + (isRej ? 'rejected' : '') + '">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">' +
            '<span class="mono" style="font-weight:800;color:#4338ca;">' + esc(s.id) + ' · ' + esc(s.buyer) + '</span>' +
            '<span class="badge ' + (isRej ? 'rejected' : '') + '">' + esc(s.status) + '</span>' +
          '</div>' +
          '<div style="font-weight:800;font-size:14px;color:#0f172a;">' + esc(s.styleName) + '</div>' +
          '<div style="color:#475569;">স্টাইল: <span class="mono">' + esc(s.styleNo) + '</span> · সাইজ: ' + esc(s.size) + '</div>' +
          '<div style="color:#475569;">স্যাম্পলম্যান: ' + esc(s.sampleman) + '</div>' +
          (s.fabricGsm ? '<div style="color:#64748b;">ফেব্রিক: ' + esc(s.fabricGsm) + '</div>' : '') +
          (isRej
            ? '<div style="padding:8px;border-radius:8px;background:#ffe4e6;color:#881337;font-weight:700;">রিজেক্ট (' + esc(s.rejectedFromStage || 'QC') + '): ' + esc(s.rejectReason || s.rejectCategory || 'সমস্যা') + '</div>' +
              '<button onclick="restoreItem(' + idx + ')" class="btn btn-emerald">↺ আগের স্টেজে ফেরত (' + esc(s.rejectedFromStage || 'Cutting') + ')</button>'
            : '<div style="display:flex;gap:6px;margin-top:4px;">' +
                '<button onclick="nextStage(' + idx + ')" class="btn btn-dark" style="flex:1;">পরবর্তী স্টেজ ➔</button>' +
                '<button onclick="rejectItem(' + idx + ')" class="btn btn-rose">✕ Reject</button>' +
              '</div>') +
        '</div>';
      }).join('');
    }

    function addOfflineSample() {
      const id = (document.getElementById('add-id').value || '').trim() || ('SR-' + Math.floor(9030 + Math.random() * 900));
      const styleName = (document.getElementById('add-style').value || '').trim() || 'New Garment Sample';
      const sampleman = (document.getElementById('add-op').value || '').trim() || 'Sample Team';
      const status = document.getElementById('add-stage').value || 'Cutting';
      SAMPLES.unshift({ id: id, buyer: 'Buyer', styleName: styleName, styleNo: 'NEW-01', size: 'M', sampleman: sampleman, status: status, fabricGsm: 'Cotton 180 GSM' });
      persist();
      renderSamples();
    }

    function nextStage(idx) {
      if (idx < 0 || !SAMPLES[idx]) return;
      const cur = STAGE_FLOW.indexOf(SAMPLES[idx].status);
      if (cur >= 0 && cur < STAGE_FLOW.length - 1) {
        SAMPLES[idx].status = STAGE_FLOW[cur + 1];
        persist();
        renderSamples();
      }
    }

    function rejectItem(idx) {
      if (idx < 0 || !SAMPLES[idx]) return;
      const reason = prompt(SAMPLES[idx].status + ' স্টেজে রিজেক্টের কারণ লিখুন:', 'শ্রিঙ্কেজ / কাপড় / প্রিন্ট বা এমব্রয়ডারি ত্রুটি');
      if (!reason) return;
      SAMPLES[idx].rejectedFromStage = SAMPLES[idx].status;
      SAMPLES[idx].rejectReason = reason;
      SAMPLES[idx].status = 'Rejected';
      persist();
      renderSamples();
    }

    function restoreItem(idx) {
      if (idx < 0 || !SAMPLES[idx]) return;
      SAMPLES[idx].status = SAMPLES[idx].rejectedFromStage || 'Cutting';
      SAMPLES[idx].rejectReason = '';
      SAMPLES[idx].rejectedFromStage = '';
      persist();
      renderSamples();
    }

    function renderGuides() {
      const cats = [
        { id: 'all', label: 'সব (৩৮)' },
        { id: 'embroidery', label: 'এমব্রয়ডারি (১২)' },
        { id: 'printing', label: 'প্রিন্টিং (১৪)' },
        { id: 'wash', label: 'ওয়াশ (১২)' }
      ];
      document.getElementById('guide-filters').innerHTML = cats.map(function(c) {
        return '<button onclick="activeGuideCat=\\'' + c.id + '\\';renderGuides()" class="pill ' +
          (activeGuideCat === c.id ? 'active' : '') + '">' + c.label + '</button>';
      }).join('');

      const list = activeGuideCat === 'all' ? GUIDES : GUIDES.filter(function(g) { return g.category === activeGuideCat; });
      document.getElementById('guide-grid').innerHTML = list.map(function(g) {
        return '<div class="guide-card">' +
          '<div style="font-size:10px;font-weight:800;text-transform:uppercase;color:#4f46e5;">' + esc(g.category) + ' · ' + esc(g.shortTagBn) + '</div>' +
          '<div style="font-weight:800;font-size:14px;color:#0f172a;">' + esc(g.nameBn) + '</div>' +
          '<p style="color:#334155;">' + esc(g.appearanceBn) + '</p>' +
          '<p style="color:#475569;"><strong>কাপড়:</strong> ' + esc(g.fabricsSuitedBn) + '</p>' +
          '<div class="guide-spec mono">' + esc(g.technicalSpecBn) + '</div>' +
          '<p style="color:#065f46;"><strong>QC:</strong> ' + esc(g.qualityCheckBn) + '</p>' +
          '<p style="color:#9f1239;"><strong>রিজেক্ট ঝুঁকি:</strong> ' + esc(g.rejectCausesBn) + '</p>' +
        '</div>';
      }).join('');
    }

    function checkQC() {
      const spec = parseFloat(document.getElementById('qc-spec').value) || 0;
      const tol = Math.abs(parseFloat(document.getElementById('qc-tol').value) || 0);
      const act = parseFloat(document.getElementById('qc-act').value);
      const out = document.getElementById('qc-output');
      out.className = 'qc-out';
      if (isNaN(act)) return;
      const diff = Number((act - spec).toFixed(2));
      const pass = Math.abs(diff) <= tol;
      if (pass) {
        out.className = 'qc-out pass';
        out.textContent = '✓ PASS: বিচ্যুতি ' + (diff > 0 ? '+' : '') + diff + ' cm (টলারেন্স ±' + tol + ' cm এর ভেতরে)';
      } else {
        out.className = 'qc-out fail';
        out.textContent = '✗ FAIL / REJECT: বিচ্যুতি ' + (diff > 0 ? '+' : '') + diff + ' cm (টলারেন্স ±' + tol + ' cm অতিক্রম করেছে)';
      }
    }

    function getTimingSvg(key) {
      if (key === 'snls' || key === 'digital_snls' || key === 'normal_brother_juki') {
        const subTxt = key === 'normal_brother_juki'
          ? 'Juki ২.০ mm vs Brother ২.৪ mm রাইজ'
          : key === 'digital_snls'
          ? 'স্টেপ-ফিড: ০.৭–১.০ mm | শর্ট-টেইল ৩mm'
          : 'ফিড ডগ: ০.৮–১.০ mm';
        return '<svg viewBox="0 0 280 110" style="width:100%;height:110px;background:#0f172a;border-radius:8px;margin:4px 0;"><rect x="20" y="42" width="100" height="6" fill="#475569"/><rect x="150" y="42" width="110" height="6" fill="#475569"/><rect x="131" y="8" width="8" height="68" rx="3" fill="#e2e8f0"/><path d="M141 64 C156 58 182 62 192 80 C196 92 184 102 162 102 L162 90 C176 90 180 78 172 72 C164 66 150 66 141 64 Z" fill="#f59e0b"/><text x="16" y="28" fill="#fbbf24" font-size="10" font-weight="bold">রাইজ: ২.০–২.৪ mm | গ্যাপ: ০.০৫–০.০৮ mm</text><text x="16" y="96" fill="#38bdf8" font-size="9.5" font-weight="bold">' + subTxt + '</text></svg>';
      }
      if (key === 'twin_needle') {
        return '<svg viewBox="0 0 280 110" style="width:100%;height:110px;background:#0f172a;border-radius:8px;margin:4px 0;"><rect x="96" y="10" width="7" height="58" rx="2" fill="#e2e8f0"/><rect x="176" y="10" width="7" height="58" rx="2" fill="#e2e8f0"/><circle cx="78" cy="78" r="20" fill="none" stroke="#f59e0b" stroke-width="3"/><circle cx="202" cy="78" r="20" fill="none" stroke="#f59e0b" stroke-width="3"/><text x="12" y="24" fill="#fbbf24" font-size="10" font-weight="bold">২ নিডেল সমান: ২.০–২.২ mm রাইজ</text><text x="14" y="102" fill="#38bdf8" font-size="9.5" font-weight="bold">বাম ও ডান উভয় হুক গ্যাপ: ০.০৫–০.০৮ mm</text></svg>';
      }
      if (key === 'kansai') {
        return '<svg viewBox="0 0 280 110" style="width:100%;height:110px;background:#0f172a;border-radius:8px;margin:4px 0;"><rect x="76" y="10" width="5" height="54" fill="#e2e8f0"/><rect x="102" y="10" width="5" height="54" fill="#e2e8f0"/><rect x="128" y="10" width="5" height="54" fill="#e2e8f0"/><rect x="154" y="10" width="5" height="54" fill="#e2e8f0"/><circle cx="232" cy="40" r="16" fill="#64748b" stroke="#34d399" stroke-width="2"/><text x="12" y="24" fill="#fbbf24" font-size="10" font-weight="bold">সব নিডেল এক লেভেল: ২.৪–২.৮ mm</text><text x="12" y="98" fill="#38bdf8" font-size="9.5" font-weight="bold">লুপার গ্যাপ: ০.০৫–০.১০ mm + রিয়ার পুলার</text></svg>';
      }
      if (key === 'zigzag' || key === 'picot_blindstitch') {
        const topMsg = key === 'picot_blindstitch' ? 'পিকো / ব্লাইন্ড বাঁকা নিডেল ও ক্রোশে লুপার' : 'বাম-ডান থ্রো (8–10mm): ২.২ mm রাইজ';
        return '<svg viewBox="0 0 280 110" style="width:100%;height:110px;background:#0f172a;border-radius:8px;margin:4px 0;"><rect x="96" y="10" width="7" height="54" fill="#94a3b8" stroke-dasharray="2 2"/><rect x="174" y="10" width="7" height="54" fill="#e2e8f0"/><circle cx="140" cy="78" r="22" fill="none" stroke="#f59e0b" stroke-width="3"/><text x="12" y="24" fill="#fbbf24" font-size="10" font-weight="bold">' + topMsg + '</text><text x="14" y="102" fill="#38bdf8" font-size="9.5" font-weight="bold">উভয় থ্রোতে হুক/লুপার গ্যাপ: ০.০৫–০.১০ mm</text></svg>';
      }
      if (key === 'pattern_ams') {
        return '<svg viewBox="0 0 280 110" style="width:100%;height:110px;background:#0f172a;border-radius:8px;margin:4px 0;"><rect x="28" y="34" width="224" height="12" rx="3" fill="#38bdf8" opacity="0.35"/><rect x="136" y="8" width="8" height="56" fill="#e2e8f0"/><circle cx="140" cy="80" r="20" fill="none" stroke="#f59e0b" stroke-width="3"/><text x="12" y="24" fill="#fbbf24" font-size="10" font-weight="bold">X-Y ক্যাসেট জিগ | রাইজ ২.০–২.৪ mm</text><text x="12" y="102" fill="#38bdf8" font-size="9.5" font-weight="bold">২x হুক গ্যাপ ০.০৫–০.০৮ mm | শর্ট নাইফ</text></svg>';
      }
      if (key === 'overlock' || key === 'pegasus_overlock') {
        const swingMsg = key === 'pegasus_overlock' ? 'Pegasus সুইং: ৩.০–৩.২ mm | টিপ: ৯.৮mm' : 'হাইট: ৯.৮ mm | সুইং: ৩.২–৩.৫ mm';
        return '<svg viewBox="0 0 280 110" style="width:100%;height:110px;background:#0f172a;border-radius:8px;margin:4px 0;"><rect x="108" y="8" width="6" height="58" fill="#e2e8f0"/><rect x="128" y="8" width="6" height="58" fill="#e2e8f0"/><path d="M36 90 Q86 80 124 62 L128 68 Q90 88 42 98 Z" fill="#38bdf8"/><path d="M236 22 Q186 36 144 58 L140 52 Q182 28 232 14 Z" fill="#34d399"/><text x="14" y="24" fill="#fbbf24" font-size="10" font-weight="bold">' + swingMsg + '</text><text x="148" y="96" fill="#34d399" font-size="9.5" font-weight="bold">নাইফ বাইট: ০.৫–১.০ mm</text></svg>';
      }
      if (key === 'flatlock' || key === 'foa' || key === 'cylinder_bed' || key === 'flatbed_coverstitch') {
        const bedTxt = key === 'cylinder_bed' ? 'সিলিন্ডার বেড (Pegasus ৩.১–৩.৩ / Juki ৩.৩–৩.৫)' : key === 'flatbed_coverstitch' ? 'ফ্ল্যাটবেড ফোল্ডার ২–৩mm + স্প্রেডার ৫.৫mm' : 'ব্যাক সুইং: ৩.৩–৩.৫ mm | গ্যাপ: ০.০৫–০.১০ mm';
        return '<svg viewBox="0 0 280 110" style="width:100%;height:110px;background:#0f172a;border-radius:8px;margin:4px 0;"><rect x="96" y="8" width="5" height="58" fill="#e2e8f0"/><rect x="116" y="8" width="5" height="58" fill="#e2e8f0"/><rect x="136" y="8" width="5" height="58" fill="#e2e8f0"/><path d="M235 84 C190 84 146 72 100 64 L98 70 C144 80 188 92 235 92 Z" fill="#38bdf8"/><text x="10" y="24" fill="#fbbf24" font-size="9.5" font-weight="bold">' + bedTxt + '</text><text x="14" y="100" fill="#a78bfa" font-size="9.5" font-weight="bold">হাইট ১০.৮–১১.২ mm | গার্ড ০.০৫ mm</text></svg>';
      }
      return '<svg viewBox="0 0 280 110" style="width:100%;height:110px;background:#0f172a;border-radius:8px;margin:4px 0;"><rect x="55" y="34" width="44" height="8" rx="2" fill="#64748b"/><rect x="180" y="34" width="44" height="8" rx="2" fill="#64748b"/><rect x="122" y="10" width="7" height="52" fill="#e2e8f0"/><rect x="150" y="10" width="7" height="52" fill="#94a3b8" stroke-dasharray="2 2"/><path d="M112 88 A28 28 0 1 1 168 88 L154 88 A14 14 0 1 0 126 88 Z" fill="#f59e0b"/><text x="14" y="22" fill="#fbbf24" font-size="10" font-weight="bold">রাইজ ২.০ mm | হুক গ্যাপ: ০.০৫–০.০৮ mm</text></svg>';
    }

    function renderTimingsAndParts() {
      document.getElementById('timing-grid').innerHTML = TIMINGS.map(function(t) {
        return '<div class="guide-card">' +
          '<div style="font-size:10px;font-weight:800;color:#4f46e5;">' + esc(t.needleSystem) + '</div>' +
          '<div style="font-weight:800;font-size:13px;color:#0f172a;">' + esc(t.machineBn) + '</div>' +
          '<div style="font-size:11px;color:#64748b;">' + esc(t.models) + '</div>' +
          getTimingSvg(t.visualKey) +
          '<p><strong>হাইট:</strong> ' + esc(t.needleBarHeight) + '</p>' +
          '<p><strong>টাইমিং:</strong> ' + esc(t.hookOrLooperTiming) + '</p>' +
          '<div class="guide-spec mono"><strong>গ্যাপ:</strong> ' + esc(t.clearanceMm) + '</div>' +
          '<p style="color:#475569;"><strong>ফিড ডগ ও নাইফ:</strong> ' + esc(t.feedDogTiming) + ' · ' + esc(t.tensionAndKnifeSpec) + '</p>' +
        '</div>';
      }).join('');

      document.getElementById('parts-grid').innerHTML = PARTS.map(function(p) {
        return '<div class="guide-card">' +
          '<div style="font-size:10px;font-weight:800;color:#059669;">' + esc(p.machineType) + '</div>' +
          '<div style="font-weight:800;font-size:13px;color:#0f172a;">' + esc(p.partNameBn) + '</div>' +
          '<div class="guide-spec mono"><strong>OEM No:</strong> ' + esc(p.oemPartNo) + '</div>' +
          '<p><strong>সেরা ব্র্যান্ড:</strong> ' + esc(p.topBrands) + '</p>' +
          '<p style="color:#475569;"><strong>কাজ:</strong> ' + esc(p.functionBn) + '</p>' +
        '</div>';
      }).join('');

      document.getElementById('parties-grid').innerHTML = PARTIES.map(function(pt) {
        return '<div class="guide-card">' +
          '<div style="font-weight:800;font-size:13px;color:#0f172a;">' + esc(pt.partyTypeBn) + '</div>' +
          '<p style="color:#4338ca;font-weight:700;">' + esc(pt.famousGlobalBrands.join(' · ')) + '</p>' +
          '<p><strong>মার্কেট হাব:</strong> ' + esc(pt.bdMarketHubsBn) + '</p>' +
          '<p><strong>যা পাবেন:</strong> ' + esc(pt.itemsSuppliedBn) + '</p>' +
          '<p style="color:#065f46;"><strong>যাচাই:</strong> ' + esc(pt.qualityVerifyTipBn) + '</p>' +
        '</div>';
      }).join('');
    }

    renderSamples();
    renderGuides();
    renderTimingsAndParts();
  </script>
</body>
</html>`;
  };

  // 1. Download Standalone Offline Single-File HTML
  const handleDownloadOfflineHtml = () => {
    setDownloadError(null);
    setDownloadSuccess(null);
    try {
      const offlineHtmlContent = buildStandaloneHtml();
      const blob = new Blob([offlineHtmlContent], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'smart_garments_app_offline.html';
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }, 300);
      if (isInsideIframe) {
        setShowHtmlCode(true);
        setDownloadSuccess(
          lang === 'bn'
            ? 'ডাউনলোড শুরু না হলে প্রিভিউ ফ্রেম ব্লক করেছে — "বড় ব্রাউজার ট্যাবে খুলুন" অথবা নিচের "ফাইল শেয়ার / কোড" ব্যবহার করুন।'
            : 'If download did not start inside preview frame, tap "Open in Full Browser" or "Share .HTML File".'
        );
      } else {
        setDownloadSuccess(
          lang === 'bn'
            ? 'সম্পূর্ণ HTML ফাইলটি সফলভাবে ডাউনলোড হয়েছে!'
            : 'HTML file downloaded successfully!'
        );
      }
    } catch (err: unknown) {
      console.error(err);
      setShowHtmlCode(true);
      setDownloadError(
        lang === 'bn'
          ? 'ব্রাউজার প্রিভিউ ডাউনলোড আটকেছে। "বড় ব্রাউজার ট্যাবে খুলুন" অথবা নিচের কোড বক্স থেকে কপি করুন।'
          : 'Download blocked by preview container. Open in full browser or copy HTML below.'
      );
    }
  };

  // Share .HTML file directly via Mobile Share Sheet (WhatsApp / Save to Files / Drive)
  const handleShareHtmlFile = async () => {
    setDownloadError(null);
    setDownloadSuccess(null);
    try {
      const htmlCode = buildStandaloneHtml();
      const file = new File([htmlCode], 'smart_garments_app_offline.html', {
        type: 'text/html',
      });
      if (navigator.share && (!navigator.canShare || navigator.canShare({ files: [file] }))) {
        await navigator.share({
          title: 'Smart Garments Academy (.html)',
          text:
            lang === 'bn'
              ? 'Smart Garments Academy (ডেভেলপার: আসাদুল ইসলাম) — ফোনে Chrome দিয়ে ওপেন করুন।'
              : 'Smart Garments Academy (Developer: Asadul Islam) — Open in Chrome/Safari.',
          files: [file],
        });
        setDownloadSuccess(
          lang === 'bn' ? 'ফাইলটি সফলভাবে শেয়ার / সেভ হয়েছে!' : 'HTML file shared/saved!'
        );
        return;
      }
      // Desktop / unsupported Web Share fallback -> trigger download + show code
      handleDownloadOfflineHtml();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : '';
      if (msg.includes('AbortError')) return;
      handleDownloadOfflineHtml();
    }
  };

  const handleCopyStandaloneHtml = async () => {
    setDownloadError(null);
    setDownloadSuccess(null);
    const htmlCode = buildStandaloneHtml();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(htmlCode);
      } else {
        throw new Error('Clipboard API unavailable');
      }
      setCopiedHtml(true);
      setDownloadSuccess(
        lang === 'bn'
          ? 'সম্পূর্ণ HTML কোড কপি হয়েছে! যেকোনো ফাইলে .html দিয়ে সেভ করলেই চলবে।'
          : 'Complete standalone HTML copied to clipboard!'
      );
      setTimeout(() => setCopiedHtml(false), 2500);
    } catch {
      try {
        const tempArea = document.createElement('textarea');
        tempArea.value = htmlCode;
        tempArea.setAttribute('readonly', '');
        tempArea.style.position = 'fixed';
        tempArea.style.opacity = '0';
        document.body.appendChild(tempArea);
        tempArea.focus();
        tempArea.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(tempArea);
        if (ok) {
          setCopiedHtml(true);
          setDownloadSuccess(
            lang === 'bn'
              ? 'সম্পূর্ণ HTML কোড কপি হয়েছে! যেকোনো ফাইলে .html দিয়ে সেভ করলেই চলবে।'
              : 'Complete standalone HTML copied to clipboard!'
          );
          setTimeout(() => setCopiedHtml(false), 2500);
          return;
        }
      } catch {
        // Fallback below opens visible textarea
      }
      setShowHtmlCode(true);
      setDownloadError(
        lang === 'bn'
          ? 'সরাসরি কপি আটকেছে — নিচের বক্স থেকে কোডটি Select All করে কপি করুন।'
          : 'Clipboard blocked — select all and copy the HTML from the code box below.'
      );
    }
  };

  // 2. Download Full Project ZIP Archive using JSZip
  const handleDownloadZip = async () => {
    setIsZipping(true);
    setDownloadError(null);
    setDownloadSuccess(null);
    try {
      const zip = new JSZip();

      zip.file(
        'README_GARMENTS_APP.txt',
        `Smart Garments Academy
================================================================
Developer: Asadul Islam (আসাদুল ইসলাম)
Live Cloud App URL: ${publicAppUrl}
Description: Comprehensive Garments & Textile App — 25 Factory Sectors, 37-Role Career Textbook & Interview Guide, Tech Pack, Buyer Specs, Machine Timing & QC.

WHAT IS INSIDE:
1. smart_garments_app_offline.html: Complete standalone offline interactive HTML app (all samples + QC checker + 38 Print/Emb/Wash guides).
2. samples_database_backup.json: All sample orders, POM measurements, tolerances, and QC logs.
3. README_GARMENTS_APP.txt: How to run on any computer or phone.
`
      );

      zip.file('samples_database_backup.json', JSON.stringify(samples, null, 2));
      zip.file('smart_garments_app_offline.html', buildStandaloneHtml());
      zip.file('capacitor.config.json', CAPACITOR_CONFIG_JSON);
      zip.file('.github/workflows/build-android-apk.yml', GITHUB_APK_WORKFLOW_YML);

      const content = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(content);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'smart_garments_sample_room_project.zip';
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }, 300);
      setDownloadSuccess(
        lang === 'bn' ? 'ZIP ফাইল সফলভাবে ডাউনলোড হয়েছে!' : 'ZIP file downloaded successfully!'
      );
    } catch (err: unknown) {
      console.error(err);
      setDownloadError(
        lang === 'bn'
          ? 'প্রিভিউ আইফ্রেমে ডাউনলোড ব্লক হয়েছে। উপরের লাইভ লিংক দিয়ে আসল ব্রাউজারে খুলুন।'
          : 'Download blocked by preview sandbox. Open via live link.'
      );
    } finally {
      setIsZipping(false);
    }
  };

  // 3. Export JSON Data
  const handleExportJson = () => {
    try {
      const dataStr =
        'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(samples, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute('href', dataStr);
      downloadAnchor.setAttribute(
        'download',
        `smart_garments_samples_backup_${new Date().toISOString().slice(0, 10)}.json`
      );
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      setDownloadSuccess(
        lang === 'bn' ? 'ডাটাবেজ ব্যাকআপ ডাউনলোড হয়েছে!' : 'Data backup exported successfully!'
      );
    } catch {
      setDownloadError(lang === 'bn' ? 'ডাউনলোড সম্পন্ন করা যায়নি। লাইভ লিংকে যান।' : 'Export failed.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-xl w-full flex flex-col overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/70 dark:bg-slate-950/60">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center">
              <Download className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 leading-tight">
                {lang === 'bn'
                  ? 'HTML ফাইল, অ্যাপ ইনস্টল ও শেয়ার সেন্টার'
                  : 'HTML Export, App Download & Share Center'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'bn'
                  ? 'একক HTML ফাইল ডাউনলোড/কপি করুন বা ফোনে অ্যাপ ইনস্টল করুন'
                  : 'Download/copy standalone HTML file or install on phone'}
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

        {/* Conditional Sandbox Warning Banner */}
        {isInsideIframe && (
          <div className="bg-amber-50 dark:bg-amber-950/40 border-b border-amber-200 dark:border-amber-900 px-6 py-3.5 space-y-1.5 text-xs text-amber-950 dark:text-amber-200">
            <div className="flex items-center gap-2 font-bold text-amber-900 dark:text-amber-200">
              <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
              <span>
                {lang === 'bn'
                  ? 'সরাসরি ব্রাউজারে খুললে ১ ক্লিকে অ্যাপ ইনস্টল ও ডাউনলোড হবে'
                  : 'Open in full browser tab for 1-click install'}
              </span>
            </div>
            <p className="text-amber-800 dark:text-amber-300/90 leading-relaxed">
              {lang === 'bn'
                ? 'প্রিভিউ ফ্রেমের ভেতরে ব্রাউজার ডাউনলোড আটকে দিলে "HTML কপি" চাপুন অথবা "আসল ব্রাউজারে অ্যাপ খুলুন" বাটন দিয়ে খুলুন।'
                : 'If preview frames block direct download, click Copy HTML or use "Launch Real App".'}
            </p>
          </div>
        )}

        {/* Alerts */}
        {downloadSuccess && (
          <div className="mx-6 mt-3 p-3 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 rounded-xl text-xs font-semibold flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>{downloadSuccess}</span>
          </div>
        )}
        {downloadError && (
          <div className="mx-6 mt-3 p-3 bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 rounded-xl text-xs font-semibold flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
            <span>{downloadError}</span>
          </div>
        )}

        {/* Tabs */}
        <div className="flex border-b border-slate-100 dark:border-slate-800 px-6 pt-3 gap-4 text-xs font-semibold overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab('share')}
            className={`pb-2.5 border-b-2 transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === 'share'
                ? 'border-emerald-600 text-emerald-700 dark:text-emerald-400 font-bold'
                : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
            }`}
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{lang === 'bn' ? '১. হোয়াটসঅ্যাপ ও শেয়ার' : '1. WhatsApp & Share'}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('install')}
            className={`pb-2.5 border-b-2 transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === 'install'
                ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 font-bold'
                : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>{lang === 'bn' ? '২. ফোনে/পিসিতে ইনস্টল' : '2. Install App'}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('files')}
            className={`pb-2.5 border-b-2 transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === 'files'
                ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 font-bold'
                : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
            }`}
          >
            <FolderArchive className="w-3.5 h-3.5" />
            <span>{lang === 'bn' ? '৩. HTML ও ZIP ফাইল' : '3. HTML & ZIP Files'}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('github-apk')}
            className={`pb-2.5 border-b-2 transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === 'github-apk'
                ? 'border-amber-500 text-amber-700 dark:text-amber-400 font-bold'
                : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
            }`}
          >
            <GitBranch className="w-3.5 h-3.5" />
            <span>{lang === 'bn' ? '৪. GitHub ➔ APK' : '4. GitHub ➔ APK'}</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5 overflow-y-auto max-h-[65vh]">
          {/* TAB 1: Install & Instant HTML */}
          {activeTab === 'install' && (
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-indigo-900 to-slate-900 text-white p-5 rounded-2xl shadow-sm space-y-3">
                <span className="text-[11px] font-bold text-amber-300 uppercase tracking-wider block">
                  {lang === 'bn'
                    ? '১ ক্লিকে অ্যাপ ইনস্টল ও অফলাইন HTML ফাইল:'
                    : '1-Click App Install & Offline HTML File:'}
                </span>
                <h3 className="text-sm sm:text-base font-bold text-white leading-snug">
                  {isInstalled
                    ? lang === 'bn'
                      ? 'অ্যাপটি ইতিমধ্যে আপনার ডিভাইসে ইনস্টল করা আছে!'
                      : 'App is already installed on your device!'
                    : lang === 'bn'
                    ? 'মোবাইল/পিসিতে ইনস্টল করুন অথবা HTML ফাইল ডাউনলোড দিন'
                    : 'Install as App or Download Standalone HTML'}
                </h3>
                <p className="text-xs text-indigo-200 leading-relaxed">
                  {isIOS
                    ? lang === 'bn'
                      ? 'আইফোনের সাফারি (Safari) ব্রাউজারে নিচের Share বাটনে চাপ দিয়ে "Add to Home Screen" দিন।'
                      : 'In iPhone Safari, tap Share and choose "Add to Home Screen".'
                    : lang === 'bn'
                    ? 'সব লাইভ স্যাম্পল, মেজারমেন্ট QC চেকার এবং ৩৮টি প্রিন্ট-এমব্রয়ডারি-ওয়াশ গাইডসহ একক HTML ফাইল নামাতে বা কপি করতে নিচের বাটন ব্যবহার করুন।'
                    : 'Download or copy a standalone single-file HTML containing your live samples, QC checker, and Print/Embroidery/Wash guide.'}
                </p>

                <div className="pt-2 flex flex-wrap gap-2">
                  {isInstallable && !isInstalled && (
                    <button
                      type="button"
                      onClick={async () => {
                        const accepted = await install();
                        if (accepted) {
                          setDownloadSuccess(
                            lang === 'bn'
                              ? 'অ্যাপটি সফলভাবে আপনার ডিভাইসে ইনস্টল হয়েছে!'
                              : 'App installed successfully!'
                          );
                        }
                      }}
                      className="flex-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-3 px-4 rounded-xl shadow-md transition text-xs flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Download className="w-4 h-4 stroke-[2.5]" />
                      <span>{lang === 'bn' ? 'এখনই অ্যাপ ইনস্টল' : 'Install App Now'}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleDownloadOfflineHtml}
                    className="flex-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-3 px-4 rounded-xl shadow-md transition text-xs flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <FileCode2 className="w-4 h-4 stroke-[2.5]" />
                    <span>{lang === 'bn' ? 'HTML ফাইল ডাউনলোড' : 'Download HTML'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyStandaloneHtml}
                    className="bg-white/15 hover:bg-white/25 text-white font-bold py-3 px-3.5 rounded-xl border border-white/20 transition text-xs flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    {copiedHtml ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedHtml ? (lang === 'bn' ? 'কপি হয়েছে' : 'Copied') : (lang === 'bn' ? 'HTML কপি' : 'Copy HTML')}</span>
                  </button>

                  <a
                    href={currentBrowserUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black py-3 px-4 rounded-xl shadow-md transition text-xs flex items-center justify-center gap-2 no-underline"
                  >
                    <ExternalLink className="w-4 h-4 stroke-[2.5]" />
                    <span>{lang === 'bn' ? 'বড় ব্রাউজারে খুলুন (সেভ/ইনস্টল)' : 'Open in Full Browser'}</span>
                  </a>
                </div>
              </div>

              <div className="space-y-2.5">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider block">
                  {lang === 'bn' ? 'ডিভাইস অনুযায়ী ২ ক্লিকে ইনস্টল:' : '2-Step Guide by Device:'}
                </span>

                <div className="p-3 bg-slate-50 dark:bg-slate-800/80 rounded-xl border border-slate-200 dark:border-slate-700 text-xs space-y-1">
                  <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100">
                    <Smartphone className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>{lang === 'bn' ? 'অ্যান্ড্রয়েড ফোনে (Chrome):' : 'Android Mobile:'}</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed pl-6">
                    {lang === 'bn'
                      ? 'ক্রোমের উপরে ৩টি ডটে (⋮) চাপুন ➔ "Install app" অথবা "Add to Home screen"-এ ক্লিক করুন।'
                      : 'Tap Chrome menu (⋮) ➔ Tap "Install app" or "Add to Home screen".'}
                  </p>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-800/80 rounded-xl border border-slate-200 dark:border-slate-700 text-xs space-y-1">
                  <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100">
                    <Monitor className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    <span>{lang === 'bn' ? 'কম্পিউটার বা ল্যাপটপে:' : 'Windows / Mac PC:'}</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed pl-6">
                    {lang === 'bn'
                      ? 'ব্রাউজারের অ্যাড্রেস বারের ডানপাশে ডাউনলোড আইকনে ক্লিক করে "Install" চাপুন।'
                      : 'Click the Install icon in the browser address bar ➔ Click "Install".'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Direct File Downloads (.html, .zip, .json) */}
          {activeTab === 'files' && (
            <div className="space-y-4">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">
                {lang === 'bn'
                  ? 'সরাসরি HTML, ZIP ও ব্যাকআপ ফাইল ডাউনলোড / কপি করুন:'
                  : 'Download or Copy HTML, ZIP & Database Backup:'}
              </span>

              {/* Option A: Standalone Single-File HTML */}
              <div className="p-4 bg-emerald-50/70 dark:bg-emerald-950/30 rounded-xl border border-emerald-200 dark:border-emerald-900 space-y-3">
                <div className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">
                    <FileCode2 className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-xs font-bold text-slate-900 dark:text-slate-100 block">
                      {lang === 'bn'
                        ? 'সম্পূর্ণ অফলাইন স্যাম্পল অ্যাপ ফাইল (.html)'
                        : 'Complete Standalone Offline App (.html)'}
                    </strong>
                    <span className="text-[11px] text-slate-600 dark:text-slate-300">
                      {lang === 'bn'
                        ? `সব ${samples.length}টি স্যাম্পল, ১১টি স্টেজ ফিল্টার, QC চেকার ও ৩৮টি প্রিন্ট-এমব্রয়ডারি-ওয়াশ গাইড সহ — ইন্টারনেট ছাড়াই ওপেন হবে`
                        : `Includes all ${samples.length} live samples, QC checker, and 38 Print/Emb/Wash guides offline`}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleDownloadOfflineHtml}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3.5 py-2.5 rounded-lg transition shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{lang === 'bn' ? 'HTML ডাউনলোড (.html)' : 'Download HTML'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleShareHtmlFile}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-3.5 py-2.5 rounded-lg transition shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>{lang === 'bn' ? 'ফাইল সেভ / হোয়াটসঅ্যাপ' : 'Share / Save File'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyStandaloneHtml}
                    className="bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 border border-emerald-300 dark:border-emerald-800 text-xs font-bold px-3.5 py-2.5 rounded-lg transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {copiedHtml ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedHtml ? (lang === 'bn' ? 'কোড কপি হয়েছে' : 'Copied HTML') : (lang === 'bn' ? 'HTML কোড কপি' : 'Copy HTML Code')}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowHtmlCode((prev) => !prev)}
                    className="bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 text-white text-xs font-bold px-3 py-2.5 rounded-lg transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <FileCode2 className="w-3.5 h-3.5" />
                    <span>
                      {showHtmlCode
                        ? lang === 'bn'
                          ? 'কোড লুকান'
                          : 'Hide Code'
                        : lang === 'bn'
                        ? 'কোড দেখুন'
                        : 'View Code'}
                    </span>
                  </button>
                </div>

                {isInsideIframe && (
                  <div className="pt-1">
                    <a
                      href={currentBrowserUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-black py-2.5 px-3 rounded-lg text-xs flex items-center justify-center gap-1.5 no-underline shadow-xs"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>
                        {lang === 'bn'
                          ? 'ডাউনলোড না হলে এখানে চাপ দিয়ে বড় ব্রাউজারে খুলে ডাউনলোড দিন'
                          : 'Blocked? Open in Full Browser Tab to Download & Save'}
                      </span>
                    </a>
                  </div>
                )}

                {showHtmlCode && (
                  <div className="space-y-1.5 pt-1">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                      <span>
                        {lang === 'bn'
                          ? 'বক্সে ট্যাপ করে সব সিলেক্ট (Ctrl+A / Select All) করে Copy দিন:'
                          : 'Tap inside box, Select All, and Copy:'}
                      </span>
                    </div>
                    <textarea
                      readOnly
                      value={buildStandaloneHtml()}
                      onClick={(e) => e.currentTarget.select()}
                      onFocus={(e) => e.currentTarget.select()}
                      rows={7}
                      className="w-full font-mono text-[11px] bg-slate-950 text-emerald-300 border border-slate-700 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                )}
              </div>

              {/* Option B: Full ZIP */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/70 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-950/70 text-indigo-800 dark:text-indigo-300 flex items-center justify-center font-bold shrink-0">
                    <FolderArchive className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-xs font-bold text-slate-900 dark:text-slate-100 block">
                      {lang === 'bn' ? 'সম্পূর্ণ প্রোজেক্ট প্যাক জিপ (.zip)' : 'Complete Bundle (.zip)'}
                    </strong>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      {lang === 'bn'
                        ? 'অফলাইন HTML + ডাটাবেজ JSON একসাথে জিপ ফাইল'
                        : 'Offline HTML + JSON database backup archive'}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleDownloadZip}
                  disabled={isZipping}
                  className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-xs font-bold px-3 py-2 rounded-lg transition shadow-xs flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>
                    {isZipping
                      ? lang === 'bn'
                        ? 'তৈরি হচ্ছে...'
                        : 'Zipping...'
                      : lang === 'bn'
                      ? 'ZIP ডাউনলোড'
                      : 'Download ZIP'}
                  </span>
                </button>
              </div>

              {/* Option C: Data Backup JSON */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/70 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-purple-100 dark:bg-purple-950/70 text-purple-800 dark:text-purple-300 flex items-center justify-center font-bold shrink-0">
                    <Layers className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-xs font-bold text-slate-900 dark:text-slate-100 block">
                      {lang === 'bn' ? 'স্যাম্পল ডাটাবেজ ব্যাকআপ (.json)' : 'Sample Records Database (.json)'}
                    </strong>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      {lang === 'bn'
                        ? `মোট ${samples.length}টি স্যাম্পলের মেজারমেন্ট ও রিজেক্ট ডাটা`
                        : 'Active orders, measurements & reject log backup'}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleExportJson}
                  className="bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 dark:hover:bg-slate-600 text-white text-xs font-bold px-3 py-2 rounded-lg transition shadow-xs flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{lang === 'bn' ? 'JSON ব্যাকআপ' : 'Export JSON'}</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: Share Link & WhatsApp */}
          {activeTab === 'share' && (
            <div className="space-y-4">
              {isDevSession && !hasSavedCustomUrl && (
                <div className="p-4 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 rounded-xl space-y-2 text-xs text-rose-950 dark:text-rose-200">
                  <div className="font-bold flex items-center gap-1.5 text-rose-800 dark:text-rose-300">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>
                      {lang === 'bn'
                        ? 'কেন অন্য মোবাইলে বা হোয়াটসঅ্যাপে লিংক খুলছে না (৪০৪ / লগইন সমস্যা)?'
                        : 'Why the link fails on other phones right now (404 / Private Preview):'}
                    </span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-rose-900 dark:text-rose-200/90">
                    {lang === 'bn'
                      ? 'উপরের ডানদিকে থাকা "Share" বা 🚀 "Deploy" বাটন থেকে অ্যাপটি এখনো পাবলিশ না করলে পাবলিক লিংক (ais-pre-...) অন্য ফোনে ৪০৪ দেখায়। তবে লিংক ছাড়াই নিচের "অফলাইন HTML ফাইল (.html)" ডাউনলোড করে হোয়াটসঅ্যাপে Document হিসেবে পাঠালে যেকোনো ফোনে ইন্টারনেট ছাড়াই চলবে!'
                      : 'Until you publish/deploy via the top-right Share or Deploy button, public preview URLs return 404 on other devices. Download the Zero-CDN Offline HTML file below to send via WhatsApp right now!'}
                  </p>
                </div>
              )}

              <div>
                <span className="text-xs font-bold text-slate-900 dark:text-slate-100 block mb-1">
                  {lang === 'bn'
                    ? 'টিম মেম্বারদের পাঠানোর শেয়ার লিংক:'
                    : 'Shareable App Link for Your Team:'}
                </span>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {lang === 'bn'
                    ? 'অ্যাপ Deploy বা Share করার পর প্রাপ্ত লাইভ লিংকটি নিচে সেভ করুন অথবা সরাসরি হোয়াটসঅ্যাপে পাঠান।'
                    : 'Save your deployed live link below or share directly on WhatsApp.'}
                </p>
              </div>

              <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700">
                <input
                  type="text"
                  readOnly
                  value={publicAppUrl}
                  onClick={(e) => (e.target as HTMLInputElement).select()}
                  className="bg-transparent text-xs text-slate-800 dark:text-slate-100 flex-1 font-mono outline-none truncate font-bold"
                />
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition flex items-center gap-1 shrink-0 cursor-pointer"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedLink ? (lang === 'bn' ? 'কপি হয়েছে' : 'Copied') : (lang === 'bn' ? 'লিংক কপি' : 'Copy')}</span>
                </button>
              </div>

              {/* Optional Deployed Link Override */}
              <div className="p-3 bg-slate-50 dark:bg-slate-800/70 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                  <span>
                    {lang === 'bn'
                      ? 'আপনার ডিপ্লয় করা লাইভ লিংক (Deploy / Cloud Run URL) থাকলে এখানে সেভ করুন:'
                      : 'Paste your permanent deployed URL (optional):'}
                  </span>
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={customUrlInput}
                    onChange={(e) => setCustomUrlInput(e.target.value)}
                    placeholder="https://your-deployed-app.run.app"
                    className="flex-1 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg px-2.5 py-1.5 text-xs font-mono outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <button
                    type="button"
                    onClick={handleSaveCustomUrl}
                    className="bg-slate-900 dark:bg-indigo-600 hover:bg-slate-800 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition cursor-pointer shrink-0"
                  >
                    {urlSavedNotice ? (lang === 'bn' ? '✓ সেভড' : '✓ Saved') : (lang === 'bn' ? 'সেভ করুন' : 'Save')}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={whatsappShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-3 px-4 rounded-xl transition flex items-center justify-center gap-2 no-underline"
                >
                  <Share2 className="w-4 h-4" />
                  <span>{lang === 'bn' ? 'হোয়াটসঅ্যাপে লিংক পাঠান' : 'Send Link on WhatsApp'}</span>
                </a>

                <button
                  type="button"
                  onClick={handleShareHtmlFile}
                  className="bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white text-xs font-bold py-3 px-4 rounded-xl transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FileCode2 className="w-4 h-4 text-emerald-400" />
                  <span>{lang === 'bn' ? 'ফাইল সেভ / হোয়াটসঅ্যাপ (.html)' : 'Save / Share Offline HTML'}</span>
                </button>
              </div>

              <div className="p-4 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 rounded-xl space-y-2 text-xs text-amber-950 dark:text-amber-200">
                <div className="font-bold text-amber-900 dark:text-amber-200">
                  {lang === 'bn'
                    ? 'অন্য মোবাইলে ১০০% চালানোর ২টি স্থায়ী নিয়ম:'
                    : '2 Ways to Run on Any Mobile Phone:'}
                </div>
                <ol className="list-decimal pl-4 space-y-1.5 text-[11px] text-amber-900 dark:text-amber-300/90 leading-relaxed">
                  <li>
                    <strong>{lang === 'bn' ? '১০০% অফলাইন HTML ফাইল পাঠান (সবচেয়ে সহজ):' : 'Send Offline HTML File:'}</strong>{' '}
                    {lang === 'bn'
                      ? '"অফলাইন HTML নামান" বাটনে ক্লিক করে ফাইলটি হোয়াটসঅ্যাপে Document হিসেবে পাঠান। অন্য ফোনে Chrome দিয়ে ফাইলটি খুললেই কোনো ইন্টারনেট বা লিংক ছাড়াই পুরো অ্যাপ চলবে।'
                      : 'Send the downloaded .html file on WhatsApp and open it in Chrome — works offline with zero server dependencies.'}
                  </li>
                  <li>
                    <strong>{lang === 'bn' ? 'অনলাইন লিংক সক্রিয় করতে Deploy / Share করুন:' : 'Enable Live Web Link:'}</strong>{' '}
                    {lang === 'bn'
                      ? 'সবার ফোনে সরাসরি ওয়েব লিংক খুলতে চাইলে Google AI Studio-র একদম উপরের ডানদিকে "Share" অথবা 🚀 "Deploy" বাটনে ক্লিক করে অ্যাপটি পাবলিশ করুন এবং নতুন পাওয়া লিংকটি পাঠান।'
                      : 'Click Share or Deploy in the top-right of AI Studio to activate your public link before sending it on WhatsApp.'}
                  </li>
                </ol>
              </div>
            </div>
          )}

          {/* TAB 4: Direct GitHub -> Android APK Build Setup */}
          {activeTab === 'github-apk' && (
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-4 rounded-2xl space-y-2 border border-indigo-800/60">
                <div className="flex items-center gap-2 text-xs font-extrabold text-amber-300">
                  <GitBranch className="w-4 h-4 shrink-0" />
                  <span>
                    {lang === 'bn'
                      ? 'Android Studio ছাড়াই GitHub থেকে সরাসরি .APK তৈরি রেডি!'
                      : 'Ready for Direct GitHub Actions Android .APK Builds!'}
                  </span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {lang === 'bn'
                    ? 'এই প্রোজেক্টের ভেতরেই capacitor.config.json এবং .github/workflows/build-android-apk.yml যোগ করা হয়েছে। কোডটি GitHub-এ পুশ করলেই GitHub নিজেই .apk বানিয়ে ডাউনলোডের জন্য রেডি করে দেবে।'
                    : 'This project already includes capacitor.config.json and .github/workflows/build-android-apk.yml. Push to GitHub and Actions builds a downloadable .apk automatically.'}
                </p>
              </div>

              {/* Step-by-step instructions */}
              <div className="p-4 bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 rounded-xl space-y-2.5 text-xs">
                <div className="font-extrabold text-emerald-950 dark:text-emerald-200 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>
                    {lang === 'bn'
                      ? 'GitHub-এ যে ৩টি সহজ কাজ করবেন:'
                      : '3 Easy Steps on GitHub:'}
                  </span>
                </div>
                <ol className="list-decimal pl-4 space-y-1.5 text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed">
                  <li>
                    <strong>{lang === 'bn' ? 'প্রোজেক্টটি GitHub-এ পুশ করুন:' : 'Push code to GitHub:'}</strong>{' '}
                    {lang === 'bn'
                      ? 'আপনার GitHub রিপোজিটরিতে প্রোজেক্ট ফাইলগুলো আপলোড করুন (capacitor.config.json ও .github ফোল্ডারসহ)।'
                      : 'Push or upload this repository (including capacitor.config.json and .github folder) to GitHub.'}
                  </li>
                  <li>
                    <strong>{lang === 'bn' ? 'Actions ট্যাবে যান:' : 'Open the Actions tab:'}</strong>{' '}
                    {lang === 'bn'
                      ? 'রিপোজিটরির উপরে Actions ➔ Build Android APK ➔ Run workflow বাটনে চাপ দিন (অথবা কোড পুশ করলেই অটো চালু হবে)।'
                      : 'Click Actions ➔ Build Android APK ➔ Run workflow (or wait for the automatic build on push).'}
                  </li>
                  <li>
                    <strong>{lang === 'bn' ? 'সরাসরি APK ডাউনলোড ও ইনস্টল করুন (ZIP ছাড়াই):' : 'Download & Install Direct .APK (No ZIP Needed):'}</strong>{' '}
                    {lang === 'bn'
                      ? '৩ মিনিট পর সবুজ ✓ চিহ্ন এলে রিপোজিটরির Releases সেকশন থেকে সরাসরি SmartGarmentsAcademy-Android.apk ডাউনলোড করে ফোনে ইনস্টল করুন! (Artifacts থেকে .zip নামালে ফোনে ZArchiver দিয়ে খুলবেন)'
                      : 'Wait ~3 mins for the green checkmark, open the repository Releases section, and download SmartGarmentsAcademy-Android.apk directly with no ZIP extraction needed.'}
                  </li>
                </ol>
              </div>

              <button
                type="button"
                onClick={handleDownloadFullGitHubZip}
                disabled={isBuildingGithubZip}
                className="android-press w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs sm:text-sm font-extrabold py-3.5 px-4 rounded-xl shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <FolderArchive className="w-4 h-4 shrink-0" />
                <span>
                  {isBuildingGithubZip
                    ? lang === 'bn'
                      ? 'প্রোজেক্ট ফাইল জিপ তৈরি হচ্ছে...'
                      : 'Packaging Complete GitHub Project...'
                    : lang === 'bn'
                    ? 'সম্পূর্ণ GitHub-রেডি প্রোজেক্ট ডাউনলোড (.zip)'
                    : 'Download Complete GitHub Source (.zip)'}
                </span>
              </button>

              {isInsideIframe && (
                <a
                  href={currentBrowserUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-black py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 no-underline shadow-xs"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>
                    {lang === 'bn'
                      ? 'ডাউনলোড না হলে বড় ব্রাউজার ট্যাবে খুলে ডাউনলোড দিন'
                      : 'Blocked? Open in Full Browser Tab to Download ZIP'}
                  </span>
                </a>
              )}

              {/* Copy Buttons for Manual Repo Setup */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    copyPlainText(CAPACITOR_CONFIG_JSON, () => {
                      setCopiedCapacitor(true);
                      setTimeout(() => setCopiedCapacitor(false), 2500);
                    })
                  }
                  className="android-press bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 text-white text-xs font-bold py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {copiedCapacitor ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span className="truncate">
                    {copiedCapacitor
                      ? lang === 'bn'
                        ? 'capacitor.config.json কপিড'
                        : 'Copied capacitor.config.json'
                      : lang === 'bn'
                      ? 'capacitor.config.json কপি'
                      : 'Copy capacitor.config.json'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    copyPlainText(GITHUB_APK_WORKFLOW_YML, () => {
                      setCopiedWorkflow(true);
                      setTimeout(() => setCopiedWorkflow(false), 2500);
                    })
                  }
                  className="android-press bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {copiedWorkflow ? (
                    <Check className="w-3.5 h-3.5 text-emerald-300" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span className="truncate">
                    {copiedWorkflow
                      ? lang === 'bn'
                        ? 'Workflow YAML কপিড'
                        : 'Copied Workflow YAML'
                      : lang === 'bn'
                      ? 'build-android-apk.yml কপি'
                      : 'Copy GitHub APK Workflow'}
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white rounded-lg transition cursor-pointer"
          >
            {lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
