import { SampleStatus } from '../types/sample';

export interface StageRejectPreset {
  id: string;
  bn: string;
  en: string;
}

export const STAGE_REJECT_TITLE: Record<
  SampleStatus,
  { bn: string; en: string }
> = {
  Cutting: {
    bn: 'কাটিং সেকশন রিজেক্ট (কাপড় ও প্যাটার্ন ত্রুটি)',
    en: 'Cutting Reject (Fabric & Pattern Defect)',
  },
  Printing: {
    bn: 'প্রিন্টিং সেকশন রিজেক্ট (প্রিন্ট কোয়ালিটি ত্রুটি)',
    en: 'Printing Reject (Print Quality Defect)',
  },
  Embroidery: {
    bn: 'এমব্রয়ডারি সেকশন রিজেক্ট (স্টিচ ও পাকারিং ত্রুটি)',
    en: 'Embroidery Reject (Stitch & Puckering Defect)',
  },
  Sewing: {
    bn: 'স্যুইং ফ্লোর রিজেক্ট (সিম কেস / কাপড় / সেলাই ত্রুটি)',
    en: 'Sewing Reject (Seam Case / Fabric / Stitch Defect)',
  },
  Wash: {
    bn: 'ওয়াশ সেকশন রিজেক্ট (শ্রিঙ্কেজ / শেড / কেমিক্যাল ত্রুটি)',
    en: 'Wash Reject (Shrinkage / Shade / Chemical Defect)',
  },
  Finishing: {
    bn: 'ফিনিশিং রিজেক্ট (আয়রন / বাটন / গেটআপ ত্রুটি)',
    en: 'Finishing Reject (Iron / Trims / Getup Defect)',
  },
  QC: {
    bn: 'মেজারমেন্ট QC রিজেক্ট (টলারেন্স / ফিট / কোয়ালিটি ফেইল)',
    en: 'Measurement QC Reject (Tolerance / Quality Fail)',
  },
  Ready: {
    bn: 'রেডি স্টেজ রিজেক্ট (ফাইনাল অডিট / বায়ার পরিবর্তন)',
    en: 'Ready Stage Reject (Final Audit / Revision)',
  },
  Delivered: {
    bn: 'ডেলিভারি পরবর্তী রিজেক্ট (বায়ার কমেন্ট / রিটার্ন)',
    en: 'Post-Delivery Reject (Buyer Rejection)',
  },
  Rejected: {
    bn: 'রিজেক্ট কারণ আপডেট',
    en: 'Rejection Reason',
  },
};

export const STAGE_REJECT_PRESETS: Record<SampleStatus, StageRejectPreset[]> = {
  Cutting: [
    {
      id: 'cut-fabric-hole',
      bn: 'কাপড়ে ছিদ্র, ফাটা বা স্ল্যাব দাগ',
      en: 'Fabric hole, tear, or slub defect',
    },
    {
      id: 'cut-shade-bowing',
      bn: 'কাপড়ের শেড অমিল / বাউইং / স্কিউইং',
      en: 'Shade variation / fabric bowing',
    },
    {
      id: 'cut-gsm-width',
      bn: 'কাপড়ের GSM বা প্রস্থ (Width) কম-বেশি',
      en: 'Wrong fabric GSM or width',
    },
    {
      id: 'cut-pattern-error',
      bn: 'প্যাটার্ন / মার্কার ভুল বা উল্টো কাটিং',
      en: 'Pattern / marker / grainline error',
    },
    {
      id: 'cut-shrinkage',
      bn: 'শ্রিঙ্কেজ এলাউন্স ছাড়াই কাটিং হয়েছে',
      en: 'Cut without shrinkage allowance',
    },
  ],
  Printing: [
    {
      id: 'prt-crack-peel',
      bn: 'প্রিন্ট ফেটে যাচ্ছে (Cracking / Low Stretch)',
      en: 'Print cracking or peeling on stretch',
    },
    {
      id: 'prt-curing-wash',
      bn: 'কিউরিং কম হওয়ায় ওয়াশে প্রিন্ট উঠছে',
      en: 'Under-cured ink failing wash fastness',
    },
    {
      id: 'prt-bleeding',
      bn: 'ডাই মাইগ্রেশন / রং ছড়িয়ে যাওয়া (Bleeding)',
      en: 'Dye migration / color bleeding',
    },
    {
      id: 'prt-placement',
      bn: 'প্রিন্টের মাপ বা পজিশন বাঁকা/ভুল',
      en: 'Print placement or artwork size error',
    },
    {
      id: 'prt-smudge',
      bn: 'কালি ছাপ (Smudge), পিনহোল বা ফয়েল ক্ষতি',
      en: 'Screen ink smudge, pinholes, or scorch',
    },
  ],
  Embroidery: [
    {
      id: 'emb-puckering',
      bn: 'চারপাশের কাপড় কুঁকড়ে যাওয়া (Puckering)',
      en: 'Embroidery puckering / wrong backing',
    },
    {
      id: 'emb-density',
      bn: 'স্টিচ ডেনসিটি কম — নিচের কাপড় দেখা যাচ্ছে',
      en: 'Low stitch density / fabric show-through',
    },
    {
      id: 'emb-bobbin-top',
      bn: 'ববিন সুতা উপরে উঠে এসেছে (Tension Error)',
      en: 'Bobbin thread showing on top face',
    },
    {
      id: 'emb-needle-cut',
      bn: 'নিডেল কাট / স্কিপ স্টিচ / সুতা ছিঁড়ে যাওয়া',
      en: 'Needle cut, skipped stitch or thread break',
    },
    {
      id: 'emb-placement',
      bn: 'লোগো প্লেসমেন্ট বা কালার সিকুয়েন্স ভুল',
      en: 'Wrong logo placement or thread sequence',
    },
  ],
  Sewing: [
    {
      id: 'sew-seam-case',
      bn: 'সিম কেস / ববিন টেনশন ও পাকারিং সমস্যা',
      en: 'Seam case / bobbin tension & puckering',
    },
    {
      id: 'sew-fabric-defect',
      bn: 'সেলাইয়ের মধ্যে কাপড়ের ত্রুটি / প্যানেল শেড অমিল',
      en: 'Fabric defect or panel shade mismatch',
    },
    {
      id: 'sew-skip-open',
      bn: 'স্কিপ স্টিচ, ওপেন সিম বা ভাঙা সেলাই',
      en: 'Skip stitch, open seam or broken stitch',
    },
    {
      id: 'sew-needle-hole',
      bn: 'ভুল নিডেলে কাপড় কাটা / নিডেল হোল',
      en: 'Needle hole or fabric cut during sewing',
    },
    {
      id: 'sew-spi-shape',
      bn: 'SPI ভুল / কলার, প্লাকেট বা হেম বাঁকা-ওয়েভি',
      en: 'Wrong SPI / crooked collar, placket or wavy hem',
    },
  ],
  Wash: [
    {
      id: 'wsh-shrinkage',
      bn: 'ওয়াশের পর অতিরিক্ত শ্রিঙ্কেজ — মাপ ছোট',
      en: 'Excessive shrinkage after wash',
    },
    {
      id: 'wsh-shade',
      bn: 'ওয়াশ শেড নষ্ট / ছোপ / ওভার-ব্লিচ',
      en: 'Wash shade variation / uneven bleach spots',
    },
    {
      id: 'wsh-twist',
      bn: 'ওয়াশে বডি বা লেগ টুইস্ট (Spirality)',
      en: 'Garment leg or side seam twist',
    },
    {
      id: 'wsh-damage',
      bn: 'এনজাইম/অ্যাসিড/স্টোনে কাপড়ে ছিদ্র বা ইলাস্টেন নষ্ট',
      en: 'Chemical hole, fabric damage or elastane loss',
    },
    {
      id: 'wsh-trim-rust',
      bn: 'মেটাল বাটন/রিভেটে জং বা হুইস্কার অসমান',
      en: 'Metal trim rust or uneven PP/whisker effect',
    },
  ],
  Finishing: [
    {
      id: 'fin-iron-mark',
      bn: 'স্টিম আয়রনে শাইন / বার্ন বা দাগ পড়া',
      en: 'Iron shine, glaze or scorch mark',
    },
    {
      id: 'fin-oil-stain',
      bn: 'তেলের দাগ, স্পট বা আনকাট সুতা অপরিষ্কার',
      en: 'Oil spot, dirt stain or untrimmed threads',
    },
    {
      id: 'fin-trims-fail',
      bn: 'বাটন, স্ন্যাপ বা জিপার পুল-টেস্ট ফেইল',
      en: 'Button, snap or zipper function/pull fail',
    },
    {
      id: 'fin-label-error',
      bn: 'ভুল মেইন/কেয়ার লেবেল বা প্লেসমেন্ট ত্রুটি',
      en: 'Wrong care/size label or placement error',
    },
  ],
  QC: [
    {
      id: 'qc-measurement-fail',
      bn: 'মেজারমেন্ট টলারেন্স ফেইল (POM সীমাতিরিক্ত বিচ্যুতি)',
      en: 'Measurement out of buyer tolerance',
    },
    {
      id: 'qc-fabric-hole',
      bn: 'কাপড়ে ছিদ্র, শেড অমিল বা স্ল্যাব (Fabric Reject)',
      en: 'Fabric defect, shade variation or hole',
    },
    {
      id: 'qc-seam-case',
      bn: 'সিম কেস / পাকারিং / ওপেন সিম ফেইল',
      en: 'Seam case / puckering / open seam failure',
    },
    {
      id: 'qc-emb-print-wash',
      bn: 'প্রিন্ট / এমব্রয়ডারি / ওয়াশ কোয়ালিটি ফেইল',
      en: 'Print, embroidery or wash quality failure',
    },
    {
      id: 'qc-fit-balance',
      bn: 'ফিট / ডামি ট্রায়াল ও সিমেট্রি রিজেক্ট',
      en: 'Dummy fit / balance & symmetry reject',
    },
  ],
  Ready: [
    {
      id: 'rdy-aql-fail',
      bn: 'ফাইনাল অডিট / বাটন পুল-টেস্ট ফেইল',
      en: 'Final AQL or trim pull-test fail',
    },
    {
      id: 'rdy-buyer-change',
      bn: 'বায়ার স্পেক বা স্টাইল পরিবর্তন করেছে',
      en: 'Buyer spec or style revision',
    },
  ],
  Delivered: [
    {
      id: 'del-buyer-reject',
      bn: 'বায়ার ফিট বা কোয়ালিটি কমেন্টে রিজেক্ট করেছে',
      en: 'Rejected by buyer after fit review',
    },
    {
      id: 'del-revision',
      bn: 'নতুন রিভিশন / প্রোটো-২ দরকার',
      en: 'Returned for revision / 2nd proto',
    },
  ],
  Rejected: [
    {
      id: 'rej-general',
      bn: 'স্টাইল বাতিল / কোয়ালিটি রিজেক্ট',
      en: 'Cancelled or quality rejected',
    },
  ],
};
