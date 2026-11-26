export type CareerChapterId =
  | 'all'
  | 'prod_finishing'
  | 'qc_audit'
  | 'cutting_cad'
  | 'mech_ie'
  | 'merch_store'
  | 'textile_wash'
  | 'hr_welfare'
  | 'medical_safety';

export interface RoleKeyResponsibility {
  title: string;
  detail: string;
}

export interface RoleInterviewQA {
  question: string;
  answer: string;
}

export interface RoleInterviewGuide {
  keyResponsibilities: RoleKeyResponsibility[];
  questions: RoleInterviewQA[];
  boardAdvice: string;
}

export interface CareerRoleEntry {
  id: string;
  chapterNo: string;
  roleOrder: number;
  chapter: Exclude<CareerChapterId, 'all'>;
  chapterTitleBn: string;
  roleTitleBn: string;
  roleTitleEn: string;
  levelTagBn: string;
  reportingToBn: string;
  promotionPathBn: string;
  overviewBn: string;
  dailyDutiesBn: string[];
  whatToLearnBn: string[];
  practicalLessonBn: {
    title: string;
    points: string[];
  };
  rulesAndReasonsBn: {
    rule: string;
    reason: string;
  }[];
  commonMistakesBn: {
    mistake: string;
    fix: string;
  }[];
  interviewTipsBn: string[];
  interviewGuide?: RoleInterviewGuide;
  proAdviceBn: string;
}

export const CAREER_CHAPTERS: {
  id: CareerChapterId;
  no: string;
  bn: string;
  en: string;
}[] = [
  { id: 'all', no: '০১–০৮', bn: 'সম্পূর্ণ বই (৩৭ পদ)', en: 'Full Book (37 Roles)' },
  {
    id: 'prod_finishing',
    no: 'অধ্যায় ১',
    bn: 'স্যুইং, ইনপুট, স্পট, আয়রন ও প্যাকিং',
    en: 'Sewing, Input, Spot, Iron & Packing',
  },
  { id: 'qc_audit', no: 'অধ্যায় ২', bn: 'কোয়ালিটি (QC/QA) ও অডিট', en: 'Quality & AQL Audit' },
  { id: 'cutting_cad', no: 'অধ্যায় ৩', bn: 'কাটিং, CAD ও স্যাম্পল', en: 'Cutting, CAD & Sample' },
  { id: 'mech_ie', no: 'অধ্যায় ৪', bn: 'মেকানিক, বয়লার ও IE', en: 'Mechanics, Utility & IE' },
  {
    id: 'merch_store',
    no: 'অধ্যায় ৫',
    bn: 'মার্চেন্ডাইজিং, স্টোর, লোডার, ড্রাইভার ও IT',
    en: 'Merchandising, Store, Loader, Driver & IT',
  },
  {
    id: 'textile_wash',
    no: 'অধ্যায় ৬',
    bn: 'স্পিনিং, নিটিং, ডাইং, ওয়াশ ও ETP',
    en: 'Spinning, Knitting, Dyeing, Wash & ETP',
  },
  {
    id: 'hr_welfare',
    no: 'অধ্যায় ৭',
    bn: 'HR, ক্লিনার, সুইপার, পিওন, কেয়ার ও ডাইনিং',
    en: 'HR, Cleaner, Sweeper, Peon, Care & Dining',
  },
  {
    id: 'medical_safety',
    no: 'অধ্যায় ৮',
    bn: 'মেডিকেল, ফায়ার ফাইটার ও সিকিউরিটি',
    en: 'Medical, Fire & Security',
  },
];
