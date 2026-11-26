import { ProductionLogEntry, Sample, Sampleman } from '../types/sample';

export function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getCurrentMonthIso(): string {
  return getTodayIso().slice(0, 7);
}

function getDateInCurrentMonth(daysBack: number): string {
  const now = new Date();
  const d = new Date(now.getFullYear(), now.getMonth(), Math.max(1, now.getDate() - daysBack));
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function createInitialProductionLogs(): ProductionLogEntry[] {
  const today = getTodayIso();
  const d1 = getDateInCurrentMonth(1);
  const d2 = getDateInCurrentMonth(2);
  const d3 = getDateInCurrentMonth(3);

  return [
    {
      id: 'pl-1',
      samplemanId: 'sm-1',
      samplemanName: 'রফিক মোল্লা (Rafiq Mollah)',
      date: today,
      styleNo: 'HM-2409-PL',
      buyer: 'H&M',
      sampleType: 'PP Sample',
      piecesDone: 10,
      qcPassPcs: 10,
      alterRejectPcs: 0,
      workHours: 8,
      notes: 'পিকে পোলো শার্ট PP সেট সম্পূর্ণ — ১০/১০ QC পাস',
      createdAt: `${today}T10:30:00`
    },
    {
      id: 'pl-2',
      samplemanId: 'sm-2',
      samplemanName: 'আব্দুল আলীম (Abdul Alim)',
      date: today,
      styleNo: 'ZAR-7721-TS',
      buyer: 'Zara',
      sampleType: 'Fit Sample',
      piecesDone: 15,
      qcPassPcs: 14,
      alterRejectPcs: 1,
      workHours: 8,
      notes: '১৬০ GSM জার্সি ক্রু-নেক টি-শার্ট ফিট সেট (১টি নেক রিব কারেকশন)',
      createdAt: `${today}T11:15:00`
    },
    {
      id: 'pl-3',
      samplemanId: 'sm-3',
      samplemanName: 'কবীর হোসেন (Kabir Hossain)',
      date: today,
      styleNo: 'LVS-511-DN',
      buyer: "Levi's",
      sampleType: 'GPT / Wash',
      piecesDone: 8,
      qcPassPcs: 8,
      alterRejectPcs: 0,
      workHours: 8,
      notes: '১২.৫ আউন্স ডেনিম ওয়াশ স্যাম্পল — কানসাই ও FOA সেলাই',
      createdAt: `${today}T12:00:00`
    },
    {
      id: 'pl-4',
      samplemanId: 'sm-4',
      samplemanName: 'মো: শাহিন (Md. Shahin)',
      date: today,
      styleNo: 'UNQ-308-HD',
      buyer: 'Uniqlo',
      sampleType: 'Salesman Sample',
      piecesDone: 11,
      qcPassPcs: 11,
      alterRejectPcs: 0,
      workHours: 8,
      notes: '৩২০ GSM ফ্লিস জিপার হুডি SMS — ৩-নিডেল ফ্ল্যাটলক ফিনিশ',
      createdAt: `${today}T12:45:00`
    },
    {
      id: 'pl-5',
      samplemanId: 'sm-5',
      samplemanName: 'নাজমুল হক (Nazmul Haque)',
      date: today,
      styleNo: 'TGT-910-SR',
      buyer: 'Target',
      sampleType: 'Size Set',
      piecesDone: 8,
      qcPassPcs: 8,
      alterRejectPcs: 0,
      workHours: 8,
      notes: 'XS–XXL সাইজ-সেট প্যাটার্ন গ্রেডিং ও শ্রিঙ্কেজ অ্যালাউন্স স্যাম্পল',
      createdAt: `${today}T13:10:00`
    },
    // Previous days in current month so monthly stats reflect real multi-day records
    {
      id: 'pl-6',
      samplemanId: 'sm-1',
      samplemanName: 'রফিক মোল্লা (Rafiq Mollah)',
      date: d1,
      styleNo: 'MNS-118-WS',
      buyer: 'Marks & Spencer',
      sampleType: 'Proto Sample',
      piecesDone: 11,
      qcPassPcs: 10,
      alterRejectPcs: 1,
      workHours: 8,
      notes: 'অক্সফোর্ড ফরমাল শার্ট প্রোটো ব্যাচ',
      createdAt: `${d1}T16:30:00`
    },
    {
      id: 'pl-7',
      samplemanId: 'sm-2',
      samplemanName: 'আব্দুল আলীম (Abdul Alim)',
      date: d1,
      styleNo: 'WMT-402-TS',
      buyer: 'Walmart',
      sampleType: 'PP Sample',
      piecesDone: 16,
      qcPassPcs: 16,
      alterRejectPcs: 0,
      workHours: 8,
      notes: 'র‍্যাגלান স্লিভ টি-শার্ট PP গোল্ড সিল',
      createdAt: `${d1}T17:00:00`
    },
    {
      id: 'pl-8',
      samplemanId: 'sm-3',
      samplemanName: 'কবীর হোসেন (Kabir Hossain)',
      date: d2,
      styleNo: 'GAP-902-CH',
      buyer: 'Gap',
      sampleType: 'Fit Sample',
      piecesDone: 9,
      qcPassPcs: 9,
      alterRejectPcs: 0,
      workHours: 8,
      notes: 'চিনো টুইল প্যান্ট পকেট ওয়েল্ট ও বারট্যাক',
      createdAt: `${d2}T16:45:00`
    },
    {
      id: 'pl-9',
      samplemanId: 'sm-4',
      samplemanName: 'মো: শাহিন (Md. Shahin)',
      date: d2,
      styleNo: 'NIKE-210-JK',
      buyer: 'Target',
      sampleType: 'Photo Sample',
      piecesDone: 10,
      qcPassPcs: 9,
      alterRejectPcs: 1,
      workHours: 8,
      notes: 'অ্যাক্টিভওয়্যার উইন্ডব্রেকার ওয়াটারপ্রুফ জিপার',
      createdAt: `${d2}T17:15:00`
    },
    {
      id: 'pl-10',
      samplemanId: 'sm-2',
      samplemanName: 'আব্দুল আলীম (Abdul Alim)',
      date: d3,
      styleNo: 'PRM-550-TS',
      buyer: 'Primark',
      sampleType: 'Size Set',
      piecesDone: 14,
      qcPassPcs: 14,
      alterRejectPcs: 0,
      workHours: 8,
      notes: 'কটন-স্প্যান্ডেক্স বাইন্ডিং টি-শার্ট সেট',
      createdAt: `${d3}T16:20:00`
    },
    {
      id: 'pl-11',
      samplemanId: 'sm-1',
      samplemanName: 'রফিক মোল্লা (Rafiq Mollah)',
      date: d3,
      styleNo: 'HM-2409-PL',
      buyer: 'H&M',
      sampleType: 'Fit Sample',
      piecesDone: 9,
      qcPassPcs: 9,
      alterRejectPcs: 0,
      workHours: 8,
      notes: 'কলার প্লাকেট স্ট্যান্ড ফিউজিং স্যাম্পল',
      createdAt: `${d3}T15:50:00`
    }
  ];
}

export function matchesSamplemanIdentity(
  logMemberId: string | undefined,
  logMemberName: string,
  member: Sampleman
): boolean {
  if (logMemberId && logMemberId === member.id) return true;
  const a = logMemberName.trim().toLowerCase();
  const b = member.name.trim().toLowerCase();
  if (!a || !b) return false;
  if (a === b || a.includes(b) || b.includes(a)) return true;
  const firstToken = b.split(/[\s(]+/)[0];
  return firstToken.length >= 2 && a.includes(firstToken);
}

export interface SamplemanPerfStats {
  member: Sampleman;
  dailyPcs: number;
  dailyTarget: number;
  dailyAchievementPct: number;
  monthlyPcs: number;
  monthlyTarget: number;
  monthlyAchievementPct: number;
  monthlyPassPcs: number;
  monthlyAlterPcs: number;
  qcPassRatePct: number;
  activeDaysCount: number;
  avgPcsPerDay: number;
  floorActiveOrders: number;
  floorDeliveredOrders: number;
  gradeLabelBn: string;
  gradeLabelEn: string;
  gradeTone: 'emerald' | 'indigo' | 'amber' | 'slate';
}

export function computeSamplemanStats(
  member: Sampleman,
  logs: ProductionLogEntry[],
  samples: Sample[],
  selectedDate: string,
  selectedMonth: string
): SamplemanPerfStats {
  const memberLogs = logs.filter((l) =>
    matchesSamplemanIdentity(l.samplemanId, l.samplemanName, member)
  );

  const dayLogs = memberLogs.filter((l) => l.date === selectedDate);
  const monthLogs = memberLogs.filter((l) => l.date.startsWith(selectedMonth));

  const dailyPcs = dayLogs.reduce((sum, l) => sum + (Number(l.piecesDone) || 0), 0);
  const monthlyPcs = monthLogs.reduce((sum, l) => sum + (Number(l.piecesDone) || 0), 0);
  const monthlyPassPcs = monthLogs.reduce((sum, l) => sum + (Number(l.qcPassPcs) || 0), 0);
  const monthlyAlterPcs = monthLogs.reduce((sum, l) => sum + (Number(l.alterRejectPcs) || 0), 0);

  const uniqueActiveDays = new Set(monthLogs.map((l) => l.date)).size;
  const avgPcsPerDay =
    uniqueActiveDays > 0 ? Math.round((monthlyPcs / uniqueActiveDays) * 10) / 10 : 0;

  const dailyTarget = Math.max(1, Number(member.dailyTargetPcs) || 10);
  const monthlyTarget = Math.max(1, Number(member.monthlyTargetPcs) || dailyTarget * 25);

  const dailyAchievementPct = Math.round((dailyPcs / dailyTarget) * 100);
  const monthlyAchievementPct = Math.round((monthlyPcs / monthlyTarget) * 100);
  const qcPassRatePct =
    monthlyPcs > 0 ? Math.round((monthlyPassPcs / monthlyPcs) * 1000) / 10 : 100;

  const memberSamples = samples.filter((s) =>
    matchesSamplemanIdentity(undefined, s.sampleman, member)
  );
  const floorActiveOrders = memberSamples.filter(
    (s) => s.status !== 'Delivered' && s.status !== 'Rejected'
  ).length;
  const floorDeliveredOrders = memberSamples.filter((s) => s.status === 'Delivered').length;

  let gradeLabelBn = 'সক্রিয়';
  let gradeLabelEn = 'Active';
  let gradeTone: 'emerald' | 'indigo' | 'amber' | 'slate' = 'slate';

  if (monthlyPcs === 0 && dailyPcs === 0) {
    gradeLabelBn = 'এন্ট্রি বাকি';
    gradeLabelEn = 'No Entry';
    gradeTone = 'slate';
  } else if (dailyAchievementPct >= 100 && qcPassRatePct >= 95) {
    gradeLabelBn = 'A+ সেরা পারফর্মার';
    gradeLabelEn = 'A+ Top Performer';
    gradeTone = 'emerald';
  } else if (dailyAchievementPct >= 80 && qcPassRatePct >= 90) {
    gradeLabelBn = 'A চমৎকার';
    gradeLabelEn = 'A Excellent';
    gradeTone = 'indigo';
  } else {
    gradeLabelBn = 'B উন্নয়নশীল';
    gradeLabelEn = 'B Developing';
    gradeTone = 'amber';
  }

  return {
    member,
    dailyPcs,
    dailyTarget,
    dailyAchievementPct,
    monthlyPcs,
    monthlyTarget,
    monthlyAchievementPct,
    monthlyPassPcs,
    monthlyAlterPcs,
    qcPassRatePct,
    activeDaysCount: uniqueActiveDays,
    avgPcsPerDay,
    floorActiveOrders,
    floorDeliveredOrders,
    gradeLabelBn,
    gradeLabelEn,
    gradeTone,
  };
}
