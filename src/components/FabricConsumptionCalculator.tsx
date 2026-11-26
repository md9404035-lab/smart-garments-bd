import React, { useState, useMemo, useRef } from 'react';
import { Language } from '../utils/translations';
import { parseBnNumber, sanitizeNumericInput } from '../utils/numberInput';
import {
  Calculator,
  Layers,
  Sparkles,
  Copy,
  Check,
  Package,
  Info,
  Sliders,
  TrendingUp,
  CheckCircle2,
} from 'lucide-react';

export interface GarmentTypePreset {
  id: string;
  nameBn: string;
  nameEn: string;
  category: 'tops' | 'bottoms' | 'outerwear';
  defaultLengthInch: number;
  defaultWidthInch: number; // 1/2 chest for tops, 1/2 hip/thigh for bottoms
  defaultSecondaryInch: number; // Sleeve length for tops, Inseam for bottoms
  defaultFabricWidthInch: number; // 58", 60", 72" open / tube dia
  defaultAllowancePercent: number;
  defaultRibTrimPercent: number; // Rib/Collar or Pocketing/Lining extra %
  defaultGsm: number;
  formulaDescriptionBn: string;
  formulaDescriptionEn: string;
}

const GARMENT_PRESETS: GarmentTypePreset[] = [
  {
    id: 'tshirt',
    nameBn: 'বেসিক ক্রু-নেক টি-শার্ট (Basic T-Shirt)',
    nameEn: 'Basic Crew-Neck T-Shirt',
    category: 'tops',
    defaultLengthInch: 28,
    defaultWidthInch: 21,
    defaultSecondaryInch: 8.5,
    defaultFabricWidthInch: 60,
    defaultAllowancePercent: 8,
    defaultRibTrimPercent: 5,
    defaultGsm: 180,
    formulaDescriptionBn:
      '[(বডি লেন্থ + স্লিভ লেন্থ + ৪.৫" এলাউন্স) × ২] ÷ (ফেব্রিক ডায়ায় পিস ফিট) + ওয়েস্টেজ + ৫% নেক রিব',
    formulaDescriptionEn:
      '[(Body Length + Sleeve + 4.5" allowance) * 2] / (Width layout pieces) + wastage + 5% rib',
  },
  {
    id: 'polo',
    nameBn: 'পোলো শার্ট - কলার ও প্লাকেট (Polo Shirt)',
    nameEn: 'Pique Polo Shirt',
    category: 'tops',
    defaultLengthInch: 28.5,
    defaultWidthInch: 21.5,
    defaultSecondaryInch: 9.0,
    defaultFabricWidthInch: 60,
    defaultAllowancePercent: 10,
    defaultRibTrimPercent: 6,
    defaultGsm: 220,
    formulaDescriptionBn:
      'বডি ও হাতার পিকুয়ে কাপড় + প্লাকেট/সাইড স্লিট + ফ্ল্যাট-নিট কলার/কাফের অতিরিক্ত হিসাব',
    formulaDescriptionEn:
      'Body & sleeve pique fabric + placket/side slit + flat-knit collar & cuff allowance',
  },
  {
    id: 'shirt',
    nameBn: 'ফর্মাল ও ক্যাজুয়াল ওভেন শার্ট (Woven Shirt)',
    nameEn: 'Long Sleeve Woven Shirt',
    category: 'tops',
    defaultLengthInch: 30,
    defaultWidthInch: 22,
    defaultSecondaryInch: 25.5,
    defaultFabricWidthInch: 58,
    defaultAllowancePercent: 8,
    defaultRibTrimPercent: 4,
    defaultGsm: 130,
    formulaDescriptionBn:
      'ফ্রন্ট (২), ব্যাক (১), হাতা (২), ইয়ক, কলার ও কাফ মার্কার + ৪% কলার-কাফ ফিউজিং/ইন্টারলাইনিং',
    formulaDescriptionEn:
      'Fronts, back, 2 sleeves, yoke, 2-piece collar & cuffs + 4% collar interlining reference',
  },
  {
    id: 'check-shirt',
    nameBn: 'চেক / স্ট্রাইপ ফ্ল্যানেল ও লিনেন শার্ট (Check/Linen)',
    nameEn: 'Check Flannel / Linen Shirt',
    category: 'tops',
    defaultLengthInch: 30.5,
    defaultWidthInch: 22.5,
    defaultSecondaryInch: 25.5,
    defaultFabricWidthInch: 58,
    defaultAllowancePercent: 14,
    defaultRibTrimPercent: 4,
    defaultGsm: 175,
    formulaDescriptionBn:
      'চেক ও স্ট্রাইপ ম্যাচিং (পকেট/প্লাকেট/হাতা রিপিট ম্যাচ) করার জন্য অতিরিক্ত ১২–১৫% মার্কার ওয়েস্টেজ ধরা হয়',
    formulaDescriptionEn:
      'Includes 12-15% extra marker wastage for plaid/check repeat matching & linen pre-wash shrinkage',
  },
  {
    id: 'trouser',
    nameBn: 'ফরমাল ট্রাউজার / চিনো প্যান্ট (Trouser / Chino)',
    nameEn: 'Formal Trouser / Chino Pants',
    category: 'bottoms',
    defaultLengthInch: 42,
    defaultWidthInch: 13.5,
    defaultSecondaryInch: 31,
    defaultFabricWidthInch: 58,
    defaultAllowancePercent: 7,
    defaultRibTrimPercent: 6,
    defaultGsm: 245,
    formulaDescriptionBn:
      '[(আউটসিম + ৫" ওয়েস্টব্যান্ড/বটম ফোল্ড) × ২] ÷ ৩৬ + ৬% পকেটিং ও বেল্ট লুপ কাপড়',
    formulaDescriptionEn:
      '[(Outseam + 5" waistband/hem allowance) * 2] / 36 + 6% pocketing & waistband trim',
  },
  {
    id: 'jeans',
    nameBn: '৫-পকেট ডেনিম জিন্স প্যান্ট (5-Pocket Jeans)',
    nameEn: '5-Pocket Denim Jeans',
    category: 'bottoms',
    defaultLengthInch: 43,
    defaultWidthInch: 14,
    defaultSecondaryInch: 32,
    defaultFabricWidthInch: 58,
    defaultAllowancePercent: 9,
    defaultRibTrimPercent: 5,
    defaultGsm: 380,
    formulaDescriptionBn:
      'ডেনিম লেগ প্যানেল + ব্যাক ইয়ক + কয়েন/ব্যাক পকেট (পিস প্রতি ~১.২৫–১.৪৫ গজ) + ওয়াশ শ্রিঙ্কেজ',
    formulaDescriptionEn:
      'Denim leg panels + back yoke + back/coin pockets (~1.25-1.45 yds/pc) + enzyme wash shrinkage',
  },
  {
    id: 'cargo',
    nameBn: 'কার্গো প্যান্ট — ৬/৮ পকেট (Cargo Work Pant)',
    nameEn: 'Multi-Pocket Cargo Pant',
    category: 'bottoms',
    defaultLengthInch: 43,
    defaultWidthInch: 14.5,
    defaultSecondaryInch: 31.5,
    defaultFabricWidthInch: 58,
    defaultAllowancePercent: 11,
    defaultRibTrimPercent: 7,
    defaultGsm: 270,
    formulaDescriptionBn:
      'মূল ট্রাউজার পার্ট + দুই থাইয়ে বেলো পকেট ও ফ্ল্যাপ + নি-প্যাচ ও সাইড স্ট্র্যাপ (~১.৫–১.৭৫ গজ/পিস)',
    formulaDescriptionEn:
      'Trouser legs + bellow side cargo pockets/flaps + knee reinforcement panels',
  },
  {
    id: 'hoodie',
    nameBn: 'ফ্লিস হুডি / সোয়েটশার্ট (Hoodie / Pullover)',
    nameEn: 'Fleece Hoodie / Pullover',
    category: 'outerwear',
    defaultLengthInch: 29,
    defaultWidthInch: 24,
    defaultSecondaryInch: 25,
    defaultFabricWidthInch: 60,
    defaultAllowancePercent: 12,
    defaultRibTrimPercent: 8,
    defaultGsm: 310,
    formulaDescriptionBn:
      'বডি + ফুল স্লিভ + ডাবল-লেয়ার হুড ক্যাপ + ক্যাঙ্গারু পকেট + ৮% রিব (কাফ ও বটম)',
    formulaDescriptionEn:
      'Body + full sleeves + double-layer hood + kangaroo pouch + 8% cuff/hem 2x2 rib',
  },
  {
    id: 'puffer',
    nameBn: 'পাফার / উইন্ডব্রেকার জ্যাকেট (Puffer / Jacket)',
    nameEn: 'Nylon Puffer / Shell Jacket',
    category: 'outerwear',
    defaultLengthInch: 28.5,
    defaultWidthInch: 23.5,
    defaultSecondaryInch: 25.5,
    defaultFabricWidthInch: 58,
    defaultAllowancePercent: 12,
    defaultRibTrimPercent: 15,
    defaultGsm: 110,
    formulaDescriptionBn:
      'বডি/স্লিভ/হুড শেল নাইলন + কুইল্টিংয়ের পর প্যানেল সংকোচন (~১.৬–১.৯ গজ) ও আলাদা লাইনিং',
    formulaDescriptionEn:
      'Outer nylon shell panels + quilting take-up allowance (~1.6-1.9 yds/pc) + inner lining buffer',
  },
  {
    id: 'dress',
    nameBn: 'লেডিস ড্রেস / শিফন কুর্তি (Dress / Kurti)',
    nameEn: 'Ladies Chiffon Dress / Kurti',
    category: 'tops',
    defaultLengthInch: 40,
    defaultWidthInch: 21,
    defaultSecondaryInch: 21,
    defaultFabricWidthInch: 54,
    defaultAllowancePercent: 10,
    defaultRibTrimPercent: 12,
    defaultGsm: 95,
    formulaDescriptionBn:
      'লং ফ্লেয়ার বডি ও ফুল হাতা (৫৪" বায়াস/ন্যারো প্রস্থ) + ভেতরের সিল্ক লাইনিং/আস্তর',
    formulaDescriptionEn:
      'Long flared bodice/skirt & sleeves on 54" narrow chiffon width + inner lining allowance',
  },
  {
    id: 'blazer',
    nameBn: 'ব্লেজার / উল ওভারকোট (Blazer / Wool Coat)',
    nameEn: 'Tailored Blazer / Overcoat',
    category: 'outerwear',
    defaultLengthInch: 31,
    defaultWidthInch: 22.5,
    defaultSecondaryInch: 25.5,
    defaultFabricWidthInch: 58,
    defaultAllowancePercent: 10,
    defaultRibTrimPercent: 18,
    defaultGsm: 420,
    formulaDescriptionBn:
      '৪-প্যানেল প্রিন্সেস/সাইড বডি + ২-পিস স্লিভ + নচ ল্যাপেল কলার + ১৮% লাইনিং/ইন্টারলাইনিং',
    formulaDescriptionEn:
      'Multi-panel tailored body + 2-piece sleeves + notched lapel collar + 18% satin lining & fusing',
  },
  {
    id: 'boxer',
    nameBn: 'শর্টস / সুইম শর্টস / বক্সার (Shorts / Boxer)',
    nameEn: 'Shorts / Boxer / Swim Trunks',
    category: 'bottoms',
    defaultLengthInch: 18,
    defaultWidthInch: 14,
    defaultSecondaryInch: 7,
    defaultFabricWidthInch: 60,
    defaultAllowancePercent: 6,
    defaultRibTrimPercent: 5,
    defaultGsm: 160,
    formulaDescriptionBn:
      'আউটসিম লেন্থ ১৮" + ৪" ড্রস্ট্রিং ওয়েস্টব্যান্ড ও বটম হেম + ৫% মেশ পকেট/লাইনার',
    formulaDescriptionEn:
      'Outseam length + 4" waistband & bottom hem casing + 5% mesh liner pocket',
  },
];

const BULK_QUANTITY_TIERS = [1, 12, 50, 100, 500, 1000, 3000, 5000, 10000];

interface FabricConsumptionCalculatorProps {
  lang: Language;
}

export const FabricConsumptionCalculator: React.FC<FabricConsumptionCalculatorProps> = ({ lang }) => {
  const [selectedPresetId, setSelectedPresetId] = useState<string>('tshirt');
  const currentPreset = useMemo(
    () => GARMENT_PRESETS.find((p) => p.id === selectedPresetId) || GARMENT_PRESETS[0],
    [selectedPresetId]
  );

  const [unit, setUnit] = useState<'inch' | 'cm'>('inch');
  const [lengthText, setLengthText] = useState<string>(String(currentPreset.defaultLengthInch));
  const [widthText, setWidthText] = useState<string>(String(currentPreset.defaultWidthInch));
  const [secondaryText, setSecondaryText] = useState<string>(String(currentPreset.defaultSecondaryInch));
  const [fabricWidthText, setFabricWidthText] = useState<string>(String(currentPreset.defaultFabricWidthInch));
  const [allowancePercent, setAllowancePercent] = useState<number>(currentPreset.defaultAllowancePercent);
  const [includeExtraTrimFabric, setIncludeExtraTrimFabric] = useState<boolean>(true);
  const [extraTrimText, setExtraTrimText] = useState<string>(String(currentPreset.defaultRibTrimPercent));
  const [extraCuttingOrderBufferPct, setExtraCuttingOrderBufferPct] = useState<number>(3);
  const [quantityText, setQuantityText] = useState<string>('500');
  const [quantityUnit, setQuantityUnit] = useState<'pcs' | 'dz'>('pcs');
  const [gsmText, setGsmText] = useState<string>(String(currentPreset.defaultGsm));
  const [copied, setCopied] = useState<boolean>(false);
  const [resultFlash, setResultFlash] = useState<boolean>(false);
  const fabricResultRef = useRef<HTMLDivElement | null>(null);

  const lengthInput = parseBnNumber(lengthText, currentPreset.defaultLengthInch, 0) / (unit === 'cm' ? 2.54 : 1);
  const widthInput = parseBnNumber(widthText, currentPreset.defaultWidthInch, 0) / (unit === 'cm' ? 2.54 : 1);
  const secondaryInput = parseBnNumber(secondaryText, currentPreset.defaultSecondaryInch, 0) / (unit === 'cm' ? 2.54 : 1);
  const fabricWidth = parseBnNumber(fabricWidthText, currentPreset.defaultFabricWidthInch, 10) / (unit === 'cm' ? 2.54 : 1);
  const extraTrimPercent = parseBnNumber(extraTrimText, 0, 0);
  const quantity = Math.max(1, Math.round(parseBnNumber(quantityText, 1, 1)));
  const gsm = parseBnNumber(gsmText, currentPreset.defaultGsm, 40);

  const triggerFabricCalculate = (scrollToResult = true) => {
    setResultFlash(true);
    setTimeout(() => setResultFlash(false), 2200);
    if (scrollToResult && fabricResultRef.current) {
      fabricResultRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const switchUnit = (nextUnit: 'inch' | 'cm') => {
    if (nextUnit === unit) return;
    const factor = nextUnit === 'cm' ? 2.54 : 1 / 2.54;
    const conv = (raw: string) => {
      const n = parseBnNumber(raw, 0, 0);
      return (n * factor).toFixed(1);
    };
    setLengthText(conv(lengthText));
    setWidthText(conv(widthText));
    setSecondaryText(conv(secondaryText));
    setFabricWidthText(conv(fabricWidthText));
    setUnit(nextUnit);
  };

  const handleSelectPreset = (preset: GarmentTypePreset) => {
    const factor = unit === 'cm' ? 2.54 : 1;
    const fmt = (n: number) => (unit === 'cm' ? (n * factor).toFixed(1) : String(n));
    setSelectedPresetId(preset.id);
    setLengthText(fmt(preset.defaultLengthInch));
    setWidthText(fmt(preset.defaultWidthInch));
    setSecondaryText(fmt(preset.defaultSecondaryInch));
    setFabricWidthText(fmt(preset.defaultFabricWidthInch));
    setAllowancePercent(preset.defaultAllowancePercent);
    setExtraTrimText(String(preset.defaultRibTrimPercent));
    setGsmText(String(preset.defaultGsm));
  };

  const totalPieces = quantityUnit === 'dz' ? quantity * 12 : quantity;
  const effectiveCutPieces = totalPieces * (1 + extraCuttingOrderBufferPct / 100);

  const calculations = useMemo(() => {
    let yardPerPieceBase = 0;

    if (currentPreset.category === 'tops') {
      const totalCutLength = lengthInput + secondaryInput + 4.5;
      const totalCutWidth = widthInput + 2.5;

      if (currentPreset.id === 'polo') {
        const piecesAcross = Math.max(1, Math.floor(fabricWidth / totalCutWidth));
        const lengthInches = (totalCutLength * 2) / piecesAcross;
        yardPerPieceBase = lengthInches / 36 + 0.12;
      } else if (currentPreset.id === 'shirt' || currentPreset.id === 'check-shirt') {
        yardPerPieceBase = ((lengthInput * 2 + secondaryInput + 10) / 36) * 1.05;
      } else if (currentPreset.id === 'dress') {
        const piecesAcross = Math.max(1, Math.floor(fabricWidth / Math.max(18, totalCutWidth * 1.25)));
        yardPerPieceBase = ((lengthInput * 2 + secondaryInput + 8) / piecesAcross) / 36 + 0.15;
      } else {
        const piecesAcross = Math.max(1, Math.floor(fabricWidth / totalCutWidth));
        const lengthInches = (totalCutLength * 2) / piecesAcross;
        yardPerPieceBase = lengthInches / 36;
      }
    } else if (currentPreset.category === 'bottoms') {
      if (currentPreset.id === 'jeans' || currentPreset.id === 'trouser') {
        const outseamWithAllowance = lengthInput + 5.0;
        yardPerPieceBase = (outseamWithAllowance * 2) / 36 + 0.1;
      } else if (currentPreset.id === 'cargo') {
        const outseamWithAllowance = lengthInput + 5.5;
        yardPerPieceBase = (outseamWithAllowance * 2) / 36 + 0.32; // extra bellow pockets & flaps
      } else {
        const outseamWithAllowance = lengthInput + 4.0;
        yardPerPieceBase = (outseamWithAllowance * 2) / 36;
      }
    } else if (currentPreset.category === 'outerwear') {
      if (currentPreset.id === 'puffer') {
        yardPerPieceBase = (lengthInput * 2 + secondaryInput * 1.15 + 22) / 36;
      } else if (currentPreset.id === 'blazer') {
        yardPerPieceBase = (lengthInput * 2.25 + secondaryInput * 1.3 + 20) / 36;
      } else {
        const bodyPart = (lengthInput + 4) * 2;
        const sleevePart = secondaryInput + 3;
        const hoodPocketPart = 18;
        yardPerPieceBase = (bodyPart + sleevePart + hoodPocketPart) / 36;
      }
    }

    const allowanceMultiplier = 1 + allowancePercent / 100;
    const yardPerPieceMainGross = yardPerPieceBase * allowanceMultiplier;
    const meterPerPieceMainGross = yardPerPieceMainGross * 0.9144;
    const trimMultiplier = includeExtraTrimFabric ? 1 + extraTrimPercent / 100 : 1;

    const totalMainYards = yardPerPieceMainGross * effectiveCutPieces;
    const totalMainMeters = meterPerPieceMainGross * effectiveCutPieces;

    const totalAllInYards = totalMainYards * trimMultiplier;
    const totalAllInMeters = totalMainMeters * trimMultiplier;

    const trimExtraYards = totalAllInYards - totalMainYards;

    const rollsCount50y = Math.ceil(totalAllInYards / 50);
    const rollsCount100y = Math.ceil(totalAllInYards / 100);

    const fabricWidthMeters = fabricWidth * 0.0254;
    const totalAreaSqMeters = totalAllInMeters * fabricWidthMeters;
    const totalWeightKg = (totalAreaSqMeters * gsm) / 1000;
    const weightPerPieceKg = totalPieces > 0 ? totalWeightKg / totalPieces : 0;
    const weightPerDozenKg = weightPerPieceKg * 12;

    const yardPerDozen = yardPerPieceMainGross * trimMultiplier * 12;
    const meterPerDozen = meterPerPieceMainGross * trimMultiplier * 12;

    return {
      yardPerPieceGross: yardPerPieceMainGross * trimMultiplier,
      meterPerPieceGross: meterPerPieceMainGross * trimMultiplier,
      inchPerPieceGross: yardPerPieceMainGross * trimMultiplier * 36,
      totalMainYards,
      trimExtraYards,
      totalYards: totalAllInYards,
      totalMeters: totalAllInMeters,
      rollsCount50y,
      rollsCount100y,
      totalWeightKg,
      weightPerDozenKg,
      yardPerDozen,
      meterPerDozen,
      weightPerSingleGarmentWithCutKg:
        (meterPerPieceMainGross * trimMultiplier * fabricWidthMeters * gsm) / 1000,
    };
  }, [
    currentPreset,
    lengthInput,
    widthInput,
    secondaryInput,
    fabricWidth,
    allowancePercent,
    includeExtraTrimFabric,
    extraTrimPercent,
    effectiveCutPieces,
    totalPieces,
    gsm,
  ]);

  const copyReport = () => {
    const reportText = `GARMENTS FABRIC CONSUMPTION & BULK BOOKING REPORT
----------------------------------------------
Item: ${currentPreset.nameEn} (${currentPreset.nameBn})
Order Qty: ${totalPieces} Pcs (${(totalPieces / 12).toFixed(1)} Dozen) + ${extraCuttingOrderBufferPct}% Extra Cut
Dimensions: L=${lengthInput.toFixed(1)}" | W=${widthInput.toFixed(1)}" | Sec=${secondaryInput.toFixed(1)}"
Fabric Width: ${fabricWidth}" | GSM: ${gsm} g/m²
Wastage: ${allowancePercent}% | Trim/Rib/Lining: ${includeExtraTrimFabric ? `+${extraTrimPercent}%` : 'Excluded'}

RESULTS:
- Fabric per Piece (All-in): ${calculations.yardPerPieceGross.toFixed(3)} Yards (${calculations.meterPerPieceGross.toFixed(3)} m)
- Fabric per Dozen (12 pcs): ${calculations.yardPerDozen.toFixed(2)} Yards (${calculations.meterPerDozen.toFixed(2)} m)
- Main Body Fabric: ${calculations.totalMainYards.toFixed(1)} Yards
- Extra Rib / Pocketing / Lining: ${calculations.trimExtraYards.toFixed(1)} Yards
- TOTAL FABRIC BOOKING: ${calculations.totalYards.toFixed(1)} Yards (${calculations.totalMeters.toFixed(1)} Meters)
- Total Weight: ~${calculations.totalWeightKg.toFixed(1)} KG (~${calculations.weightPerDozenKg.toFixed(2)} KG/Dz)
- Rolls Needed: ${calculations.rollsCount50y} Rolls (50Y) / ${calculations.rollsCount100y} Rolls (100Y)`;

    navigator.clipboard.writeText(reportText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-5 rounded-2xl border border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1.5 rounded-lg bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              <Calculator className="w-5 h-5" />
            </span>
            <h2 className="text-lg sm:text-xl font-bold tracking-tight">
              {lang === 'bn'
                ? 'কত মাল বানালে কত কাপড় লাগবে — বাল্ক ও স্যাম্পল কনজাম্পশন ক্যালকুলেটর'
                : 'Garment Fabric Consumption & Bulk Booking Calculator'}
            </h2>
          </div>
          <p className="text-xs text-indigo-200">
            {lang === 'bn'
              ? '১ পিস থেকে ১০,০০০+ পিস পর্যন্ত — গজ, মিটার, কেজি, রোল, রিব/পকেটিং ও এক্সট্রা কাটিংসহ সম্পূর্ণ বুকিং হিসাব'
              : 'Calculate exact yards, meters, KG, rolls, extra cutting & rib/lining trims from 1 pc to 10,000+ pcs.'}
          </p>
        </div>

        {/* Unit Switcher & Copy */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="bg-slate-800/80 p-1 rounded-xl border border-slate-700 flex items-center gap-1 text-xs">
            <button
              type="button"
              onClick={() => switchUnit('inch')}
              className={`px-3 py-1 rounded-lg font-bold transition ${
                unit === 'inch' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-300 hover:text-white'
              }`}
            >
              ইঞ্চি (Inch)
            </button>
            <button
              type="button"
              onClick={() => switchUnit('cm')}
              className={`px-3 py-1 rounded-lg font-bold transition ${
                unit === 'cm' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-300 hover:text-white'
              }`}
            >
              সেমি (CM)
            </button>
          </div>

          <button
            type="button"
            onClick={copyReport}
            className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-3 py-2 rounded-xl transition shadow-xs flex items-center gap-1.5"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? (lang === 'bn' ? 'কপি হয়েছে' : 'Copied!') : lang === 'bn' ? 'রিপোর্ট কপি' : 'Copy Report'}</span>
          </button>
        </div>
      </div>

      {/* Garment Type Presets Grid */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Layers className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span>
              {lang === 'bn'
                ? '১. পোশাকের ধরন নির্বাচন করুন (১২টি পূর্ণাঙ্গ প্রিসেট)'
                : '1. Select Garment Type Preset (12 Presets)'}
            </span>
          </h3>
          <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono tabular-nums">
            {GARMENT_PRESETS.length} Presets
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
          {GARMENT_PRESETS.map((preset) => {
            const isSelected = preset.id === selectedPresetId;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectPreset(preset)}
                className={`p-3 rounded-xl border text-left transition relative flex flex-col justify-between ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/50 dark:border-indigo-400 ring-2 ring-indigo-500/20'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <div>
                  <span
                    className={`text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded ${
                      preset.category === 'tops'
                        ? 'bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300'
                        : preset.category === 'bottoms'
                        ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                        : 'bg-purple-100 dark:bg-purple-950 text-purple-800 dark:text-purple-300'
                    }`}
                  >
                    {preset.category}
                  </span>
                  <strong
                    className={`block text-xs font-bold mt-1.5 ${
                      isSelected ? 'text-indigo-950 dark:text-white' : 'text-slate-800 dark:text-slate-100'
                    }`}
                  >
                    {lang === 'bn' ? preset.nameBn : preset.nameEn}
                  </strong>
                </div>
                <div className="mt-2 text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                  {preset.defaultLengthInch}" × {preset.defaultWidthInch}" | Waste: {preset.defaultAllowancePercent}%
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Interactive Playground */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Inputs (7 Cols) */}
        <div className="lg:col-span-7 space-y-5">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <span className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>
                  {lang === 'bn'
                    ? '২. মেজারমেন্ট, ফেব্রিক প্রস্থ ও অর্ডার পরিমাণ ইনপুট'
                    : '2. Dimensions, Fabric Width & Order Quantity'}
                </span>
              </span>
              <span className="text-xs text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950 px-2 py-0.5 rounded font-mono font-bold">
                {unit.toUpperCase()}
              </span>
            </h3>

            {/* 4 Dimension Inputs */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                triggerFabricCalculate(true);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-700 dark:text-slate-200 block">
                    {currentPreset.category === 'bottoms'
                      ? lang === 'bn'
                        ? 'আউটসিম / প্যান্ট লেন্থ (Outseam)'
                        : 'Outseam Length'
                      : lang === 'bn'
                      ? 'বডি লেন্থ HSP (Body Length)'
                      : 'Body Length (HSP)'}
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      inputMode="decimal"
                      value={lengthText}
                      onChange={(e) => setLengthText(sanitizeNumericInput(e.target.value))}
                      className="w-full pl-3 pr-10 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-mono text-sm font-bold text-slate-900 dark:text-white focus:border-indigo-600 outline-none"
                    />
                    <span className="absolute right-3 top-2.5 text-xs text-slate-400 font-bold font-mono">
                      {unit}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400">
                    {unit === 'cm' ? `≈ ${lengthInput.toFixed(1)} in` : `≈ ${(lengthInput * 2.54).toFixed(1)} cm`}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-slate-700 dark:text-slate-200 block">
                    {currentPreset.category === 'bottoms'
                      ? lang === 'bn'
                        ? '১/২ থাই / হিপ উইডথ (1/2 Thigh/Hip)'
                        : '1/2 Thigh / Hip Width'
                      : lang === 'bn'
                      ? '১/২ চেস্ট উইডথ (1/2 Chest Width)'
                      : '1/2 Chest Width'}
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      inputMode="decimal"
                      value={widthText}
                      onChange={(e) => setWidthText(sanitizeNumericInput(e.target.value))}
                      className="w-full pl-3 pr-10 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-mono text-sm font-bold text-slate-900 dark:text-white focus:border-indigo-600 outline-none"
                    />
                    <span className="absolute right-3 top-2.5 text-xs text-slate-400 font-bold font-mono">
                      {unit}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400">
                    {unit === 'cm' ? `≈ ${widthInput.toFixed(1)} in` : `≈ ${(widthInput * 2.54).toFixed(1)} cm`}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-slate-700 dark:text-slate-200 block">
                    {currentPreset.category === 'bottoms'
                      ? lang === 'bn'
                        ? 'ইনসিম লেন্থ (Inseam Length)'
                        : 'Inseam Length'
                      : lang === 'bn'
                      ? 'স্লিভ / হাতা লেন্থ (Sleeve Length)'
                      : 'Sleeve Length'}
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      inputMode="decimal"
                      value={secondaryText}
                      onChange={(e) => setSecondaryText(sanitizeNumericInput(e.target.value))}
                      className="w-full pl-3 pr-10 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-mono text-sm font-bold text-slate-900 dark:text-white focus:border-indigo-600 outline-none"
                    />
                    <span className="absolute right-3 top-2.5 text-xs text-slate-400 font-bold font-mono">
                      {unit}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400">
                    {unit === 'cm' ? `≈ ${secondaryInput.toFixed(1)} in` : `≈ ${(secondaryInput * 2.54).toFixed(1)} cm`}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-slate-700 dark:text-slate-200 block">
                    {lang === 'bn' ? 'কাপড়ের বহর / ডায়া (Fabric Width)' : 'Fabric Cuttable Width'}
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      inputMode="decimal"
                      value={fabricWidthText}
                      onChange={(e) => setFabricWidthText(sanitizeNumericInput(e.target.value))}
                      className="w-full pl-3 pr-10 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-mono text-sm font-bold text-slate-900 dark:text-white focus:border-indigo-600 outline-none"
                    />
                    <span className="absolute right-3 top-2.5 text-xs text-slate-400 font-bold font-mono">
                      {unit}
                    </span>
                  </div>
                  <div className="flex gap-1.5 mt-1">
                    {[54, 58, 60, 68, 72].map((w) => (
                      <button
                        key={w}
                        type="button"
                        onClick={() =>
                          setFabricWidthText(unit === 'cm' ? (w * 2.54).toFixed(1) : String(w))
                        }
                        className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                          Math.round(fabricWidth) === w
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        {w}"
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Order Qty + Quick Multi-Order Buttons + GSM */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-1">
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-700 dark:text-slate-200 block">
                    {lang === 'bn' ? 'কতগুলো মাল বানাবেন? (অর্ডার পরিমাণ)' : 'How Many Pieces? (Order Qty)'}
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      inputMode="numeric"
                      value={quantityText}
                      onChange={(e) => setQuantityText(sanitizeNumericInput(e.target.value))}
                      placeholder="৫০০ বা 500"
                      className="flex-1 px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-mono text-sm font-bold text-slate-900 dark:text-white focus:border-indigo-600 outline-none"
                    />
                    <div className="flex rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-1">
                      <button
                        type="button"
                        onClick={() => setQuantityUnit('pcs')}
                        className={`px-2.5 py-1 rounded-lg font-bold text-xs transition ${
                          quantityUnit === 'pcs' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        Pcs
                      </button>
                      <button
                        type="button"
                        onClick={() => setQuantityUnit('dz')}
                        className={`px-2.5 py-1 rounded-lg font-bold text-xs transition ${
                          quantityUnit === 'dz' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        Dz
                      </button>
                    </div>
                  </div>
                  {/* Quick Quantity Shortcuts */}
                  <div className="flex flex-wrap gap-1 pt-0.5">
                    {[12, 100, 500, 1000, 5000].map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => {
                          setQuantityUnit('pcs');
                          setQuantityText(String(q));
                        }}
                        className={`text-[10px] font-mono px-2 py-0.5 rounded border transition ${
                          quantityUnit === 'pcs' && quantity === q
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        {q.toLocaleString()} Pcs
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-slate-700 dark:text-slate-200 block">
                    {lang === 'bn' ? 'ফেব্রিক জিএসএম (GSM - g/m²)' : 'Fabric GSM (g/m²)'}
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={gsmText}
                    onChange={(e) => setGsmText(sanitizeNumericInput(e.target.value))}
                    placeholder="১৮০ বা 180"
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-mono text-sm font-bold text-slate-900 dark:text-white focus:border-indigo-600 outline-none"
                  />
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                    = {(gsm / 33.906).toFixed(2)} Oz/yd² ·{' '}
                    {gsm < 160 ? 'পাতলা (Lightweight)' : gsm <= 230 ? 'মিডিয়াম (Medium)' : 'ভারী (Heavy)'}
                  </span>
                </div>
              </div>

              {/* Allowances & Extra Bulk Buffers */}
              <div className="p-4 bg-amber-50/70 dark:bg-amber-950/30 rounded-xl border border-amber-200/80 dark:border-amber-800/60 space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <div>
                    <strong className="font-bold text-amber-950 dark:text-amber-200 block">
                      {lang === 'bn'
                        ? 'কাটিং ওয়েস্টেজ ও শ্রিঙ্কেজ এলাউন্স (%)'
                        : 'Marker Wastage & Shrinkage Allowance (%)'}
                    </strong>
                    <span className="text-[11px] text-amber-800 dark:text-amber-300">
                      {lang === 'bn'
                        ? 'এন্ড-বিট, স্প্লিট ও ওয়াশ শ্রিঙ্কেজ পূরণের জন্য'
                        : 'For end-bits, fabric defects & washing shrinkage'}
                    </span>
                  </div>
                  <span className="text-base font-black font-mono text-amber-900 dark:text-amber-200 bg-amber-100 dark:bg-amber-900/60 px-2.5 py-1 rounded-lg border border-amber-300 dark:border-amber-700">
                    {allowancePercent}%
                  </span>
                </div>

                <input
                  type="range"
                  min="0"
                  max="25"
                  step="0.5"
                  value={allowancePercent}
                  onChange={(e) => setAllowancePercent(parseFloat(e.target.value))}
                  className="w-full accent-amber-600 cursor-pointer"
                />

                {/* Extra Cutting Buffer + Rib/Pocketing Trim Option */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-amber-200/70 dark:border-amber-800/50">
                  <div>
                    <label className="font-bold text-amber-950 dark:text-amber-200 block mb-1">
                      {lang === 'bn'
                        ? 'এক্সট্রা কাটিং / রিজেকশন বাফার (%)'
                        : 'Extra Cutting Buffer (%)'}
                    </label>
                    <div className="flex items-center gap-1.5">
                      {[0, 2, 3, 5].map((pct) => (
                        <button
                          key={pct}
                          type="button"
                          onClick={() => setExtraCuttingOrderBufferPct(pct)}
                          className={`px-2.5 py-1 rounded-lg font-mono font-bold text-[11px] border transition ${
                            extraCuttingOrderBufferPct === pct
                              ? 'bg-amber-600 text-white border-amber-600'
                              : 'bg-white dark:bg-slate-800 text-amber-900 dark:text-amber-200 border-amber-300 dark:border-amber-700'
                          }`}
                        >
                          +{pct}%
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="flex items-center gap-2 font-bold text-amber-950 dark:text-amber-200 mb-1 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={includeExtraTrimFabric}
                        onChange={(e) => setIncludeExtraTrimFabric(e.target.checked)}
                        className="rounded accent-indigo-600"
                      />
                      <span>
                        {lang === 'bn'
                          ? `রিব / পকেটিং / লাইনিং যোগ (+${extraTrimPercent}%)`
                          : `Include Rib / Lining Trim (+${extraTrimPercent}%)`}
                      </span>
                    </label>
                    {includeExtraTrimFabric && (
                      <input
                        type="text"
                        inputMode="decimal"
                        value={extraTrimText}
                        onChange={(e) => setExtraTrimText(sanitizeNumericInput(e.target.value))}
                        className="w-24 px-2 py-1 bg-white dark:bg-slate-800 border border-amber-300 dark:border-amber-700 rounded-lg font-mono text-xs font-bold text-slate-900 dark:text-white"
                      />
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  সব মাপ বসিয়ে <strong>ওকে</strong> বাটনে চাপলে ফলাফল দেখাবে:
                </span>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white text-xs sm:text-sm font-extrabold shadow-sm transition flex items-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{lang === 'bn' ? 'ওকে · হিসাব বের করুন (OK)' : 'OK · Calculate'}</span>
                </button>
              </div>
            </form>
          </div>

          {/* Technical Formula Note */}
          <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 space-y-2">
            <div className="flex items-center gap-1.5 text-indigo-900 dark:text-indigo-300 font-bold">
              <Info className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>{lang === 'bn' ? 'কাটিং মাস্টার ও মার্চেন্ডাইজার সূত্র' : 'Technical Formula Note'}</span>
            </div>
            <p className="text-[11px] leading-relaxed font-mono bg-white dark:bg-slate-800 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700">
              {lang === 'bn' ? currentPreset.formulaDescriptionBn : currentPreset.formulaDescriptionEn}
            </p>
          </div>
        </div>

        {/* Right: Results Card (5 Cols) */}
        <div className="lg:col-span-5 space-y-5">
          <div
            ref={fabricResultRef}
            className={`bg-slate-900 text-white p-5 rounded-2xl shadow-lg border space-y-5 transition-all duration-300 ${
              resultFlash ? 'ring-4 ring-emerald-400 border-emerald-400' : 'border-slate-800'
            }`}
          >
            {resultFlash && (
              <div className="px-3 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 text-xs font-extrabold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>কাপড়ের হিসাব সফলভাবে বের হয়েছে!</span>
              </div>
            )}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs uppercase font-bold tracking-wider text-indigo-400">
                {lang === 'bn' ? 'মোট ফেব্রিক বুকিং রিপোর্ট' : 'Final Fabric Booking'}
              </span>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-mono font-bold px-2 py-0.5 rounded border border-emerald-500/30">
                +{allowancePercent}% Waste · +{extraCuttingOrderBufferPct}% Cut
              </span>
            </div>

            <div className="bg-gradient-to-br from-indigo-950 to-slate-900 p-4 rounded-xl border border-indigo-900/60 space-y-1">
              <span className="text-xs text-slate-300 block">
                {lang === 'bn'
                  ? `মোট কাপড় লাগবে (${totalPieces.toLocaleString()} পিস / ${(totalPieces / 12).toFixed(1)} ডজন):`
                  : `Total Fabric for ${totalPieces.toLocaleString()} Pcs:`}
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl sm:text-4xl font-black font-mono tabular-nums text-amber-300 tracking-tight">
                  {calculations.totalYards.toFixed(1)}
                </span>
                <span className="text-sm font-bold text-slate-300 font-mono">
                  {lang === 'bn' ? 'গজ (Yards)' : 'Yards'}
                </span>
              </div>
              <div className="text-xs text-slate-300 font-mono tabular-nums pt-1 flex flex-wrap items-center gap-2">
                <span>
                  ≈ <strong className="text-emerald-400">{calculations.totalMeters.toFixed(1)}</strong>{' '}
                  {lang === 'bn' ? 'মিটার' : 'Meters'}
                </span>
                <span>•</span>
                <span>
                  ≈ <strong className="text-cyan-400">{calculations.totalWeightKg.toFixed(1)}</strong>{' '}
                  {lang === 'bn' ? 'কেজি (KG)' : 'KG'}
                </span>
              </div>
            </div>

            {/* Per Piece & Per Dozen */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/80 space-y-1">
                <span className="text-[11px] text-slate-400 block font-semibold">
                  {lang === 'bn' ? '১ পিস প্রতি কাপড়:' : 'Per Piece:'}
                </span>
                <span className="text-lg font-black font-mono tabular-nums text-white block">
                  {calculations.yardPerPieceGross.toFixed(3)}{' '}
                  <span className="text-xs font-normal text-slate-400">গজ</span>
                </span>
                <span className="text-[10px] text-slate-400 font-mono block">
                  {calculations.meterPerPieceGross.toFixed(3)} m ({calculations.inchPerPieceGross.toFixed(1)}")
                </span>
              </div>

              <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/80 space-y-1">
                <span className="text-[11px] text-slate-400 block font-semibold">
                  {lang === 'bn' ? '১ ডজন (১২ পিস) প্রতি:' : 'Per Dozen (12 pcs):'}
                </span>
                <span className="text-lg font-black font-mono tabular-nums text-white block">
                  {calculations.yardPerDozen.toFixed(2)}{' '}
                  <span className="text-xs font-normal text-slate-400">গজ</span>
                </span>
                <span className="text-[10px] text-slate-400 font-mono block">
                  {calculations.meterPerDozen.toFixed(2)} m · {calculations.weightPerDozenKg.toFixed(2)} KG
                </span>
              </div>
            </div>

            {/* Breakdown */}
            <div className="space-y-2 pt-1 border-t border-slate-800 text-xs">
              <div className="flex items-center justify-between py-1 border-b border-slate-800/60">
                <span className="text-slate-400">{lang === 'bn' ? 'মেইন বডি কাপড়:' : 'Main Body Fabric:'}</span>
                <span className="font-mono tabular-nums font-bold text-white">
                  {calculations.totalMainYards.toFixed(1)} {lang === 'bn' ? 'গজ' : 'Yds'}
                </span>
              </div>
              {includeExtraTrimFabric && (
                <div className="flex items-center justify-between py-1 border-b border-slate-800/60">
                  <span className="text-slate-400">
                    {lang === 'bn' ? `রিব / পকেটিং / লাইনিং (+${extraTrimPercent}%):` : `Rib / Trim (+${extraTrimPercent}%):`}
                  </span>
                  <span className="font-mono tabular-nums font-bold text-amber-300">
                    +{calculations.trimExtraYards.toFixed(1)} {lang === 'bn' ? 'গজ' : 'Yds'}
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between py-1 border-b border-slate-800/60">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Package className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{lang === 'bn' ? 'রোল সংখ্যা (৫০ গজ / ১০০ গজ):' : 'Rolls (50Y / 100Y):'}</span>
                </span>
                <span className="font-mono tabular-nums font-bold text-amber-300">
                  {calculations.rollsCount50y} {lang === 'bn' ? 'রোল (৫০Y)' : 'Rolls'} · {calculations.rollsCount100y} (100Y)
                </span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="text-slate-400">{lang === 'bn' ? 'মোট ওজন (KG / পাউন্ড):' : 'Total Weight:'}</span>
                <span className="font-mono tabular-nums font-bold text-emerald-400">
                  ~{calculations.totalWeightKg.toFixed(1)} KG (~{(calculations.totalWeightKg * 2.20462).toFixed(1)} lbs)
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={copyReport}
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-xs transition flex items-center justify-center gap-2"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
              <span>
                {copied
                  ? lang === 'bn'
                    ? 'রিপোর্ট কপি হয়েছে!'
                    : 'Copied!'
                  : lang === 'bn'
                  ? 'স্টোর ও মার্চেন্ডাইজারের জন্য কপি করুন'
                  : 'Copy Full Report'}
              </span>
            </button>
          </div>

          <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-2 text-xs text-slate-700 dark:text-slate-300">
            <h4 className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>{lang === 'bn' ? 'বাল্ক বুকিং সতর্কতা' : 'Bulk Booking Checklist'}</span>
            </h4>
            <ul className="space-y-1 text-[11px] text-slate-600 dark:text-slate-400 list-disc pl-4">
              <li>ডেনিম ও চিনো ওয়াশ হলে ওয়াশ শ্রিঙ্কেজ অনুযায়ী লেন্থ ৪–৭% বাড়িয়ে ধরুন।</li>
              <li>নিট রোল কাটিং টেবিলে বিছানোর আগে ১২–২৪ ঘণ্টা রিল্যাক্সেশন করুন।</li>
              <li>চেক/স্ট্রাইপ কাপড়ে প্লেসমেন্ট ম্যাচিংয়ে অতিরিক্ত ৮–১৫% কাপড় লাগে।</li>
            </ul>
          </div>
        </div>
      </div>

      {/* BULK ORDER MATRIX: কত বেশি মাল বানালে কত কাপড় লাগবে */}
      <div className="bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {lang === 'bn'
                  ? 'কত বেশি মাল বানালে কত কাপড় লাগবে — বাল্ক চার্ট (১ পিস থেকে ১০,০০০ পিস)'
                  : 'Bulk Order Fabric Scaling Matrix (1 Pc to 10,000 Pcs)'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'bn'
                  ? `নির্বাচিত পোশাক (${currentPreset.nameBn}) অনুযায়ী +${extraCuttingOrderBufferPct}% এক্সট্রা কাটিং ও +${allowancePercent}% ওয়েস্টেজসহ হিসাব`
                  : `Auto-scaled for ${currentPreset.nameEn} (+${extraCuttingOrderBufferPct}% extra cut & +${allowancePercent}% wastage)`}
              </p>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="p-3 whitespace-nowrap">{lang === 'bn' ? 'অর্ডার সংখ্যা (পিস)' : 'Quantity (Pcs)'}</th>
                <th className="p-3 whitespace-nowrap">{lang === 'bn' ? 'ডজন (Dozen)' : 'Dozens'}</th>
                <th className="p-3 whitespace-nowrap">{lang === 'bn' ? 'মোট কাপড় (গজ)' : 'Total Yards'}</th>
                <th className="p-3 whitespace-nowrap">{lang === 'bn' ? 'মোট কাপড় (মিটার)' : 'Total Meters'}</th>
                <th className="p-3 whitespace-nowrap">{lang === 'bn' ? 'ওজন (কেজি)' : 'Weight (KG)'}</th>
                <th className="p-3 whitespace-nowrap">{lang === 'bn' ? '৫০ গজের রোল' : '50-Yd Rolls'}</th>
                <th className="p-3 whitespace-nowrap">{lang === 'bn' ? '১০০ গজের রোল' : '100-Yd Rolls'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium text-slate-700 dark:text-slate-300">
              {BULK_QUANTITY_TIERS.map((qty) => {
                const effQty = qty * (1 + extraCuttingOrderBufferPct / 100);
                const yards = calculations.yardPerPieceGross * effQty;
                const meters = calculations.meterPerPieceGross * effQty;
                const weightKg = calculations.weightPerSingleGarmentWithCutKg * effQty;
                const rolls50 = Math.ceil(yards / 50);
                const rolls100 = Math.ceil(yards / 100);
                const isHighlighted = qty === totalPieces;
                return (
                  <tr
                    key={qty}
                    onClick={() => {
                      setQuantityUnit('pcs');
                      setQuantityText(String(qty));
                      triggerFabricCalculate(true);
                    }}
                    className={`cursor-pointer transition ${
                      isHighlighted
                        ? 'bg-indigo-50/80 dark:bg-indigo-950/50 font-bold text-indigo-950 dark:text-white'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    <td className="p-3 font-mono font-bold text-indigo-700 dark:text-indigo-400 tabular-nums">
                      {qty.toLocaleString()} {lang === 'bn' ? 'পিস' : 'Pcs'}
                    </td>
                    <td className="p-3 font-mono tabular-nums">{(qty / 12).toFixed(1)} Dz</td>
                    <td className="p-3 font-mono font-bold text-slate-900 dark:text-white tabular-nums">
                      {yards.toFixed(1)} {lang === 'bn' ? 'গজ' : 'Yds'}
                    </td>
                    <td className="p-3 font-mono tabular-nums">
                      {meters.toFixed(1)} {lang === 'bn' ? 'মি.' : 'm'}
                    </td>
                    <td className="p-3 font-mono text-emerald-700 dark:text-emerald-400 font-semibold tabular-nums">
                      {weightKg.toFixed(1)} KG
                    </td>
                    <td className="p-3 font-mono tabular-nums">{rolls50} টি</td>
                    <td className="p-3 font-mono tabular-nums">{rolls100} টি</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
