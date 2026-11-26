export interface ProcessStepItem {
  stepNumber: number;
  phase: string;
  bnPhase: string;
  department: string;
  bnDepartment: string;
  operations: string[];
  bnOperations: string[];
  criticalChecks: string[];
  bnCriticalChecks: string[];
  proTips: string;
  bnProTips: string;
}

export const PART_TO_PART_PROCESS_FLOW: ProcessStepItem[] = [
  {
    stepNumber: 1,
    phase: 'Tech Pack Audit & Pattern Verification',
    bnPhase: '১. টেক প্যাক অডিট ও প্যাটার্ন যাচাই',
    department: 'Pattern & CAD Section',
    bnDepartment: 'প্যাটার্ন ও ক্যাড সেকশন',
    operations: [
      'Compare buyer spec sheet with CAD master patterns',
      'Check grading increments between sizes (S, M, L, XL)',
      'Calculate fabric wash shrinkage allowance (+/- cm on length & width)',
      'Verify all notch positions for armhole, sleeve head, and placket'
    ],
    bnOperations: [
      'বায়ারের টেক প্যাকের মাপের সাথে ক্যাড মাস্টার প্যাটার্ন মেলানো',
      'প্রতিটি সাইজের গ্রেডিং পার্থক্য (XS থেকে XXL) পরীক্ষা করা',
      'ফেব্রিক ওয়াশ টেস্ট অনুযায়ী লেন্থ ও উইডথে অতিরিক্ত মার্জিন যুক্ত করা',
      'আমহোল, স্লিভ হেড এবং প্লাকেটের নচ মার্ক ঠিক স্থানে আছে কিনা যাচাই'
    ],
    criticalChecks: [
      'Shrinkage test report signed by laboratory',
      'HSP (High Shoulder Point) measurement baseline alignment'
    ],
    bnCriticalChecks: [
      'ল্যাব টেস্টের অনুমোদিত ওয়াশ শ্রিনকেজ রিপোর্ট থাকা আবশ্যক',
      'হাই শোল্ডার পয়েন্ট (HSP) থেকে বডি লেন্থের মার্জিন নিশ্চিত করা'
    ],
    proTips: 'Always cut 1 piece mock-up first to verify fit before cutting full development yardage.',
    bnProTips: 'সম্পূর্ণ ফেব্রিক কাটার আগে সবসময় ১ পিস মক-আপ বানিয়ে ওয়াশ দিয়ে সাইজ চেক করে নিন।'
  },
  {
    stepNumber: 2,
    phase: 'Fabric & Trims In-House Quality Inspection',
    bnPhase: '২. ফেব্রিক ও ট্রিমস ইন-হাউস গুণমান পরীক্ষা',
    department: 'Fabric Store & Lab',
    bnDepartment: 'ফেব্রিক স্টোর ও ইন-হাউস ল্যাব',
    operations: [
      'Check yarn lot number and knit roll shade variation under lightbox (D65)',
      'Inspect GSM weight with circular cutter and gram balance scale',
      'Verify rib fabric torque, recovery percentage, and matching color shade',
      'Inspect sewing thread, matching DTM buttons (18L/16L), woven labels, care tags'
    ],
    bnOperations: [
      'লাইটবক্সের (D65) নিচে ফেব্রিকের শেড ও লট নাম্বার মেলানো',
      'জিএসএম গোল কাটার ও ব্যালেন্স স্কেলে ফেব্রিক ও রিবের সঠিক ওজন মাপা',
      'রিব কাপড়ের স্থিতিস্থাপকতা (Recovery & Stretch) ও বডি কালার ম্যাচিং চেক',
      'সেলাইয়ের সুতা, ডাই টু ম্যাচ (DTM) বাটন, কেয়ার লেবেল ও হ্যাংট্যাগ চেক'
    ],
    criticalChecks: [
      'Color fastness to washing minimum Grade 4',
      'Fabric relaxation rest period: minimum 24 hours unrolled'
    ],
    bnCriticalChecks: [
      'কালার ফাস্টনেস ওয়াশ টেস্টে ন্যূনতম গ্রেড ৪ হতে হবে',
      'কাটার আগে রোল খুলে নিট ফেব্রিককে কমপক্ষে ২৪ ঘণ্টা রিল্যাক্সেশনে রাখা'
    ],
    proTips: 'Never cut knit fabric straight from a freshly opened tight roll—it will bounce back and shrink severely after cutting.',
    bnProTips: 'টাইট রোলে থাকা কাপড় সাথে সাথে কাটবেন না—কাপড় খুলে ২৪ ঘণ্টা বাতাসে ফেলে রাখলে কাটার পর ছোট হবে না।'
  },
  {
    stepNumber: 3,
    phase: 'Precision Cutting & Layer Marking',
    bnPhase: '৩. প্রিসিশন কাটিং ও পার্ট মার্কিং',
    department: 'Cutting Section',
    bnDepartment: 'কাটিং সেকশন',
    operations: [
      'Lay fabric tension-free without stretching length-wise',
      'Check straight grain line alignment parallel to fabric selvedge',
      'Use ultra-sharp straight knife or automated CAD cutter',
      'Make 3mm small precision notch marks on armhole and center placket',
      'Bundle and attach serial number tickets to prevent shade mixing'
    ],
    bnOperations: [
      'কাপড় কোনোরকম টানাটানি ছাড়া সম্পূর্ণ আলগাভাবে লে করা',
      'কাপড়ের কিনারার (Selvedge) সাথে গ্রেইন লাইন হুবহু সোজা রাখা',
      'ধারালো কাটিং নাইফ বা ক্যাড কাটার দিয়ে নিখুঁতভাবে কাটা',
      'আমহোল, হাতার মাথা ও প্লাকেটের মাঝখানে ৩ মিমি ছোট নচ মার্ক দেওয়া',
      'শেড যেন না মেলে তার জন্য প্রতিটি পার্টে বান্ডেল সিরিয়াল ট্যাগ লাগানো'
    ],
    criticalChecks: [
      'Top ply and bottom ply measurement variation must be under 1mm',
      'Check collar interlining grain matches placket grain direction'
    ],
    bnCriticalChecks: [
      'উপরের লেয়ার ও নিচের লেয়ারের মধ্যে ১ মিলিমিটারের বেশি তফাত থাকা চলবে না',
      'কলার ও প্লাকেটের ইন্টারলাইনিংয়ের গ্রেইন লাইন মূল বডির সাথে মিল থাকা'
    ],
    proTips: 'Keep cutting notches under 3mm. Oversized 6mm notches create visible holes during overlock sewing.',
    bnProTips: 'নচ মার্ক কখনো ৩ মিলিমিটারের বেশি বড় করবেন না, অতিরিক্ত বড় নচ দিলে ওভারলকে গর্ত হয়ে যায়।'
  },
  {
    stepNumber: 4,
    phase: 'Interlining & Fusing Calibration',
    bnPhase: '৪. ইন্টারলাইনিং ও ফিউজিং ক্যালিব্রেশন',
    department: 'Fusing Section',
    bnDepartment: 'ফিউজিং সেকশন',
    operations: [
      'Set continuous fusing press temperature to 130°C - 145°C',
      'Calibrate roller pressure between 3.5 bar and 4.0 bar',
      'Maintain dwell time of 12 to 14 seconds inside heating chamber',
      'Check peel bond strength test after 30 minutes cooldown'
    ],
    bnOperations: [
      'ফিউজিং মেশিনের তাপমাত্রা ১৩০°C থেকে ১৪৫°C-এ সেট করা',
      'রোলারের চাপ ৩.৫ বার থেকে ৪.০ বারের মধ্যে নির্ধারণ করা',
      'হিটিং চেম্বারে পাসের সময়কাল ১২ থেকে ১৪ সেকেন্ড রাখা',
      'ঠান্ডা হওয়ার পর আঠার বন্ড শক্তি (Peel Strength) টেনে পরীক্ষা করা'
    ],
    criticalChecks: [
      'No bubbling or resin strike-through on garment outer surface',
      'Interlining edges must be 2mm recessed from seam allowance'
    ],
    bnCriticalChecks: [
      'ফিউজিংয়ের পর কাপড়ের ওপর কোনো বাবল (ফোস্কা) বা আঠার দাগ না থাকা',
      'সিমের প্রান্ত থেকে ইন্টারলাইনিং ২ মিলিমিটার ভেতরে রাখা যাতে সিম পাতলা হয়'
    ],
    proTips: 'Always check fusing machine heat using temperature thermo-paper strips daily.',
    bnProTips: 'ফিউজিং মেশিনের ডিজিটাল মিটার ছাড়াও প্রতিদিন থার্মো-পেপার দিয়ে আসল প্লেটের তাপমাত্রা মেপে নিন।'
  },
  {
    stepNumber: 5,
    phase: 'Floor Sewing Operation - Part by Part',
    bnPhase: '৫. ফ্লোর সুইং অপারেশন - পার্ট বাই পার্ট',
    department: 'Sample Sewing Floor',
    bnDepartment: 'স্যাম্পল সুইং ফ্লোর',
    operations: [
      'Operation A: Placket preparation (fusing, box placket creasing & bottom box stitch)',
      'Operation B: Shoulder join with clear transparent mobilon tape on 4-thread overlock',
      'Operation C: Collar & neck rib attachment (stretch ratio 1 : 0.85 to avoid wavy neckline)',
      'Operation D: Sleeve insertion matching front and back armhole notches',
      'Operation E: Side seam closing (ensuring underarm cross seam matches within 1mm)',
      'Operation F: Sleeve hem & bottom hem 2-needle coverstitch (Flatlock)',
      'Operation G: Button hole making and button stitching with thread shank'
    ],
    bnOperations: [
      'ধাপ ক: প্লাকেট তৈরি (বক্স ফোল্ডিং, নিখুঁত বক্স সেলাই ও নিচের ক্রস স্টিচ)',
      'ধাপ খ: কাঁধের শোল্ডার জয়েন্টে মোবিলন টেপ বা টুইল টেপ দিয়ে ৪-সুতা ওভারলক',
      'ধাপ গ: কলার বা নেক রিব লাগানো (রিবের রেশিও ১:০.৮৫ রাখা যাতে নেক ঢিলে বা ওয়েভ না হয়)',
      'ধাপ ঘ: সামনের ও পেছনের নচ মিলিয়ে হাতার মাথা আর্মহোলে সুন্দর করে বসানো',
      'ধাপ ঙ: সাইড সিম জয়েন্ট (বগলের নিচ পয়েন্ট যেন এপাশ-ওপাশ ১ মিমি বেশিকম না হয়)',
      'ধাপ চ: হাতার মুখ ও বটম হেমের ২-নিডেল কভারস্টিচ (ফ্ল্যাটলক)',
      'ধাপ ছ: স্বয়ংক্রিয় মেশিনে বাটন হোল ও বাটন সেলাই নিশ্চিত করা'
    ],
    criticalChecks: [
      'SPI (Stitches Per Inch) knit: 10-12, Woven: 14-16, Button shank 1.5mm clearance',
      'Underarm point crossing: cross seams must meet at a perfect "+" intersection'
    ],
    bnCriticalChecks: [
      'নিটে ১০-১২ এসপিআই, ওভেনে ১৪-১৬ এসপিআই বজায় রাখা',
      'বগলের নিচে সামনের ও পেছনের সিমের যোগফল যেন একদম নিখুঁত "+" চিহ্নের মতো মিলে'
    ],
    proTips: 'Always use Mobilon tape at the shoulder seam. Without mobilon tape, the shoulder will stretch out after washing.',
    bnProTips: 'কাঁধের সেলাইয়ে অবশ্যই মোবিলন টেপ দিন, অন্যথায় ২-৩ বার পরলেই কাঁধের কাপড় ঝুলে নষ্ট হয়ে যাবে।'
  },
  {
    stepNumber: 6,
    phase: 'Thread Trimming & Spot Cleaning',
    bnPhase: '৬. থ্রেড ট্রিমিং ও স্পট ক্লিনিং',
    department: 'Finishing & Trimming',
    bnDepartment: 'ফিনিশিং ও ট্রিমিং সেকশন',
    operations: [
      'Use pneumatic vacuum thread suction trimmer to cleanly cut chain tails',
      'Ensure overlock thread tails at collar and hem are neatly locked inside seams',
      'Inspect garment under bright 1000 Lux inspection table for machine oil spots',
      'Clean oil traces using solvent spot cleaner gun with warm air drying'
    ],
    bnOperations: [
      'ভ্যাকুয়াম সাকশন থ্রেড ট্রিমার দিয়ে অতিরিক্ত সুতা সুন্দরভাবে কাটা',
      'কলার ও হেমের মাথার ওভারলক সুতা ভেতরে ঢুকিয়ে লক স্টিচ করা',
      '১০০০ লাক্স লাইটের টেবিলে কোনো মেশিনের তেলের দাগ আছে কিনা পরীক্ষা করা',
      'তেলের দাগ থাকলে স্পটিং গান ও গরম বাতাস দিয়ে সাথে সাথে দাগ দূর করা'
    ],
    criticalChecks: [
      'Zero loose thread ends longer than 2mm anywhere on inside or outside',
      'Spotting area must show zero chemical watermarks or ring marks'
    ],
    bnCriticalChecks: [
      'পোশাকের ভেতরে বা বাইরে ২ মিলিমিটারের বেশি কোনো বাড়তি সুতা থাকা চলবে না',
      'দাগ তোলার পর কোনো কেমিক্যালের রিং দাগ বা কালার ফেড হওয়া চলবে না'
    ],
    proTips: 'Never cut overlock threads flush to the edge without back-tacking—the seam will unravel during garment washing.',
    bnProTips: 'ওভারলকের মাথার সুতা কখনো গোঁড়ায় কাটবেন না, সুতার মাথা সিমের ভেতরে লক না করলে ধোয়ার সাথে সাথে সেলাই খুলে যাবে।'
  },
  {
    stepNumber: 7,
    phase: 'Steam Ironing & 3D Mannequin Fit Session',
    bnPhase: '৭. স্টিম আয়রন ও ৩ডি ম্যানিকুইন ডামি ফিটিং',
    department: 'Pressing & Sample Quality',
    bnDepartment: 'প্রেসিং ও স্যাম্পল কিউসি',
    operations: [
      'Use industrial vacuum steam iron at controlled 1.2 bar steam pressure',
      'Iron placket, collar roll, and shoulder seams smoothly without shiny iron marks',
      'Mount finished sample onto size-appropriate Alvanon 3D fitting mannequin',
      'Inspect collar balance, shoulder drop, front-to-back hem balance, and side drape'
    ],
    bnOperations: [
      'ভ্যাকুয়াম স্টিম আয়রন টেবিলে কাপড়ের ধরন অনুযায়ী আয়রন করা',
      'কলার রোল, প্লাকেট ও শোল্ডার আয়রন করার সময় কাপড়ে যেন কোনো চকচকে দাগ না পড়ে',
      'তৈরি পোশাকটি সাইজ অনুযায়ী আলভানন ৩ডি ডামিতে (Mannequin) পরানো',
      'কলার সোজা আছে কিনা, শোল্ডার ঠিক বসেছে কিনা এবং নিচের বটম হেম সোজা আছে কিনা পরীক্ষা'
    ],
    criticalChecks: [
      'No iron shine or burn sheen on dark poly/cotton blends',
      'Side seam must hang strictly vertical without twisting forward or backward'
    ],
    bnCriticalChecks: [
      'কালো বা নেভি কাপড়ে কোনো চকচকে আয়রনের পোড়া দাগ না থাকা',
      'সাইড সিম সামনের বা পেছনের দিকে বাঁকা না হয়ে সম্পূর্ণ খাড়া সোজা ঝুলে থাকা'
    ],
    proTips: 'Always iron using Teflon shoe cover on the iron sole to prevent glaze and shine marks.',
    bnProTips: 'আয়রনের নিচে সবসময় টেফলন শু কভার (Teflon shoe) ব্যবহার করুন, এতে কাপড়ে চকচকে দাগ হবে না।'
  },
  {
    stepNumber: 8,
    phase: 'Final 100% Measurement Audit & Buyer Dispatch Dossier',
    bnPhase: '৮. ফাইনাল ১০০% মেজারমেন্ট অডিট ও বায়ার ফাইল তৈরি',
    department: 'Sample Room QC & Merchandising',
    bnDepartment: 'স্যাম্পল রুম কিউসি ও মার্চেন্ডাইজিং',
    operations: [
      'Lay sample completely flat on illuminated measurement table for 15 minutes',
      'Measure all 14+ POM points against buyer spec sheet with steel tailor tape',
      'Record deviation on QC certificate (Green for Pass, Amber for Warning, Red for Out)',
      'Attach official sample tag with Style, PO, Color, Date, and Sampleman sign',
      'Pack sample inside premium polybag with silica gel and hanger ready for dispatch'
    ],
    bnOperations: [
      'মেজারমেন্ট করার আগে পোশাকটি টেবিলের ওপর ১৫ মিনিট স্বাভাবিকভাবে সমান করে রাখা',
      'স্টিল টেপ দিয়ে বায়ারের টেক প্যাকের ১৪টি মেজারমেন্ট পয়েন্ট (POM) ১/১ মাপা',
      'প্রতিটি মাপের টলারেন্স কিউসি শিটে এন্ট্রি দেওয়া (পাস হলে সবুজ, ফেল হলে লাল)',
      'স্যাম্পল ট্যাগ যুক্ত করা (বায়ার নাম, স্টাইল, সাইজ, স্যাম্পলম্যানের স্বাক্ষরসহ)',
      'বায়ারের কুরিয়ারের জন্য হ্যাঙ্গার ও সিলিকা জেলসহ পলিপ্যাকে নিরাপদে প্যাক করা'
    ],
    criticalChecks: [
      '100% POM measurements within specified tolerance (typically ±0.5" or ±1.0 cm)',
      'Full QC Audit Certificate signed by Sample Room In-charge'
    ],
    bnCriticalChecks: [
      'সকল পরিমাপ বায়ারের অনুমোদিত টলারেন্সের (±০.৫" বা ±১ সেমি) মধ্যে থাকা',
      'স্যাম্পল রুম ইন-চার্জের স্বাক্ষরযুক্ত কিউসি সনদ থাকা আবশ্যক'
    ],
    proTips: 'Never stretch the garment while measuring—just gently smooth out fabric wrinkles with your palm.',
    bnProTips: 'মাপ নেওয়ার সময় পোশাক টেনে ধরবেন না—হাতের তালু দিয়ে আলতোভাবে ভাজ সোজা করে ফিতা বসান।'
  }
];

export interface QualityTroubleshootingRule {
  id: string;
  defectName: string;
  bnDefectName: string;
  symptom: string;
  bnSymptom: string;
  rootCauses: string[];
  bnRootCauses: string[];
  howToSolve: string[];
  bnHowToSolve: string[];
  preventiveRule: string;
  bnPreventiveRule: string;
}

export const QUALITY_TROUBLESHOOTING_RULES: QualityTroubleshootingRule[] = [
  {
    id: 'puckering',
    defectName: 'Seam Puckering (Wavy Seams)',
    bnDefectName: 'সিম পাকারিলং (সেলাইয়ের কাপড় কুঁচকানো বা কুঁচি পড়া)',
    symptom: 'Seam line wrinkles like an accordion after sewing or washing.',
    bnSymptom: 'সেলাই করার পর বা ওয়াশের পর সেলাইয়ের দাগ বরাবর কাপড় কুঁচকে উঁচু-নিচু হয়ে থাকে।',
    rootCauses: [
      'Upper needle thread tension is set too tight',
      'Needle is too thick for fabric GSM (e.g. using Nm 90 on 140 GSM jersey)',
      'Feed dog pulling fabric faster than presser foot can feed',
      'Sewing thread shrinkage is higher than fabric shrinkage'
    ],
    bnRootCauses: [
      'মেশিনের ওপরের সুতার টেনশন অতিরিক্ত টাইট থাকা',
      'কাপড়ের তুলনায় অতিরিক্ত মোটা সুই ব্যবহার করা (যেমন ১৪০ জিএসএম টি-শার্টে ৯০ নম্বরের সুই)',
      'মেশিনের ফিড ডগ এবং প্রেশার ফুটের চাপের ভারসাম্যহীনতা',
      'কাপড়ের তুলনায় সেলাইয়ের সুতার সংকোচন বেশি হওয়া'
    ],
    howToSolve: [
      'Loosen top tension nut until stitch locks evenly in the center of ply',
      'Switch to smaller needle size (e.g., Nm 70/10 Ball Point for knitwear)',
      'Lower presser foot pressure so operator does not stretch fabric while feeding',
      'Use high-quality core-spun poly thread with low elongation'
    ],
    bnHowToSolve: [
      'ওপরের টেনশন নাট সামান্য ঢিলা করে সুতার ভারসাম্য ঠিক করুন',
      'সুইয়ের সাইজ ছোট করে ৭০/১০ বল পয়েন্ট (SES) সুই ব্যবহার করুন',
      'প্রেশার ফুটের চাপ কমিয়ে দিন যাতে সুইংম্যান কাপড় টেনে না ধরে',
      'ভালো মানের কোর-স্পান পলিয়েস্টার সুতা ব্যবহার করুন'
    ],
    preventiveRule: 'Always test 30cm seam on scrap fabric with the exact same wash recipe before starting bulk sample.',
    bnPreventiveRule: 'স্যাম্পল সেলাই করার আগে একই কাপড়ে ৩০ সেমি সেলাই করে ওয়াশ দিয়ে চেক করে নিন।'
  },
  {
    id: 'wavy_neck',
    defectName: 'Wavy / Stretched Neckline (Ruffled Collar)',
    bnDefectName: 'কলার বা নেক রিবের ঢেউ খেলানো (Wavy Neckline)',
    symptom: 'Neckline ripples like lettuce leaves instead of laying flat against chest.',
    bnSymptom: 'টি-শার্ট বা পোলো পরলে গলার রিব ফ্ল্যাট হয়ে না বসে ঢেউয়ের মতো বাইরের দিকে উল্টে থাকে।',
    rootCauses: [
      'Neck rib was cut too long (1:1 ratio with body circumference)',
      'Sewing operator stretched the body fabric instead of tensioning the rib',
      'Rib spandex elastane percentage is inferior and loses recovery',
      'Differential feed ratio on overlock machine is set wrong'
    ],
    bnRootCauses: [
      'নেক রিব বডির পরিমাপের সমান সমান বড় করে কাটা (সঠিক রেশিও না মানা)',
      'সেলাইয়ের সময় স্যাম্পলম্যান বডির কাপড় টেনেছেন কিন্তু রিব টানেননি',
      'রিবে পর্যাপ্ত স্প্যানডেক্স বা ইলাস্টেন না থাকা',
      'ওভারলক মেশিনের ডিফারেনশিয়াল ফিড রেশিও ঠিক না থাকা'
    ],
    howToSolve: [
      'Cut rib 15% to 18% shorter than neck opening (standard 1 : 0.85 ratio)',
      'Divide both neckline and rib into 4 equal quarters using pins/notches',
      'Gently stretch the rib only to match the body quarter points while keeping body relaxed',
      'Adjust overlock differential feed lever slightly up (toward gathering)'
    ],
    bnHowToSolve: [
      'বডির গলার ঘেরের চেয়ে রিব সবসময় ১৫% থেকে ১৮% ছোট করে কাটুন (অনুপাত ১:০.৮৫)',
      'গলা এবং রিব দুটিকেই সমান ৪ ভাগে পিন বা নচ দিয়ে চিহ্নিত করে নিন',
      'সেলাইয়ের সময় বডি ঢিলা রেখে শুধু রিবটিকে আলতো টেনে ৪টি চিহ্নের সাথে মিলান',
      'ওভারলকের ডিফারেনশিয়াল ফিড লিভার সামান্য উপরের দিকে দিয়ে অ্যাডজাস্ট করুন'
    ],
    preventiveRule: 'The golden rule of knit necklines: stretch the rib, never stretch the body!',
    bnPreventiveRule: 'নিট গলার মূল সূত্র: কেবল রিব টানবেন, বডির কাপড় কখনোই টানবেন না!'
  },
  {
    id: 'twisting',
    defectName: 'Body Spirality & Side Seam Twisting',
    bnDefectName: 'বডি টুইস্টিং বা সাইড সিম ঘুরে যাওয়া (Spirality)',
    symptom: 'Side seam twists from underarm toward center front after washing.',
    bnSymptom: 'পোশাক একবার ধোয়ার পর সাইড সিম সোজা না থেকে পেটের সামনের দিকে বা পেছনের দিকে বাঁকা হয়ে চলে আসে।',
    rootCauses: [
      'Circular knitting torque rotation (yarn twist lively bias tension)',
      'Fabric laid on cutting table off-grain without squaring selvedge',
      'Different tensions applied to front panel and back panel during side seaming'
    ],
    bnRootCauses: [
      'সার্কুলার নিটিংয়ের সুতার ঘূর্ণন টর্ক (সিঙ্গেল জার্সিতে বেশি হয়)',
      'কাটিং টেবিলে কাপড়ের গ্রেইন লাইন সোজা না রেখে বাঁকা করে লে করা',
      'সাইড সিম সেলাইয়ের সময় সামনের ও পেছনের পার্ট অসমান টেনশনে টানা'
    ],
    howToSolve: [
      'Use resin heat-setting during fabric stenter finishing at dyeing mill',
      'Check fabric grain line with square ruler before cutting front/back panels',
      'Ensure side seam start and end notches align without pulling one ply'
    ],
    bnHowToSolve: [
      'ডায়িং মিল থেকে স্টেন্টারে হিট-সেট ও কম্প্যাক্টিং করা ফেব্রিক ব্যবহার করা',
      'কাটার আগে সমকোণ স্কেল দিয়ে গ্রেইন লাইন সম্পূর্ণ সোজা কিনা চেক করা',
      'সাইড সিম জোড়ার সময় ওপর ও নিচের কাপড় সমান গতিতে ফিড করা'
    ],
    preventiveRule: 'Buyer tolerance for twisting is maximum 3% to 4%. If fabric spirality exceeds 5%, do not cut without heat-setting.',
    bnPreventiveRule: 'বায়ারের টুইস্টিং গ্রহণযোগ্যতা সর্বোচ্চ ৩-৪%। ৫%-এর বেশি হলে ডায়িং ফিনিশিং ছাড়া স্যাম্পল বানাবেন না।'
  },
  {
    id: 'needle_cuts',
    defectName: 'Needle Cut Holes at Seams',
    bnDefectName: 'সুইয়ের আঘাতে কাপড়ে ছিদ্র বা সুতা কাটা (Needle Cuts)',
    symptom: 'Tiny pinholes develop along the overlock seam line after washing.',
    bnSymptom: 'সেলাই করার পর বা ধোয়ার পর সেলাই লাইনের গা ঘেঁষে ছোট ছোট ছিদ্র বা ফুটো তৈরি হয়।',
    rootCauses: [
      'Using sharp (R) needle tip on knit fabrics instead of ball-point (SES/SUK)',
      'Burred, bent, or dull needle tip that pierces through yarn threads',
      'Needle temperature overheating at high sewing machine RPM (above 4500 RPM)',
      'Dry fabric moisture level (below 4% relative humidity)'
    ],
    bnRootCauses: [
      'নিট কাপড়ে বল পয়েন্ট সুইয়ের বদলে ওভেনের ধারালো শার্প (R) সুই ব্যবহার করা',
      'সুইয়ের মাথায় ধার নষ্ট হওয়া, খাঁজকাটা বা ভোঁতা হওয়া',
      'হাই স্পিডে একটানা চালানোর কারণে সুই অতিরিক্ত গরম হয়ে সুতা পুড়িয়ে ফেলা',
      'ফেব্রিক অতিরিক্ত শুকনো থাকা'
    ],
    howToSolve: [
      'Switch immediately to Ball Point Needle: SES (Light Ball) or SUK (Medium Ball)',
      'Change sewing needle every 8 hours or whenever it touches a metal presser foot',
      'Use silicone thread lubricant oil on top thread guide to reduce needle friction heat'
    ],
    bnHowToSolve: [
      'অবিলম্বে বল পয়েন্ট সুই ব্যবহার করুন: টি-শার্টে SES, লাইক্রা যুক্ত কাপড়ে SUK',
      'প্রতি ৮ ঘণ্টা পর পর বা কোনো মেটালে সুই বাড়ি খেলে নতুন সুই লাগান',
      'সুই ঠান্ডা রাখতে টপ থ্রেড গাইডে সিলিকন লুব্রিকেন্ট স্প্রে বা অয়েল প্যাড ব্যবহার করুন'
    ],
    preventiveRule: 'Run fingernail test along the needle tip. If your nail catches any burr, discard the needle immediately.',
    bnPreventiveRule: 'সুইয়ের মাথায় নখ বুলিয়ে চেক করুন—নখে কোনো খাঁজ লাগলে সাথে সাথে সুই ফেলে দিন।'
  },
  {
    id: 'placket_imbalance',
    defectName: 'Uneven Polo Placket & Buttonhole Defect',
    bnDefectName: 'পোলো প্লাকেট অসমান হওয়া ও বোতামের অসামঞ্জস্য',
    symptom: 'Top of placket sticks out unevenly or button line does not sit in center.',
    bnSymptom: 'পোলো শার্টের প্লাকেটের এক পাশ উঁচু আরেক পাশ নিচু হয়ে থাকে অথবা বোতাম লাগালে কুঁচকে যায়।',
    rootCauses: [
      'Placket interlining cut on cross grain instead of straight grain',
      'Unequal folding depth between upper placket and under placket',
      'Corner cut at bottom box placket was too deep or too shallow'
    ],
    bnRootCauses: [
      'প্লাকেটের ইন্টারলাইনিং সোজা গ্রেইনে না কেটে আড়াআড়ি কাটা',
      'ওপরের প্লাকেট ও ভেতরের প্লাকেটের ভাঁজ সমান না হওয়া (যেমন ১.২৫" বনাম ১.৪০")',
      'প্লাকেটের নিচের ট্রায়াঙ্গেল কাটার সময় অতিরিক্ত গভীরে বা অগভীরে কাচি চালানো'
    ],
    howToSolve: [
      'Use dedicated aluminium folding template / iron jig for placket creasing',
      'Cut bottom triangle corner exactly 1mm before the stitch line',
      'Stitch bottom cross box (X box) with uniform 1.0 inch height'
    ],
    bnHowToSolve: [
      'প্লাকেট ভাঁজের জন্য নিখুঁত অ্যালুমিনিয়াম ফোল্ডিং জিপ বা আয়রন টেমপ্লেট ব্যবহার করুন',
      'নিচের ট্রায়াঙ্গেল কাটার সময় সেলাই লাইনের ঠিক ১ মিলিমিটার আগে থামুন',
      'নিচের ক্রস বক্স (X box) নিখুঁত ১ ইঞ্চি মাপে সোজা করে সেলাই করুন'
    ],
    preventiveRule: 'Placket alignment tolerance is 0mm. Both left and right placket tops must meet collar seam flush.',
    bnPreventiveRule: 'প্লাকেটের মাথা কলারের সাথে একদম ফ্লাশ হতে হবে—উঁচু-নিচু কোনো টলারেন্স গ্রহণযোগ্য নয়।'
  }
];
