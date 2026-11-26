export type Language = 'bn' | 'en';

export const t = (lang: Language, bn: string, en: string) => (lang === 'bn' ? bn : en);

export const TRANSLATIONS = {
  appName: {
    bn: 'Smart Garments Academy',
    en: 'Smart Garments Academy'
  },
  appSubtitle: {
    bn: 'গার্মেন্টস ও টেক্সটাইল পূর্ণাঙ্গ শিক্ষা ও হ্যান্ডবুক · ডেভেলপার: আসাদুল ইসলাম',
    en: 'Complete Garments & Textile Learning Hub · Developer: Asadul Islam'
  },
  tabs: {
    floor: { bn: 'স্যাম্পল ফ্লোর', en: 'Floor Board' },
    techpackguide: { bn: 'টেক প্যাক ও স্যাম্পল মেকিং গাইড', en: 'Tech Pack & Sample Guide' },
    buyerspecs: { bn: 'দেশ ও বায়ার মেজারমেন্ট', en: 'Buyer Specs & Sizes' },
    request: { bn: 'নতুন এন্ট্রি (SR)', en: 'New Sample (SR)' },
    converter: { bn: 'ফিতা কনভার্টার', en: 'Tape & Converter' },
    qc: { bn: 'মেজারমেন্ট QC', en: 'QC Auditor' },
    team: { bn: 'স্যাম্পলম্যান রোস্টার', en: 'Samplemen Team' }
  },
  stats: {
    total: { bn: 'চলতি স্যাম্পল', en: 'Active Samples' },
    sewing: { bn: 'স্যুইং চলছে', en: 'Under Sewing' },
    qc: { bn: 'QC অডিট টেবিল', en: 'QC Audit Table' },
    ready: { bn: 'ডেলিভারির জন্য রেডি', en: 'Ready for Dispatch' }
  },
  status: {
    Cutting: { bn: 'কাটিং হচ্ছে', en: 'Cutting' },
    Printing: { bn: 'প্রিন্টিং চলছে', en: 'Printing' },
    Embroidery: { bn: 'এমব্রয়ডারি চলছে', en: 'Embroidery' },
    Sewing: { bn: 'স্যুইং চলছে', en: 'Sewing' },
    Wash: { bn: 'ওয়াশ চলছে', en: 'Washing' },
    Finishing: { bn: 'আয়রনিং ও ফিনিশিং', en: 'Finishing' },
    QC: { bn: 'কিউসি অডিট', en: 'QC Audit' },
    Ready: { bn: 'রেডি টু ডেলিভারি', en: 'Ready' },
    Delivered: { bn: 'ডেলিভার্ড', en: 'Delivered' },
    Rejected: { bn: 'রিজেক্ট / বাতিল', en: 'Rejected' }
  }
};
