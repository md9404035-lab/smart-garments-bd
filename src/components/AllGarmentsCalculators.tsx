import React, { useEffect, useRef, useState } from 'react';
import { Language } from '../utils/translations';
import { parseBnNumber, sanitizeNumericInput } from '../utils/numberInput';
import {
  Scissors,
  Layers,
  TrendingUp,
  ShieldCheck,
  Palette,
  Ship,
  CheckCircle2,
  Copy,
  Check,
  Calculator,
} from 'lucide-react';

interface CalcInputProps {
  value: number;
  onChangeNumber: (val: number) => void;
  min?: number;
  fallback?: number;
  className?: string;
  placeholder?: string;
}

const CalcNumberInput: React.FC<CalcInputProps> = ({
  value,
  onChangeNumber,
  min = 0,
  fallback = 0,
  className = '',
  placeholder,
}) => {
  const [draft, setDraft] = useState<string>(String(value));
  const focusedRef = useRef<boolean>(false);

  useEffect(() => {
    if (!focusedRef.current) {
      setDraft(String(value));
    }
  }, [value]);

  return (
    <input
      type="text"
      inputMode="decimal"
      value={draft}
      placeholder={placeholder}
      onFocus={() => {
        focusedRef.current = true;
      }}
      onBlur={() => {
        focusedRef.current = false;
        const parsed = parseBnNumber(draft, fallback, min);
        onChangeNumber(parsed);
        setDraft(String(parsed));
      }}
      onChange={(e) => {
        const cleaned = sanitizeNumericInput(e.target.value);
        setDraft(cleaned);
        if (cleaned !== '' && cleaned !== '.') {
          onChangeNumber(parseBnNumber(cleaned, fallback, min));
        } else {
          onChangeNumber(Math.max(min, fallback));
        }
      }}
      className={className}
    />
  );
};

type DeptCategory =
  | 'cutting'
  | 'fabric-yarn'
  | 'ie-cm'
  | 'quality-aql'
  | 'wash-emb-sweater'
  | 'commercial';

interface AqlRow {
  minLot: number;
  maxLot: number;
  code: string;
  sampleII: number;
  sampleI: number;
  aql15Ac: number;
  aql25Ac: number;
  aql40Ac: number;
}

// ISO 2859-1 / ANSI ASQ Z1.4 General Inspection Standard Table
const AQL_TABLE: AqlRow[] = [
  { minLot: 2, maxLot: 8, code: 'A', sampleII: 2, sampleI: 2, aql15Ac: 0, aql25Ac: 0, aql40Ac: 0 },
  { minLot: 9, maxLot: 15, code: 'B', sampleII: 3, sampleI: 2, aql15Ac: 0, aql25Ac: 0, aql40Ac: 0 },
  { minLot: 16, maxLot: 25, code: 'C', sampleII: 5, sampleI: 2, aql15Ac: 0, aql25Ac: 0, aql40Ac: 0 },
  { minLot: 26, maxLot: 50, code: 'D', sampleII: 8, sampleI: 3, aql15Ac: 0, aql25Ac: 0, aql40Ac: 1 },
  { minLot: 51, maxLot: 90, code: 'E', sampleII: 13, sampleI: 5, aql15Ac: 0, aql25Ac: 1, aql40Ac: 1 },
  { minLot: 91, maxLot: 150, code: 'F', sampleII: 20, sampleI: 8, aql15Ac: 1, aql25Ac: 1, aql40Ac: 2 },
  { minLot: 151, maxLot: 280, code: 'G', sampleII: 32, sampleI: 13, aql15Ac: 1, aql25Ac: 2, aql40Ac: 3 },
  { minLot: 281, maxLot: 500, code: 'H', sampleII: 50, sampleI: 20, aql15Ac: 2, aql25Ac: 3, aql40Ac: 5 },
  { minLot: 501, maxLot: 1200, code: 'J', sampleII: 80, sampleI: 32, aql15Ac: 3, aql25Ac: 5, aql40Ac: 7 },
  { minLot: 1201, maxLot: 3200, code: 'K', sampleII: 125, sampleI: 50, aql15Ac: 5, aql25Ac: 7, aql40Ac: 10 },
  { minLot: 3201, maxLot: 10000, code: 'L', sampleII: 200, sampleI: 80, aql15Ac: 7, aql25Ac: 10, aql40Ac: 14 },
  { minLot: 10001, maxLot: 35000, code: 'M', sampleII: 315, sampleI: 125, aql15Ac: 10, aql25Ac: 14, aql40Ac: 21 },
  { minLot: 35001, maxLot: 150000, code: 'N', sampleII: 500, sampleI: 200, aql15Ac: 14, aql25Ac: 21, aql40Ac: 21 },
  { minLot: 150001, maxLot: 500000, code: 'P', sampleII: 800, sampleI: 315, aql15Ac: 21, aql25Ac: 21, aql40Ac: 21 },
  { minLot: 500001, maxLot: 99999999, code: 'Q', sampleII: 1250, sampleI: 500, aql15Ac: 21, aql25Ac: 21, aql40Ac: 21 },
];

export const AllGarmentsCalculators: React.FC<{ lang: Language }> = ({ lang }) => {
  const [dept, setDept] = useState<DeptCategory>('cutting');
  const [flashKey, setFlashKey] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const resMarkerRef = useRef<HTMLDivElement | null>(null);
  const resSizeRatioRef = useRef<HTMLDivElement | null>(null);
  const resGsmRollRef = useRef<HTMLDivElement | null>(null);
  const resWovenYarnRef = useRef<HTMLDivElement | null>(null);
  const resShrinkageRef = useRef<HTMLDivElement | null>(null);
  const resTaktCmRef = useRef<HTMLDivElement | null>(null);
  const resCycleTimeRef = useRef<HTMLDivElement | null>(null);
  const resAqlRef = useRef<HTMLDivElement | null>(null);
  const resFourPtRef = useRef<HTMLDivElement | null>(null);
  const resRftRef = useRef<HTMLDivElement | null>(null);
  const resEmbRef = useRef<HTMLDivElement | null>(null);
  const resWashRef = useRef<HTMLDivElement | null>(null);
  const resSweaterRef = useRef<HTMLDivElement | null>(null);
  const resB2bLcRef = useRef<HTMLDivElement | null>(null);
  const resAirFreightRef = useRef<HTMLDivElement | null>(null);
  const resBundleRef = useRef<HTMLDivElement | null>(null);
  const resKnittingBiasRef = useRef<HTMLDivElement | null>(null);
  const resWeightIncentiveRef = useRef<HTMLDivElement | null>(null);

  const triggerOk = (key: string, ref?: React.RefObject<HTMLDivElement | null>) => {
    setFlashKey(key);
    setTimeout(() => setFlashKey((p) => (p === key ? null : p)), 2200);
    if (ref?.current) {
      ref.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  // ---------------- 1. CUTTING & MARKER ----------------
  const [markerLenYds, setMarkerLenYds] = useState<number>(6.8);
  const [markerExtraInch, setMarkerExtraInch] = useState<number>(12);
  const [markerWidthInch, setMarkerWidthInch] = useState<number>(60);
  const [markerPcsInMarker, setMarkerPcsInMarker] = useState<number>(6);
  const [patternAreaSqInch, setPatternAreaSqInch] = useState<number>(10800);
  const [cutOrderQty, setCutOrderQty] = useState<number>(3000);
  const [maxPliesPerLay, setMaxPliesPerLay] = useState<number>(80);

  // Size Ratio
  const [ratioS, setRatioS] = useState<number>(1);
  const [ratioM, setRatioM] = useState<number>(2);
  const [ratioL, setRatioL] = useState<number>(2);
  const [ratioXL, setRatioXL] = useState<number>(1);
  const [ratioXXL, setRatioXXL] = useState<number>(0);

  // ---------------- 2. FABRIC, WOVEN, YARN & SHRINKAGE ----------------
  const [cutterGrams, setCutterGrams] = useState<number>(1.8);
  const [rollWeightKg, setRollWeightKg] = useState<number>(22);
  const [rollWidthInch, setRollWidthInch] = useState<number>(60);
  const [rollGsm, setRollGsm] = useState<number>(180);
  const [dyeingLossPct, setDyeingLossPct] = useState<number>(8);
  const [knittingLossPct, setKnittingLossPct] = useState<number>(2);

  // Woven Warp & Weft
  const [wovenEpi, setWovenEpi] = useState<number>(108);
  const [wovenPpi, setWovenPpi] = useState<number>(60);
  const [warpCountNe, setWarpCountNe] = useState<number>(20);
  const [weftCountNe, setWeftCountNe] = useState<number>(20);
  const [wovenWidthInch, setWovenWidthInch] = useState<number>(58);
  const [wovenCrimpPct, setWovenCrimpPct] = useState<number>(6);
  const [yarnNeInput, setYarnNeInput] = useState<number>(30);
  const [yarnPly, setYarnPly] = useState<number>(1);

  // Shrinkage
  const [beforeWashLen, setBeforeWashLen] = useState<number>(72);
  const [afterWashLen, setAfterWashLen] = useState<number>(69.5);
  const [beforeWashWidth, setBeforeWashWidth] = useState<number>(52);
  const [afterWashWidth, setAfterWashWidth] = useState<number>(50.5);

  // ---------------- 3. IE, TAKT TIME, CYCLE TIME & CM ----------------
  const [ieDailyTarget, setIeDailyTarget] = useState<number>(1200);
  const [ieWorkHours, setIeWorkHours] = useState<number>(8);
  const [ieStyleSmv, setIeStyleSmv] = useState<number>(11.5);
  const [ieCpmUsd, setIeCpmUsd] = useState<number>(0.045);
  const [ieEffPct, setIeEffPct] = useState<number>(65);
  const [ieUsdRate, setIeUsdRate] = useState<number>(120);
  const [ieBottleneckSec, setIeBottleneckSec] = useState<number>(24);
  const [ieLineOperators, setIeLineOperators] = useState<number>(30);

  // Observed Time Study -> SMV
  const [obsCycleSec, setObsCycleSec] = useState<number>(18.5);
  const [perfRatingPct, setPerfRatingPct] = useState<number>(100);
  const [ieAllowancePct, setIeAllowancePct] = useState<number>(15);

  // ---------------- 4. QUALITY: AQL, 4-POINT & RFT ----------------
  const [aqlLotQty, setAqlLotQty] = useState<number>(2400);
  const [aqlLevel, setAqlLevel] = useState<'II' | 'I'>('II');
  const [aqlMajorLimit, setAqlMajorLimit] = useState<'1.5' | '2.5' | '4.0'>('2.5');
  const [foundCritical, setFoundCritical] = useState<number>(0);
  const [foundMajor, setFoundMajor] = useState<number>(5);
  const [foundMinor, setFoundMinor] = useState<number>(7);

  // 4-Point Fabric Inspection
  const [inspRollYards, setInspRollYards] = useState<number>(100);
  const [inspFabricWidthIn, setInspFabricWidthIn] = useState<number>(60);
  const [pts1Count, setPts1Count] = useState<number>(4);
  const [pts2Count, setPts2Count] = useState<number>(2);
  const [pts3Count, setPts3Count] = useState<number>(1);
  const [pts4Count, setPts4Count] = useState<number>(1);
  const [fourPtMaxAllowed, setFourPtMaxAllowed] = useState<number>(24);

  // RFT & Rejection
  const [qcCheckedTotal, setQcCheckedTotal] = useState<number>(1000);
  const [qcPassedFirst, setQcPassedFirst] = useState<number>(925);
  const [qcAlterPcs, setQcAlterPcs] = useState<number>(60);
  const [qcRejectPcs, setQcRejectPcs] = useState<number>(15);

  // ---------------- 5. EMBROIDERY, WASHING, PRINT & SWEATER ----------------
  const [embStitches, setEmbStitches] = useState<number>(8500);
  const [embRatePer1kBdt, setEmbRatePer1kBdt] = useState<number>(2.5);
  const [embMachineRpm, setEmbMachineRpm] = useState<number>(750);
  const [embHeadsCount, setEmbHeadsCount] = useState<number>(20);
  const [embEffPct, setEmbEffPct] = useState<number>(70);

  // Washing / Dyeing Chemical & Print Paste
  const [washBatchKg, setWashBatchKg] = useState<number>(120);
  const [liquorRatio, setLiquorRatio] = useState<number>(8);
  const [chemOwfPct, setChemOwfPct] = useState<number>(1.5);
  const [chemGpl, setChemGpl] = useState<number>(2.0);
  const [printWidthCm, setPrintWidthCm] = useState<number>(28);
  const [printHeightCm, setPrintHeightCm] = useState<number>(34);
  const [printOrderPcs, setPrintOrderPcs] = useState<number>(2000);

  // Sweater Yarn
  const [sweaterWeightG, setSweaterWeightG] = useState<number>(360);
  const [sweaterOrderPcs, setSweaterOrderPcs] = useState<number>(1500);
  const [sweaterWastePct, setSweaterWastePct] = useState<number>(7);
  const [sweaterConeKg, setSweaterConeKg] = useState<number>(1.2);

  // ---------------- 6. COMMERCIAL: B2B L/C & AIR/SEA FREIGHT ----------------
  const [masterLcUsd, setMasterLcUsd] = useState<number>(50000);
  const [buyingCommPct, setBuyingCommPct] = useState<number>(3);
  const [freightInsUsd, setFreightInsUsd] = useState<number>(1500);
  const [b2bImportRawUsd, setB2bImportRawUsd] = useState<number>(28000);

  // Air Freight Chargeable Weight
  const [airLenCm, setAirLenCm] = useState<number>(60);
  const [airWidCm, setAirWidCm] = useState<number>(40);
  const [airHtCm, setAirHtCm] = useState<number>(35);
  const [airGrossKgPerCtn, setAirGrossKgPerCtn] = useState<number>(12.5);
  const [airTotalCartons, setAirTotalCartons] = useState<number>(40);
  const [airRateUsdPerKg, setAirRateUsdPerKg] = useState<number>(3.8);

  // ---------------- 7. ADDITIONAL SPECIALIZED RMG CALCULATORS ----------------
  // Cutting Bundle & Ticket Planner
  const [bundleQtyPcs, setBundleQtyPcs] = useState<number>(1250);
  const [pcsPerBundle, setPcsPerBundle] = useState<number>(20);
  const [startStickerNo, setStartStickerNo] = useState<number>(1);

  // Circular Knitting Machine Output + Bias / Neck Binding Tape
  const [knitDiaInch, setKnitDiaInch] = useState<number>(30);
  const [knitGaugeE, setKnitGaugeE] = useState<number>(24);
  const [knitFeeders, setKnitFeeders] = useState<number>(90);
  const [knitRpm, setKnitRpm] = useState<number>(26);
  const [knitStitchLenMm, setKnitStitchLenMm] = useState<number>(2.85);
  const [knitYarnNe, setKnitYarnNe] = useState<number>(30);
  const [knitEffPct, setKnitEffPct] = useState<number>(85);

  const [biasNeckLenCm, setBiasNeckLenCm] = useState<number>(52);
  const [biasStripWidCm, setBiasStripWidCm] = useState<number>(3.5);
  const [biasFabricWidthCm, setBiasFabricWidthCm] = useState<number>(150);
  const [biasOrderPcs, setBiasOrderPcs] = useState<number>(2000);

  // Carton Net/Gross Weight & Export Cash Incentive
  const [pcWeightGram, setPcWeightGram] = useState<number>(210);
  const [ctnPackPcs, setCtnPackPcs] = useState<number>(24);
  const [emptyCtnKg, setEmptyCtnKg] = useState<number>(1.15);
  const [polyTagGramPerPc, setPolyTagGramPerPc] = useState<number>(18);
  const [incentiveInvoiceUsd, setIncentiveInvoiceUsd] = useState<number>(45000);
  const [cashIncentivePct, setCashIncentivePct] = useState<number>(4);
  const [bankChargePct, setBankChargePct] = useState<number>(0.5);

  // ==================== CALCULATIONS ====================
  // Cutting & Marker
  const totalMarkerLenInches = markerLenYds * 36 + markerExtraInch;
  const totalMarkerAreaSqIn = totalMarkerLenInches * markerWidthInch;
  const markerEffPct =
    totalMarkerAreaSqIn > 0 ? Math.min(100, (patternAreaSqInch / totalMarkerAreaSqIn) * 100) : 0;
  const fabricWastageMarkerPct = Math.max(0, 100 - markerEffPct);
  const yardPerPcMarker =
    markerPcsInMarker > 0 ? totalMarkerLenInches / 36 / markerPcsInMarker : 0;
  const yardPerDzMarker = yardPerPcMarker * 12;
  const totalMarkerFabricYds = yardPerPcMarker * cutOrderQty;
  const totalPliesNeeded =
    markerPcsInMarker > 0 ? Math.ceil(cutOrderQty / markerPcsInMarker) : 0;
  const totalLaysNeeded = maxPliesPerLay > 0 ? Math.ceil(totalPliesNeeded / maxPliesPerLay) : 0;
  const ydsPerFullLay = (totalMarkerLenInches / 36) * maxPliesPerLay;

  // Size Ratio
  const sumSizeRatio = Math.max(1, ratioS + ratioM + ratioL + ratioXL + ratioXXL);
  const ratioUnits = cutOrderQty / sumSizeRatio;
  const sizeS = Math.round(ratioUnits * ratioS);
  const sizeM = Math.round(ratioUnits * ratioM);
  const sizeL = Math.round(ratioUnits * ratioL);
  const sizeXL = Math.round(ratioUnits * ratioXL);
  const sizeXXL = Math.max(0, cutOrderQty - (sizeS + sizeM + sizeL + sizeXL));

  // Fabric, Roll & Process Loss
  const actualGsmFromCutter = cutterGrams * 100;
  const actualOzFromCutter = actualGsmFromCutter / 33.906;
  const rollWidthMeters = rollWidthInch * 0.0254;
  const rollMeters =
    rollWidthMeters > 0 && rollGsm > 0 ? (rollWeightKg * 1000) / (rollWidthMeters * rollGsm) : 0;
  const rollYards = rollMeters * 1.09361;
  const greigeAfterDyeingKg =
    dyeingLossPct < 100 ? rollWeightKg / (1 - dyeingLossPct / 100) : rollWeightKg;
  const yarnAfterKnittingKg =
    knittingLossPct < 100 ? greigeAfterDyeingKg / (1 - knittingLossPct / 100) : greigeAfterDyeingKg;

  // Woven Warp & Weft
  const warpGramsPerYd =
    warpCountNe > 0
      ? ((wovenEpi * wovenWidthInch) / (840 * warpCountNe)) * 453.592 * (1 + wovenCrimpPct / 100)
      : 0;
  const weftGramsPerYd =
    weftCountNe > 0
      ? ((wovenPpi * wovenWidthInch) / (840 * weftCountNe)) * 453.592 * (1 + wovenCrimpPct / 100)
      : 0;
  const wovenTotalGramsPerYd = warpGramsPerYd + weftGramsPerYd;
  const wovenSqYdPerYd = wovenWidthInch / 36;
  const wovenOzSqYd = wovenSqYdPerYd > 0 ? wovenTotalGramsPerYd / 28.3495 / wovenSqYdPerYd : 0;
  const wovenGsmCalc = wovenOzSqYd * 33.906;

  // Yarn Count Conversions
  const resultantNe = yarnPly > 0 ? yarnNeInput / yarnPly : yarnNeInput;
  const yarnTex = resultantNe > 0 ? 590.5 / resultantNe : 0;
  const yarnDenier = yarnTex * 9;
  const yarnNm = resultantNe * 1.693;

  // Shrinkage
  const lenShrinkPct =
    beforeWashLen > 0 ? ((beforeWashLen - afterWashLen) / beforeWashLen) * 100 : 0;
  const widShrinkPct =
    beforeWashWidth > 0 ? ((beforeWashWidth - afterWashWidth) / beforeWashWidth) * 100 : 0;
  const patternTargetLen =
    lenShrinkPct < 90 ? beforeWashLen / (1 - lenShrinkPct / 100) : beforeWashLen;
  const patternTargetWid =
    widShrinkPct < 90 ? beforeWashWidth / (1 - widShrinkPct / 100) : beforeWashWidth;

  // IE, Takt Time & CM
  const workSecPerDay = ieWorkHours * 3600;
  const taktTimeSec = ieDailyTarget > 0 ? workSecPerDay / ieDailyTarget : 0;
  const theoreticalManpower = taktTimeSec > 0 ? (ieStyleSmv * 60) / taktTimeSec : 0;
  const cmPerPcUsd = ieEffPct > 0 ? (ieStyleSmv * ieCpmUsd) / (ieEffPct / 100) : 0;
  const cmPerDozenUsd = cmPerPcUsd * 12;
  const cmPerDozenBdt = cmPerDozenUsd * ieUsdRate;
  const lineBalancePct =
    ieLineOperators > 0 && ieBottleneckSec > 0
      ? ((ieStyleSmv * 60) / (ieLineOperators * ieBottleneckSec)) * 100
      : 0;
  const bottleneckCapacityHr = ieBottleneckSec > 0 ? Math.floor(3600 / ieBottleneckSec) : 0;

  // Cycle Time -> SMV
  const basicTimeSec = obsCycleSec * (perfRatingPct / 100);
  const standardTimeSec = basicTimeSec * (1 + ieAllowancePct / 100);
  const calculatedSmv = standardTimeSec / 60;
  const hourly100Cap = calculatedSmv > 0 ? Math.floor(60 / calculatedSmv) : 0;
  const hourlyActualCap = Math.round(hourly100Cap * (ieEffPct / 100));

  // Quality: AQL
  const aqlRow =
    AQL_TABLE.find((r) => aqlLotQty >= r.minLot && aqlLotQty <= r.maxLot) ||
    AQL_TABLE[AQL_TABLE.length - 1];
  const reqSampleSize = Math.min(
    aqlLotQty,
    aqlLevel === 'II' ? aqlRow.sampleII : aqlRow.sampleI
  );
  const majorAccept =
    aqlMajorLimit === '1.5'
      ? aqlRow.aql15Ac
      : aqlMajorLimit === '2.5'
      ? aqlRow.aql25Ac
      : aqlRow.aql40Ac;
  const minorAccept = aqlRow.aql40Ac;
  const aqlPass = foundCritical === 0 && foundMajor <= majorAccept && foundMinor <= minorAccept;

  // 4-Point System
  const fourPtTotalPoints = pts1Count * 1 + pts2Count * 2 + pts3Count * 3 + pts4Count * 4;
  const fourPtPer100SqYd =
    inspRollYards > 0 && inspFabricWidthIn > 0
      ? (fourPtTotalPoints * 3600) / (inspRollYards * inspFabricWidthIn)
      : 0;
  const fourPtPass = fourPtPer100SqYd <= fourPtMaxAllowed;

  // RFT %
  const rftPct = qcCheckedTotal > 0 ? (qcPassedFirst / qcCheckedTotal) * 100 : 0;
  const defectRatePct =
    qcCheckedTotal > 0 ? ((qcAlterPcs + qcRejectPcs) / qcCheckedTotal) * 100 : 0;
  const rejectRatePct = qcCheckedTotal > 0 ? (qcRejectPcs / qcCheckedTotal) * 100 : 0;

  // Embroidery
  const embCostPerPcBdt = (embStitches / 1000) * embRatePer1kBdt;
  const embCostPerDzBdt = embCostPerPcBdt * 12;
  const embRunMinutesPerCycle = embMachineRpm > 0 ? embStitches / embMachineRpm + 2.5 : 0; // +2.5 min frame change/trim
  const embPcsPerHour =
    embRunMinutesPerCycle > 0
      ? Math.round((60 / embRunMinutesPerCycle) * embHeadsCount * (embEffPct / 100))
      : 0;
  const embShift8HrPcs = embPcsPerHour * 8;
  const embThreadMetersPerPc = (embStitches / 1000) * 5.5;

  // Washing / Chemical & Print Paste
  const washWaterLiters = washBatchKg * liquorRatio;
  const chemOwfKg = (washBatchKg * chemOwfPct) / 100;
  const chemGplKg = (washWaterLiters * chemGpl) / 1000;
  const printAreaSqMPerPc = (printWidthCm * printHeightCm) / 10000;
  const printPasteTotalKg = printAreaSqMPerPc * 110 * printOrderPcs * 1.15 / 1000; // ~110 g/m2 double stroke + 15% tray waste

  // Sweater
  const sweaterTotalYarnKg =
    ((sweaterWeightG * sweaterOrderPcs) / 1000) * (1 + sweaterWastePct / 100);
  const sweaterConesNeeded = sweaterConeKg > 0 ? Math.ceil(sweaterTotalYarnKg / sweaterConeKg) : 0;

  // Commercial B2B L/C & Air Freight
  const buyingCommUsd = masterLcUsd * (buyingCommPct / 100);
  const netFobUsd = Math.max(0, masterLcUsd - buyingCommUsd - freightInsUsd);
  const maxB2bEntitlementUsd = netFobUsd * 0.7;
  const valueAdditionUsd = Math.max(0, netFobUsd - b2bImportRawUsd);
  const valueAdditionPct = netFobUsd > 0 ? (valueAdditionUsd / netFobUsd) * 100 : 0;

  // Air Freight
  const volWeightPerCtnKg = (airLenCm * airWidCm * airHtCm) / 6000;
  const totalVolWeightKg = volWeightPerCtnKg * airTotalCartons;
  const totalGrossWeightKg = airGrossKgPerCtn * airTotalCartons;
  const airChargeableKg = Math.max(totalVolWeightKg, totalGrossWeightKg);
  const totalAirFreightUsd = airChargeableKg * airRateUsdPerKg;

  // Bundle & Sticker Planner
  const fullBundlesCount = pcsPerBundle > 0 ? Math.floor(bundleQtyPcs / pcsPerBundle) : 0;
  const oddBundlePcs = pcsPerBundle > 0 ? bundleQtyPcs % pcsPerBundle : 0;
  const totalBundleTags = fullBundlesCount + (oddBundlePcs > 0 ? 1 : 0);
  const endStickerNo = startStickerNo + bundleQtyPcs - 1;

  // Circular Knitting Machine Production (KG/24 Hours)
  // Standard formula: (Courses/min * 60 * 24 * Needles * StitchLen(mm) * 590.5) / (1000 * 1000 * Ne * 1000) * Eff
  const totalNeedles = Math.round(Math.PI * knitDiaInch * knitGaugeE);
  const knitKg24Hr =
    knitYarnNe > 0
      ? ((knitRpm * knitFeeders * 60 * 24 * totalNeedles * knitStitchLenMm * 0.5905) /
          (knitYarnNe * 1000000)) *
        (knitEffPct / 100)
      : 0;

  // Neck Binding / Bias Tape Consumption
  const stripsAcrossWidth = biasStripWidCm > 0 ? Math.max(1, Math.floor(biasFabricWidthCm / biasStripWidCm)) : 1;
  const biasMetersTotal = ((biasNeckLenCm + 3) / 100 / stripsAcrossWidth) * biasOrderPcs * 1.08; // +3cm join & 8% waste
  const biasYardsTotal = biasMetersTotal * 1.09361;

  // Carton Net/Gross Weight & Export Cash Incentive
  const netWtPerCtnKg = (pcWeightGram * ctnPackPcs) / 1000;
  const grossWtPerCtnKg = netWtPerCtnKg + (polyTagGramPerPc * ctnPackPcs) / 1000 + emptyCtnKg;
  const incentiveGrossUsd = incentiveInvoiceUsd * (cashIncentivePct / 100);
  const incentiveNetBdt = incentiveGrossUsd * (1 - bankChargePct / 100) * ieUsdRate;

  const deptPills: { id: DeptCategory; bn: string; en: string; icon: React.ReactNode }[] = [
    {
      id: 'cutting',
      bn: '১. মার্কার, লে-প্ল্যান ও সাইজ রেশিও',
      en: '1. Marker & Cut Plan',
      icon: <Scissors className="w-3.5 h-3.5" />,
    },
    {
      id: 'fabric-yarn',
      bn: '২. GSM, রোল, ওভেন ও শ্রিঙ্কেজ',
      en: '2. GSM, Roll, Woven & Shrinkage',
      icon: <Layers className="w-3.5 h-3.5" />,
    },
    {
      id: 'ie-cm',
      bn: '৩. IE, ট্যাক্ট টাইম, SMV ও CM',
      en: '3. IE, Takt, SMV & CM',
      icon: <TrendingUp className="w-3.5 h-3.5" />,
    },
    {
      id: 'quality-aql',
      bn: '৪. AQL স্যাম্পল, 4-Point ও RFT',
      en: '4. AQL, 4-Point & RFT',
      icon: <ShieldCheck className="w-3.5 h-3.5" />,
    },
    {
      id: 'wash-emb-sweater',
      bn: '৫. এমব্রয়ডারি, ওয়াশ, প্রিন্ট ও সোয়েটার',
      en: '5. Emb, Wash, Print & Sweater',
      icon: <Palette className="w-3.5 h-3.5" />,
    },
    {
      id: 'commercial',
      bn: '৬. ব্যাক-টু-ব্যাক L/C ও এয়ার ফ্রেইট',
      en: '6. B2B L/C & Air Freight',
      icon: <Ship className="w-3.5 h-3.5" />,
    },
  ];

  const inputCls =
    'w-full min-h-[40px] px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono font-bold text-slate-900 dark:text-white focus:border-indigo-500 outline-none';

  return (
    <div className="space-y-6">
      {/* Banner + Department Filter Pills */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                {lang === 'bn'
                  ? 'সব ডিপার্টমেন্টের ইন্ডাস্ট্রিয়াল ক্যালকুলেটর (১৯টি পূর্ণাঙ্গ হিসাব)'
                  : 'All RMG Departments Industrial Calculators (19 Tools)'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'bn'
                  ? 'কাটিং, মার্কার, ওভেন ও নিট ফেব্রিক, IE/SMV/CM, AQL ও 4-Point QC, ওয়াশিং, এমব্রয়ডারি, সোয়েটার, L/C ও কার্গো — বাংলা বা ইংরেজি সংখ্যায় হিসাব করুন'
                  : 'Cutting, Marker, Woven/Knit Fabric, IE/SMV/CM, AQL, 4-Point, Wash, Embroidery, Sweater, L/C & Freight'}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {deptPills.map((p) => {
            const active = dept === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setDept(p.id)}
                className={`px-3 py-2.5 rounded-xl border text-xs font-bold flex items-center gap-2 transition cursor-pointer ${
                  active
                    ? 'bg-slate-900 dark:bg-indigo-600 text-white border-slate-900 dark:border-indigo-500 shadow-xs'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
                }`}
              >
                {p.icon}
                <span className="truncate">{lang === 'bn' ? p.bn : p.en}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* =====================================================================
          1. CUTTING: MARKER EFFICIENCY, LAY PLAN & SIZE RATIO
      ====================================================================== */}
      {dept === 'cutting' && (
        <div className="space-y-6">
          {/* 1A: Marker Efficiency & Lay/Ply Cut Plan */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h4 className="text-base font-extrabold text-slate-900 dark:text-white">
                  ১. মার্কার এফিশিয়েন্সি % ও কাটিং লে/প্লাই প্ল্যান (Marker Efficiency & Cut Plan)
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  CAD মার্কার লেন্থ, প্রস্থ ও প্যাটার্ন এরিয়া বসিয়ে এফিশিয়েন্সি %, প্রতি ডজনে গজ ও কত প্লাই/টেবিল লাগবে বের করুন
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    'marker-cp',
                    `MARKER & CUT PLAN REPORT\nMarker: ${markerLenYds} yds ${markerExtraInch}" × ${markerWidthInch}" (${markerPcsInMarker} pcs)\nEfficiency: ${markerEffPct.toFixed(1)}% (Wastage ${fabricWastageMarkerPct.toFixed(1)}%)\nConsumption: ${yardPerPcMarker.toFixed(3)} yds/pc (${yardPerDzMarker.toFixed(2)} yds/dz)\nOrder Qty: ${cutOrderQty} pcs -> ${totalPliesNeeded} Plies -> ${totalLaysNeeded} Lays (@${maxPliesPerLay} plies/lay)\nTotal Fabric: ${totalMarkerFabricYds.toFixed(1)} Yards`
                  )
                }
                className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold flex items-center gap-1.5 self-start cursor-pointer"
              >
                {copiedKey === 'marker-cp' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedKey === 'marker-cp' ? 'কপি হয়েছে' : 'রিপোর্ট কপি'}</span>
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                triggerOk('marker-eff', resMarkerRef);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 text-xs">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">মার্কার লেন্থ (গজ)</label>
                  <CalcNumberInput min={0.1} fallback={1} value={markerLenYds} onChangeNumber={setMarkerLenYds} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">অতিরিক্ত ইঞ্চি (+In)</label>
                  <CalcNumberInput min={0} fallback={0} value={markerExtraInch} onChangeNumber={setMarkerExtraInch} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">কাটেবল প্রস্থ (ইঞ্চি)</label>
                  <CalcNumberInput min={10} fallback={58} value={markerWidthInch} onChangeNumber={setMarkerWidthInch} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">মার্কারে পিস সংখ্যা</label>
                  <CalcNumberInput min={1} fallback={1} value={markerPcsInMarker} onChangeNumber={setMarkerPcsInMarker} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">প্যাটার্ন এরিয়া (in²)</label>
                  <CalcNumberInput min={1} fallback={1} value={patternAreaSqInch} onChangeNumber={setPatternAreaSqInch} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">মোট কাটিং পিস</label>
                  <CalcNumberInput min={1} fallback={1} value={cutOrderQty} onChangeNumber={setCutOrderQty} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">টেবিল সর্বোচ্চ প্লাই</label>
                  <CalcNumberInput min={1} fallback={60} value={maxPliesPerLay} onChangeNumber={setMaxPliesPerLay} className={inputCls} />
                </div>
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>ওকে · মার্কার ও লে হিসাব বের করুন (OK)</span>
                </button>
              </div>
            </form>

            <div
              ref={resMarkerRef}
              className={`bg-slate-900 text-white p-5 rounded-2xl grid grid-cols-2 lg:grid-cols-4 gap-4 transition-all duration-300 ${
                flashKey === 'marker-eff' ? 'ring-4 ring-emerald-400' : ''
              }`}
            >
              <div>
                <span className="text-[11px] text-slate-400 block">মার্কার এফিশিয়েন্সি %</span>
                <strong className={`text-2xl font-mono ${markerEffPct >= 82 ? 'text-emerald-400' : markerEffPct >= 75 ? 'text-amber-300' : 'text-rose-400'}`}>
                  {markerEffPct.toFixed(1)}%
                </strong>
                <span className="text-[10px] text-slate-400 block">ওয়েস্টেজ: {fabricWastageMarkerPct.toFixed(1)}% (আদর্শ ≥ 82%)</span>
              </div>
              <div className="lg:border-l border-slate-800 lg:pl-4">
                <span className="text-[11px] text-slate-400 block">১ পিস ও ডজনে কনজাম্পশন</span>
                <strong className="text-xl font-mono text-amber-300">{yardPerPcMarker.toFixed(3)} yds/pc</strong>
                <span className="text-[11px] text-slate-300 block font-mono">{yardPerDzMarker.toFixed(2)} yds / Dozen</span>
              </div>
              <div className="lg:border-l border-slate-800 lg:pl-4">
                <span className="text-[11px] text-slate-400 block">মোট প্লাই (Plies) ও লে (Lays)</span>
                <strong className="text-xl font-mono text-cyan-300">{totalPliesNeeded} Plies</strong>
                <span className="text-[11px] text-slate-300 block">{totalLaysNeeded} টি লে ({ydsPerFullLay.toFixed(1)} yds/লে)</span>
              </div>
              <div className="lg:border-l border-slate-800 lg:pl-4">
                <span className="text-[11px] text-slate-400 block">{cutOrderQty.toLocaleString()} পিসে মোট কাপড়</span>
                <strong className="text-2xl font-mono text-emerald-400">{totalMarkerFabricYds.toFixed(1)} Yds</strong>
                <span className="text-[10px] text-slate-400 block">({(totalMarkerFabricYds * 0.9144).toFixed(1)} মিটার)</span>
              </div>
            </div>
          </div>

          {/* 1B: Size Ratio Breakdown */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <h4 className="text-base font-extrabold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
              ২. বায়ার সাইজ রেশিও বিভাজন (Size Ratio Breakdown — S : M : L : XL : XXL)
            </h4>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                triggerOk('size-ratio', resSizeRatioRef);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 text-xs">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">অর্ডার (পিস)</label>
                  <CalcNumberInput min={1} fallback={100} value={cutOrderQty} onChangeNumber={setCutOrderQty} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">S রেশিও</label>
                  <CalcNumberInput min={0} fallback={0} value={ratioS} onChangeNumber={setRatioS} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">M রেশিও</label>
                  <CalcNumberInput min={0} fallback={0} value={ratioM} onChangeNumber={setRatioM} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">L রেশিও</label>
                  <CalcNumberInput min={0} fallback={0} value={ratioL} onChangeNumber={setRatioL} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">XL রেশিও</label>
                  <CalcNumberInput min={0} fallback={0} value={ratioXL} onChangeNumber={setRatioXL} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">XXL রেশিও</label>
                  <CalcNumberInput min={0} fallback={0} value={ratioXXL} onChangeNumber={setRatioXXL} className={inputCls} />
                </div>
              </div>
              <div className="flex justify-end">
                <button type="submit" className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>ওকে · প্রতি সাইজের পিস বের করুন (OK)</span>
                </button>
              </div>
            </form>

            <div
              ref={resSizeRatioRef}
              className={`bg-indigo-950 text-white p-4 rounded-2xl grid grid-cols-3 sm:grid-cols-6 gap-3 text-center transition-all duration-300 ${
                flashKey === 'size-ratio' ? 'ring-4 ring-emerald-400' : ''
              }`}
            >
              {[
                { label: 'S', val: sizeS },
                { label: 'M', val: sizeM },
                { label: 'L', val: sizeL },
                { label: 'XL', val: sizeXL },
                { label: 'XXL', val: sizeXXL },
                { label: 'মোট (Sum)', val: sizeS + sizeM + sizeL + sizeXL + sizeXXL },
              ].map((item) => (
                <div key={item.label} className="bg-indigo-900/50 rounded-xl p-2.5 border border-indigo-800">
                  <span className="text-[11px] text-indigo-300 block font-bold">{item.label}</span>
                  <strong className="text-lg font-mono text-amber-300">{item.val.toLocaleString()}</strong>
                </div>
              ))}
            </div>
          </div>

          {/* 1C: Cutting Bundle & Ticket Sticker Planner */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <h4 className="text-base font-extrabold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
              ১৬. কাটিং বান্ডেল সংখ্যা ও স্টিকার সিরিয়াল নম্বর হিসাব (Bundle & Ticket Planner)
            </h4>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                triggerOk('bundle-calc', resBundleRef);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">মোট কাটা পিস (Lot Qty)</label>
                  <CalcNumberInput min={1} fallback={1250} value={bundleQtyPcs} onChangeNumber={setBundleQtyPcs} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">প্রতি বান্ডেলে পিস (Bundle Size)</label>
                  <CalcNumberInput min={1} fallback={20} value={pcsPerBundle} onChangeNumber={setPcsPerBundle} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">শুরুর স্টিকার নম্বর (Start #)</label>
                  <CalcNumberInput min={1} fallback={1} value={startStickerNo} onChangeNumber={setStartStickerNo} className={inputCls} />
                </div>
              </div>
              <div className="flex justify-end">
                <button type="submit" className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>ওকে · বান্ডেল ও সিরিয়াল বের করুন (OK)</span>
                </button>
              </div>
            </form>

            <div
              ref={resBundleRef}
              className={`bg-slate-900 text-white p-4 rounded-2xl grid grid-cols-1 sm:grid-cols-3 gap-4 transition-all duration-300 ${
                flashKey === 'bundle-calc' ? 'ring-4 ring-emerald-400' : ''
              }`}
            >
              <div>
                <span className="text-[11px] text-slate-400 block">মোট বান্ডেল কার্ড (Bundles)</span>
                <strong className="text-2xl font-mono text-amber-300">{totalBundleTags} টি বান্ডেল</strong>
                <span className="text-[11px] text-slate-300 block">পূর্ণ: {fullBundlesCount} টি (@{pcsPerBundle} পিস)</span>
              </div>
              <div className="sm:border-l border-slate-800 sm:pl-4">
                <span className="text-[11px] text-slate-400 block">অবশিষ্ট খুচরা বান্ডেল (Odd Bundle)</span>
                <strong className="text-2xl font-mono text-cyan-300">{oddBundlePcs} পিস</strong>
                <span className="text-[11px] text-slate-300 block">শেষ বান্ডেল নম্বর: #{totalBundleTags}</span>
              </div>
              <div className="sm:border-l border-slate-800 sm:pl-4">
                <span className="text-[11px] text-slate-400 block">স্টিকার সিরিয়াল রেঞ্জ (Ticket No.)</span>
                <strong className="text-xl font-mono text-emerald-400">
                  #{startStickerNo.toLocaleString()} → #{endStickerNo.toLocaleString()}
                </strong>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          2. FABRIC, WOVEN EPI/PPI, YARN TEX/NE & SHRINKAGE
      ====================================================================== */}
      {dept === 'fabric-yarn' && (
        <div className="space-y-6">
          {/* 2A: GSM Cutter, Roll KG<->Yards & Greige Yarn Process Loss */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <h4 className="text-base font-extrabold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
              ৩. রাউন্ড কাটার GSM নির্ণয়, রোল ওজন (KG ⇄ গজ) ও গ্রেইজ সুতা বুকিং
            </h4>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                triggerOk('gsm-roll', resGsmRollRef);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">১০০ cm² কাটা ওজন (গ্রাম)</label>
                  <CalcNumberInput min={0.1} fallback={1.8} value={cutterGrams} onChangeNumber={setCutterGrams} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">ফিনিশড রোল ওজন (KG)</label>
                  <CalcNumberInput min={0.1} fallback={20} value={rollWeightKg} onChangeNumber={setRollWeightKg} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">রোলের প্রস্থ/ডায়া (ইঞ্চি)</label>
                  <CalcNumberInput min={10} fallback={60} value={rollWidthInch} onChangeNumber={setRollWidthInch} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">ফেব্রিক GSM (g/m²)</label>
                  <CalcNumberInput min={30} fallback={180} value={rollGsm} onChangeNumber={setRollGsm} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">ডাইং প্রসেস লস %</label>
                  <CalcNumberInput min={0} fallback={8} value={dyeingLossPct} onChangeNumber={setDyeingLossPct} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">নিটিং লস %</label>
                  <CalcNumberInput min={0} fallback={2} value={knittingLossPct} onChangeNumber={setKnittingLossPct} className={inputCls} />
                </div>
              </div>
              <div className="flex justify-end">
                <button type="submit" className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>ওকে · GSM, রোল গজ ও গ্রেইজ হিসাব বের করুন (OK)</span>
                </button>
              </div>
            </form>

            <div
              ref={resGsmRollRef}
              className={`bg-slate-900 text-white p-5 rounded-2xl grid grid-cols-1 sm:grid-cols-3 gap-4 transition-all duration-300 ${
                flashKey === 'gsm-roll' ? 'ring-4 ring-emerald-400' : ''
              }`}
            >
              <div>
                <span className="text-[11px] text-slate-400 block">রাউন্ড কাটার প্রকৃত GSM (ওজন × ১০০)</span>
                <strong className="text-2xl font-mono text-emerald-400">{actualGsmFromCutter.toFixed(0)} GSM</strong>
                <span className="text-[11px] text-slate-300 block font-mono">= {actualOzFromCutter.toFixed(2)} Oz/yd²</span>
              </div>
              <div className="sm:border-l border-slate-800 sm:pl-4">
                <span className="text-[11px] text-slate-400 block">{rollWeightKg} KG রোলে কাপড়ের দৈর্ঘ্য</span>
                <strong className="text-2xl font-mono text-amber-300">{rollYards.toFixed(1)} গজ</strong>
                <span className="text-[11px] text-slate-300 block font-mono">({rollMeters.toFixed(1)} মিটার)</span>
              </div>
              <div className="sm:border-l border-slate-800 sm:pl-4">
                <span className="text-[11px] text-slate-400 block">গ্রেইজ বুকিং ও প্রয়োজনীয় সুতা</span>
                <strong className="text-lg font-mono text-cyan-300 block">গ্রেইজ: {greigeAfterDyeingKg.toFixed(2)} KG</strong>
                <strong className="text-sm font-mono text-white block">মোট সুতা বুকিং: {yarnAfterKnittingKg.toFixed(2)} KG</strong>
              </div>
            </div>
          </div>

          {/* 2B: Woven Warp/Weft GSM + Yarn Count Converter */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <h4 className="text-base font-extrabold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
              ৪. ওভেন ফেব্রিক EPI/PPI দিয়ে GSM ও ইয়ার্ন কাউন্ট রূপান্তর (Ne ⇄ Tex ⇄ Denier ⇄ Nm)
            </h4>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                triggerOk('woven-yarn', resWovenYarnRef);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 text-xs">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">EPI (Warp)</label>
                  <CalcNumberInput min={1} fallback={108} value={wovenEpi} onChangeNumber={setWovenEpi} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">PPI (Weft)</label>
                  <CalcNumberInput min={1} fallback={60} value={wovenPpi} onChangeNumber={setWovenPpi} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Warp (Ne)</label>
                  <CalcNumberInput min={1} fallback={20} value={warpCountNe} onChangeNumber={setWarpCountNe} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Weft (Ne)</label>
                  <CalcNumberInput min={1} fallback={20} value={weftCountNe} onChangeNumber={setWeftCountNe} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">প্রস্থ (ইঞ্চি)</label>
                  <CalcNumberInput min={10} fallback={58} value={wovenWidthInch} onChangeNumber={setWovenWidthInch} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Crimp %</label>
                  <CalcNumberInput min={0} fallback={6} value={wovenCrimpPct} onChangeNumber={setWovenCrimpPct} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-indigo-700 dark:text-indigo-300 block mb-1">কনভার্ট Ne</label>
                  <CalcNumberInput min={1} fallback={30} value={yarnNeInput} onChangeNumber={setYarnNeInput} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-indigo-700 dark:text-indigo-300 block mb-1">প্লাই (Ply)</label>
                  <CalcNumberInput min={1} fallback={1} value={yarnPly} onChangeNumber={setYarnPly} className={inputCls} />
                </div>
              </div>
              <div className="flex justify-end">
                <button type="submit" className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>ওকে · ওভেন GSM ও সুতার কাউন্ট বের করুন (OK)</span>
                </button>
              </div>
            </form>

            <div
              ref={resWovenYarnRef}
              className={`bg-indigo-950 text-white p-5 rounded-2xl grid grid-cols-1 md:grid-cols-3 gap-4 transition-all duration-300 ${
                flashKey === 'woven-yarn' ? 'ring-4 ring-emerald-400' : ''
              }`}
            >
              <div>
                <span className="text-[11px] text-indigo-300 block">ওভেন ওজন ও গজ প্রতি গ্রাম</span>
                <strong className="text-2xl font-mono text-amber-300">{wovenGsmCalc.toFixed(1)} GSM</strong>
                <span className="text-[11px] text-indigo-200 block font-mono">
                  {wovenOzSqYd.toFixed(2)} Oz/yd² · {wovenTotalGramsPerYd.toFixed(1)} g/yd
                </span>
              </div>
              <div className="md:border-l border-indigo-800 md:pl-4">
                <span className="text-[11px] text-indigo-300 block">Warp ও Weft সুতা (১০০ গজে কেজি)</span>
                <strong className="text-sm font-mono text-white block mt-1">
                  Warp: {((warpGramsPerYd * 100) / 1000).toFixed(2)} KG | Weft: {((weftGramsPerYd * 100) / 1000).toFixed(2)} KG
                </strong>
                <span className="text-[10px] text-indigo-200 block">({wovenEpi}×{wovenPpi} / {warpCountNe}×{weftCountNe})</span>
              </div>
              <div className="md:border-l border-indigo-800 md:pl-4">
                <span className="text-[11px] text-indigo-300 block">{yarnNeInput}/{yarnPly} Ne কাউন্ট কনভার্সন</span>
                <strong className="text-sm font-mono text-emerald-300 block mt-1">
                  Res. Ne: {resultantNe.toFixed(1)} · Tex: {yarnTex.toFixed(1)}
                </strong>
                <span className="text-xs font-mono text-white block">
                  Denier: {yarnDenier.toFixed(0)} D · Nm: {yarnNm.toFixed(1)}
                </span>
              </div>
            </div>
          </div>

          {/* 2C: Fabric Shrinkage % & Pattern Allowance */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <h4 className="text-base font-extrabold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
              ৫. শ্রিঙ্কেজ % ও প্যাটার্ন বাড়ানোর হিসাব (Wash/Steam Shrinkage % & Pattern Increment)
            </h4>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                triggerOk('shrinkage', resShrinkageRef);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">ওয়াশের আগে লেন্থ (cm)</label>
                  <CalcNumberInput min={1} fallback={72} value={beforeWashLen} onChangeNumber={setBeforeWashLen} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">ওয়াশের পরে লেন্থ (cm)</label>
                  <CalcNumberInput min={1} fallback={69.5} value={afterWashLen} onChangeNumber={setAfterWashLen} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">ওয়াশের আগে উইডথ (cm)</label>
                  <CalcNumberInput min={1} fallback={52} value={beforeWashWidth} onChangeNumber={setBeforeWashWidth} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">ওয়াশের পরে উইডথ (cm)</label>
                  <CalcNumberInput min={1} fallback={50.5} value={afterWashWidth} onChangeNumber={setAfterWashWidth} className={inputCls} />
                </div>
              </div>
              <div className="flex justify-end">
                <button type="submit" className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>ওকে · শ্রিঙ্কেজ % ও প্যাটার্ন মাপ বের করুন (OK)</span>
                </button>
              </div>
            </form>

            <div
              ref={resShrinkageRef}
              className={`bg-slate-900 text-white p-5 rounded-2xl grid grid-cols-1 sm:grid-cols-2 gap-4 transition-all duration-300 ${
                flashKey === 'shrinkage' ? 'ring-4 ring-emerald-400' : ''
              }`}
            >
              <div>
                <span className="text-[11px] text-slate-400 block">লেন্থ (Lengthwise) শ্রিঙ্কেজ ও নতুন প্যাটার্ন</span>
                <strong className="text-xl font-mono text-amber-300">{lenShrinkPct.toFixed(2)}% শ্রিঙ্কেজ</strong>
                <span className="text-xs text-emerald-300 block font-mono mt-0.5">
                  প্যাটার্ন কাটতে হবে: {patternTargetLen.toFixed(2)} cm (+{(patternTargetLen - beforeWashLen).toFixed(2)} cm)
                </span>
              </div>
              <div className="sm:border-l border-slate-800 sm:pl-4">
                <span className="text-[11px] text-slate-400 block">উইডথ (Widthwise) শ্রিঙ্কেজ ও নতুন প্যাটার্ন</span>
                <strong className="text-xl font-mono text-amber-300">{widShrinkPct.toFixed(2)}% শ্রিঙ্কেজ</strong>
                <span className="text-xs text-emerald-300 block font-mono mt-0.5">
                  প্যাটার্ন কাটতে হবে: {patternTargetWid.toFixed(2)} cm (+{(patternTargetWid - beforeWashWidth).toFixed(2)} cm)
                </span>
              </div>
            </div>
          </div>

          {/* 2D: Circular Knitting Machine Output & Neck Binding/Bias Tape */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <h4 className="text-base font-extrabold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
              ১৭. সার্কুলার নিটিং মেশিন উৎপাদন (KG/দিন) ও নেক-বাইন্ডিং/বায়াস টেপ হিসাব
            </h4>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                triggerOk('knit-bias', resKnittingBiasRef);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2.5 text-xs">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">মেশিন ডায়া (ইঞ্চি)</label>
                  <CalcNumberInput min={10} fallback={30} value={knitDiaInch} onChangeNumber={setKnitDiaInch} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">গেজ (Gauge E)</label>
                  <CalcNumberInput min={10} fallback={24} value={knitGaugeE} onChangeNumber={setKnitGaugeE} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">ফিডার (Feeders)</label>
                  <CalcNumberInput min={10} fallback={90} value={knitFeeders} onChangeNumber={setKnitFeeders} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">স্পিড (RPM)</label>
                  <CalcNumberInput min={5} fallback={26} value={knitRpm} onChangeNumber={setKnitRpm} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">স্টিচ লেন্থ (mm)</label>
                  <CalcNumberInput min={1} fallback={2.85} value={knitStitchLenMm} onChangeNumber={setKnitStitchLenMm} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">সুতা কাউন্ট (Ne)</label>
                  <CalcNumberInput min={6} fallback={30} value={knitYarnNe} onChangeNumber={setKnitYarnNe} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">নিটিং এফি. %</label>
                  <CalcNumberInput min={10} fallback={85} value={knitEffPct} onChangeNumber={setKnitEffPct} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-indigo-700 dark:text-indigo-300 block mb-1">নেক/পাইপিং দৈর্ঘ্য (cm)</label>
                  <CalcNumberInput min={5} fallback={52} value={biasNeckLenCm} onChangeNumber={setBiasNeckLenCm} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-indigo-700 dark:text-indigo-300 block mb-1">টেপ চওড়া (cm)</label>
                  <CalcNumberInput min={1} fallback={3.5} value={biasStripWidCm} onChangeNumber={setBiasStripWidCm} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-indigo-700 dark:text-indigo-300 block mb-1">কাপড় প্রস্থ (cm)</label>
                  <CalcNumberInput min={50} fallback={150} value={biasFabricWidthCm} onChangeNumber={setBiasFabricWidthCm} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-indigo-700 dark:text-indigo-300 block mb-1">বায়াস অর্ডার (পিস)</label>
                  <CalcNumberInput min={1} fallback={2000} value={biasOrderPcs} onChangeNumber={setBiasOrderPcs} className={inputCls} />
                </div>
              </div>
              <div className="flex justify-end">
                <button type="submit" className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>ওকে · নিটিং উৎপাদন ও বায়াস টেপ বের করুন (OK)</span>
                </button>
              </div>
            </form>

            <div
              ref={resKnittingBiasRef}
              className={`bg-indigo-950 text-white p-5 rounded-2xl grid grid-cols-1 sm:grid-cols-3 gap-4 transition-all duration-300 ${
                flashKey === 'knit-bias' ? 'ring-4 ring-emerald-400' : ''
              }`}
            >
              <div>
                <span className="text-[11px] text-indigo-300 block">নিটিং মেশিন উৎপাদন (২৪ ঘণ্টায়)</span>
                <strong className="text-2xl font-mono text-amber-300">{knitKg24Hr.toFixed(1)} KG / দিন</strong>
                <span className="text-[10px] text-indigo-200 block">মোট নিডেল: {totalNeedles} · ঘণ্টায় ~{(knitKg24Hr / 24).toFixed(1)} KG</span>
              </div>
              <div className="sm:border-l border-indigo-800 sm:pl-4">
                <span className="text-[11px] text-indigo-300 block">১ প্রস্থে কয়টি ফিতা কাটবে</span>
                <strong className="text-2xl font-mono text-cyan-300">{stripsAcrossWidth} টি স্ট্রিপ</strong>
                <span className="text-[10px] text-indigo-200 block">({biasFabricWidthCm}cm ÷ {biasStripWidCm}cm)</span>
              </div>
              <div className="sm:border-l border-indigo-800 sm:pl-4">
                <span className="text-[11px] text-indigo-300 block">{biasOrderPcs} পিসে মোট বায়াস কাপড়</span>
                <strong className="text-2xl font-mono text-emerald-400">{biasYardsTotal.toFixed(1)} গজ</strong>
                <span className="text-[10px] text-indigo-200 block">({biasMetersTotal.toFixed(1)} মিটার, +৮% ওয়েস্টেজসহ)</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          3. IE: TAKT TIME, LINE BALANCE, CM FROM SMV & TIME STUDY -> SAM
      ====================================================================== */}
      {dept === 'ie-cm' && (
        <div className="space-y-6">
          {/* 3A: Takt Time, CM Cost from SMV & Line Balance */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <h4 className="text-base font-extrabold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
              ৬. ট্যাক্ট টাইম, লাইন ব্যালেন্স %, থিওরিটিক্যাল জনবল ও SMV থেকে CM কস্ট
            </h4>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                triggerOk('takt-cm', resTaktCmRef);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 text-xs">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">দৈনিক টার্গেট (পিস)</label>
                  <CalcNumberInput min={1} fallback={1200} value={ieDailyTarget} onChangeNumber={setIeDailyTarget} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">কাজ (ঘণ্টা/দিন)</label>
                  <CalcNumberInput min={1} fallback={8} value={ieWorkHours} onChangeNumber={setIeWorkHours} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">স্টাইল SMV</label>
                  <CalcNumberInput min={0.5} fallback={10} value={ieStyleSmv} onChangeNumber={setIeStyleSmv} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">ফ্যাক্টরি CPM ($)</label>
                  <CalcNumberInput min={0.01} fallback={0.045} value={ieCpmUsd} onChangeNumber={setIeCpmUsd} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">এফিশিয়েন্সি %</label>
                  <CalcNumberInput min={10} fallback={65} value={ieEffPct} onChangeNumber={setIeEffPct} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">ডলার রেট (৳)</label>
                  <CalcNumberInput min={50} fallback={120} value={ieUsdRate} onChangeNumber={setIeUsdRate} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">বটলনেক (সেকেন্ড)</label>
                  <CalcNumberInput min={1} fallback={24} value={ieBottleneckSec} onChangeNumber={setIeBottleneckSec} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">অপারেটর সংখ্যা</label>
                  <CalcNumberInput min={1} fallback={30} value={ieLineOperators} onChangeNumber={setIeLineOperators} className={inputCls} />
                </div>
              </div>
              <div className="flex justify-end">
                <button type="submit" className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>ওকে · Takt Time, Line Balance ও CM বের করুন (OK)</span>
                </button>
              </div>
            </form>

            <div
              ref={resTaktCmRef}
              className={`bg-slate-900 text-white p-5 rounded-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 transition-all duration-300 ${
                flashKey === 'takt-cm' ? 'ring-4 ring-emerald-400' : ''
              }`}
            >
              <div>
                <span className="text-[11px] text-slate-400 block">ট্যাক্ট টাইম (Takt Time)</span>
                <strong className="text-2xl font-mono text-amber-300">{taktTimeSec.toFixed(1)} সেকেন্ড</strong>
                <span className="text-[10px] text-slate-400 block">প্রতি {taktTimeSec.toFixed(1)} সেকেন্ডে ১টি পিস বের হতে হবে</span>
              </div>
              <div className="sm:border-l border-slate-800 sm:pl-4">
                <span className="text-[11px] text-slate-400 block">প্রয়োজনীয় জনবল ও লাইন ব্যালেন্স %</span>
                <strong className="text-xl font-mono text-cyan-300">{Math.ceil(theoreticalManpower)} জন</strong>
                <span className="text-[11px] text-emerald-300 block font-mono">
                  Balance Eff: {lineBalancePct.toFixed(1)}% · Max {bottleneckCapacityHr}/hr
                </span>
              </div>
              <div className="lg:border-l border-slate-800 lg:pl-4">
                <span className="text-[11px] text-slate-400 block">CM কস্ট প্রতি পিস (Cost of Making)</span>
                <strong className="text-2xl font-mono text-emerald-400">${cmPerPcUsd.toFixed(3)} / pc</strong>
                <span className="text-[11px] text-slate-300 block font-mono">≈ ৳{(cmPerPcUsd * ieUsdRate).toFixed(2)} টাকা/পিস</span>
              </div>
              <div className="lg:border-l border-slate-800 lg:pl-4">
                <span className="text-[11px] text-slate-400 block">CM কস্ট প্রতি ডজন (১২ পিস)</span>
                <strong className="text-2xl font-mono text-white">${cmPerDozenUsd.toFixed(2)} / dz</strong>
                <span className="text-[11px] text-amber-300 block font-mono">≈ ৳{cmPerDozenBdt.toFixed(0)} টাকা/ডজন</span>
              </div>
            </div>
          </div>

          {/* 3B: Cycle Time -> SMV / SAM Calculator */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <h4 className="text-base font-extrabold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
              ৭. স্টপওয়াচ টাইম স্টাডি থেকে প্রসেস SMV নির্ণয় (Observed Cycle Time ➔ SMV)
            </h4>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                triggerOk('cycle-smv', resCycleTimeRef);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">গড় সাইকেল টাইম (সেকেন্ড)</label>
                  <CalcNumberInput min={1} fallback={18.5} value={obsCycleSec} onChangeNumber={setObsCycleSec} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">অপারেটর পারফরম্যান্স রেটিং %</label>
                  <CalcNumberInput min={50} fallback={100} value={perfRatingPct} onChangeNumber={setPerfRatingPct} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">এলাউন্স % (Personal/Fatigue/Bundle)</label>
                  <CalcNumberInput min={0} fallback={15} value={ieAllowancePct} onChangeNumber={setIeAllowancePct} className={inputCls} />
                </div>
              </div>
              <div className="flex justify-end">
                <button type="submit" className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>ওকে · প্রসেস SMV ও আওয়ারলি ক্যাপাসিটি বের করুন (OK)</span>
                </button>
              </div>
            </form>

            <div
              ref={resCycleTimeRef}
              className={`bg-indigo-950 text-white p-5 rounded-2xl grid grid-cols-1 sm:grid-cols-3 gap-4 transition-all duration-300 ${
                flashKey === 'cycle-smv' ? 'ring-4 ring-emerald-400' : ''
              }`}
            >
              <div>
                <span className="text-[11px] text-indigo-300 block">প্রসেসের স্ট্যান্ডার্ড SMV</span>
                <strong className="text-2xl font-mono text-amber-300">{calculatedSmv.toFixed(3)} মিনিট</strong>
                <span className="text-[11px] text-indigo-200 block font-mono">বেসিক: {basicTimeSec.toFixed(1)}s → স্ট্যান্ডার্ড: {standardTimeSec.toFixed(1)}s</span>
              </div>
              <div className="sm:border-l border-indigo-800 sm:pl-4">
                <span className="text-[11px] text-indigo-300 block">১০০% এফিশিয়েন্সিতে আউটপুট</span>
                <strong className="text-2xl font-mono text-white">{hourly100Cap} পিস/ঘণ্টা</strong>
              </div>
              <div className="sm:border-l border-indigo-800 sm:pl-4">
                <span className="text-[11px] text-indigo-300 block">{ieEffPct}% টার্গেট অনুযায়ী আউটপুট</span>
                <strong className="text-2xl font-mono text-emerald-400">{hourlyActualCap} পিস/ঘণ্টা</strong>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          4. QUALITY: AQL ISO 2859-1, 4-POINT FABRIC & RFT/REJECT %
      ====================================================================== */}
      {dept === 'quality-aql' && (
        <div className="space-y-6">
          {/* 4A: AQL Inspection Sample Size & Pass/Fail */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <h4 className="text-base font-extrabold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
              ৮. ফাইনাল AQL ইন্সপেকশন স্যাম্পল সাইজ ও পাস/ফেইল চেকার (ISO 2859-1)
            </h4>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                triggerOk('aql-calc', resAqlRef);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">মোট শিপমেন্ট (পিস)</label>
                  <CalcNumberInput min={2} fallback={500} value={aqlLotQty} onChangeNumber={setAqlLotQty} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">ইন্সপেকশন লেভেল</label>
                  <select
                    value={aqlLevel}
                    onChange={(e) => setAqlLevel(e.target.value as 'II' | 'I')}
                    className={inputCls}
                  >
                    <option value="II">Level II (স্ট্যান্ডার্ড)</option>
                    <option value="I">Level I (রেডিউসড)</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Major AQL মান</label>
                  <select
                    value={aqlMajorLimit}
                    onChange={(e) => setAqlMajorLimit(e.target.value as '1.5' | '2.5' | '4.0')}
                    className={inputCls}
                  >
                    <option value="1.5">AQL 1.5 (Strict)</option>
                    <option value="2.5">AQL 2.5 (Standard)</option>
                    <option value="4.0">AQL 4.0 (Relaxed)</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-rose-700 dark:text-rose-400 block mb-1">পাওয়া Critical ডিফেক্ট</label>
                  <CalcNumberInput min={0} fallback={0} value={foundCritical} onChangeNumber={setFoundCritical} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-amber-700 dark:text-amber-400 block mb-1">পাওয়া Major ডিফেক্ট</label>
                  <CalcNumberInput min={0} fallback={0} value={foundMajor} onChangeNumber={setFoundMajor} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">পাওয়া Minor (AQL 4.0)</label>
                  <CalcNumberInput min={0} fallback={0} value={foundMinor} onChangeNumber={setFoundMinor} className={inputCls} />
                </div>
              </div>
              <div className="flex justify-end">
                <button type="submit" className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>ওকে · স্যাম্পল সাইজ ও AQL ফলাফল দেখুন (OK)</span>
                </button>
              </div>
            </form>

            <div
              ref={resAqlRef}
              className={`bg-slate-900 text-white p-5 rounded-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 transition-all duration-300 ${
                flashKey === 'aql-calc' ? 'ring-4 ring-emerald-400' : ''
              }`}
            >
              <div>
                <span className="text-[11px] text-slate-400 block">চেক করতে হবে (Code: {aqlRow.code})</span>
                <strong className="text-2xl font-mono text-amber-300">{reqSampleSize} পিস</strong>
                <span className="text-[10px] text-slate-400 block">Critical অনুমোদিত: ০ টি</span>
              </div>
              <div className="sm:border-l border-slate-800 sm:pl-4">
                <span className="text-[11px] text-slate-400 block">Major AQL {aqlMajorLimit} সীমা</span>
                <strong className="text-lg font-mono text-cyan-300 block">Accept: ≤ {majorAccept} · Reject: {majorAccept + 1}+</strong>
                <span className="text-[11px] text-slate-300 block">পাওয়া গেছে: {foundMajor} টি</span>
              </div>
              <div className="lg:border-l border-slate-800 lg:pl-4">
                <span className="text-[11px] text-slate-400 block">Minor AQL 4.0 সীমা</span>
                <strong className="text-lg font-mono text-white block">Accept: ≤ {minorAccept} · Reject: {minorAccept + 1}+</strong>
                <span className="text-[11px] text-slate-300 block">পাওয়া গেছে: {foundMinor} টি</span>
              </div>
              <div className="lg:border-l border-slate-800 lg:pl-4 flex flex-col justify-center">
                <span className="text-[11px] text-slate-400 block mb-1">চূড়ান্ত AQL সিদ্ধান্ত</span>
                <span
                  className={`inline-flex items-center justify-center px-3 py-1.5 rounded-xl text-sm font-extrabold ${
                    aqlPass
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                  }`}
                >
                  {aqlPass ? 'PASS · শিপমেন্ট অনুমোদিত' : 'FAIL · রি-ওয়ার্ক / রি-ইন্সপেকশন'}
                </span>
              </div>
            </div>
          </div>

          {/* 4B: 4-Point Fabric Inspection System (ASTM D5430) */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <h4 className="text-base font-extrabold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
              ৯. ফেব্রিক ৪-পয়েন্ট ইন্সপেকশন হিসাব (4-Point System · Points / 100 Sq. Yards)
            </h4>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                triggerOk('four-pt', resFourPtRef);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 text-xs">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">চেক দৈর্ঘ্য (গজ)</label>
                  <CalcNumberInput min={1} fallback={100} value={inspRollYards} onChangeNumber={setInspRollYards} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">প্রস্থ (ইঞ্চি)</label>
                  <CalcNumberInput min={10} fallback={60} value={inspFabricWidthIn} onChangeNumber={setInspFabricWidthIn} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">১-পয়েন্ট (≤৩")</label>
                  <CalcNumberInput min={0} fallback={0} value={pts1Count} onChangeNumber={setPts1Count} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">২-পয়েন্ট (৩-৬")</label>
                  <CalcNumberInput min={0} fallback={0} value={pts2Count} onChangeNumber={setPts2Count} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">৩-পয়েন্ট (৬-৯")</label>
                  <CalcNumberInput min={0} fallback={0} value={pts3Count} onChangeNumber={setPts3Count} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">৪-পয়েন্ট (&gt;৯"/হোল)</label>
                  <CalcNumberInput min={0} fallback={0} value={pts4Count} onChangeNumber={setPts4Count} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">পাস সীমা (Pts)</label>
                  <CalcNumberInput min={5} fallback={24} value={fourPtMaxAllowed} onChangeNumber={setFourPtMaxAllowed} className={inputCls} />
                </div>
              </div>
              <div className="flex justify-end">
                <button type="submit" className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>ওকে · 4-Point স্কোর বের করুন (OK)</span>
                </button>
              </div>
            </form>

            <div
              ref={resFourPtRef}
              className={`bg-indigo-950 text-white p-5 rounded-2xl grid grid-cols-1 sm:grid-cols-3 gap-4 transition-all duration-300 ${
                flashKey === 'four-pt' ? 'ring-4 ring-emerald-400' : ''
              }`}
            >
              <div>
                <span className="text-[11px] text-indigo-300 block">মোট ডিফেক্ট পয়েন্ট</span>
                <strong className="text-2xl font-mono text-amber-300">{fourPtTotalPoints} পয়েন্ট</strong>
              </div>
              <div className="sm:border-l border-indigo-800 sm:pl-4">
                <span className="text-[11px] text-indigo-300 block">প্রতি ১০০ বর্গ গজে স্কোর</span>
                <strong className="text-2xl font-mono text-white">{fourPtPer100SqYd.toFixed(2)} Pts</strong>
                <span className="text-[10px] text-indigo-200 block">সূত্র: ({fourPtTotalPoints} × ৩৬০০) ÷ ({inspRollYards} × {inspFabricWidthIn})</span>
              </div>
              <div className="sm:border-l border-indigo-800 sm:pl-4 flex flex-col justify-center">
                <span className="text-[11px] text-indigo-300 block mb-1">রোল অবস্থা (সর্বোচ্চ {fourPtMaxAllowed})</span>
                <span className={`px-3 py-1 rounded-lg text-xs font-extrabold text-center ${fourPtPass ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'}`}>
                  {fourPtPass ? 'PASS · কাটিংয়ে দেওয়ার যোগ্য' : 'FAIL · কাপড় সাপ্লায়ারকে ফেরত / হোল্ড'}
                </span>
              </div>
            </div>
          </div>

          {/* 4C: RFT %, Defectives % & Reject % */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <h4 className="text-base font-extrabold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
              ১০. RFT % (Right First Time), ডিফেক্ট % ও রিজেক্ট %
            </h4>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                triggerOk('rft-calc', resRftRef);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">মোট চেক (পিস)</label>
                  <CalcNumberInput min={1} fallback={1000} value={qcCheckedTotal} onChangeNumber={setQcCheckedTotal} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-emerald-700 dark:text-emerald-400 block mb-1">প্রথমবারে পাস (RFT পিস)</label>
                  <CalcNumberInput min={0} fallback={925} value={qcPassedFirst} onChangeNumber={setQcPassedFirst} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-amber-700 dark:text-amber-400 block mb-1">অল্টার / মেরামত (পিস)</label>
                  <CalcNumberInput min={0} fallback={60} value={qcAlterPcs} onChangeNumber={setQcAlterPcs} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-rose-700 dark:text-rose-400 block mb-1">রিজেক্ট / বাদ (পিস)</label>
                  <CalcNumberInput min={0} fallback={15} value={qcRejectPcs} onChangeNumber={setQcRejectPcs} className={inputCls} />
                </div>
              </div>
              <div className="flex justify-end">
                <button type="submit" className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>ওকে · RFT % ও রিজেক্ট % বের করুন (OK)</span>
                </button>
              </div>
            </form>

            <div
              ref={resRftRef}
              className={`bg-slate-900 text-white p-4 rounded-2xl grid grid-cols-3 gap-4 text-center transition-all duration-300 ${
                flashKey === 'rft-calc' ? 'ring-4 ring-emerald-400' : ''
              }`}
            >
              <div>
                <span className="text-[11px] text-slate-400 block">RFT % (লক্ষ্য ≥ ৯২%)</span>
                <strong className="text-xl font-mono text-emerald-400">{rftPct.toFixed(1)}%</strong>
              </div>
              <div className="border-l border-slate-800">
                <span className="text-[11px] text-slate-400 block">ডিফেক্ট / অল্টার হার</span>
                <strong className="text-xl font-mono text-amber-300">{defectRatePct.toFixed(1)}%</strong>
              </div>
              <div className="border-l border-slate-800">
                <span className="text-[11px] text-slate-400 block">রিজেকশন হার</span>
                <strong className="text-xl font-mono text-rose-400">{rejectRatePct.toFixed(2)}%</strong>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          5. EMBROIDERY, WASHING/DYEING CHEMICAL, PRINT PASTE & SWEATER YARN
      ====================================================================== */}
      {dept === 'wash-emb-sweater' && (
        <div className="space-y-6">
          {/* 5A: Embroidery Stitch Cost & Production */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <h4 className="text-base font-extrabold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
              ১১. এমব্রয়ডারি স্টিচ দাম, সুতা ও মেশিন প্রোডাকশন (Embroidery Stitch & Output)
            </h4>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                triggerOk('emb-calc', resEmbRef);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">মোট স্টিচ সংখ্যা</label>
                  <CalcNumberInput min={100} fallback={8500} value={embStitches} onChangeNumber={setEmbStitches} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">রেট (প্রতি ১,০০০ স্টিচ ৳)</label>
                  <CalcNumberInput min={0.1} fallback={2.5} value={embRatePer1kBdt} onChangeNumber={setEmbRatePer1kBdt} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">মেশিন স্পিড (RPM)</label>
                  <CalcNumberInput min={200} fallback={750} value={embMachineRpm} onChangeNumber={setEmbMachineRpm} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">হেড সংখ্যা (Heads)</label>
                  <CalcNumberInput min={1} fallback={20} value={embHeadsCount} onChangeNumber={setEmbHeadsCount} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">এফিশিয়েন্সি %</label>
                  <CalcNumberInput min={20} fallback={70} value={embEffPct} onChangeNumber={setEmbEffPct} className={inputCls} />
                </div>
              </div>
              <div className="flex justify-end">
                <button type="submit" className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>ওকে · এমব্রয়ডারি খরচ ও আউটপুট দেখুন (OK)</span>
                </button>
              </div>
            </form>

            <div
              ref={resEmbRef}
              className={`bg-slate-900 text-white p-5 rounded-2xl grid grid-cols-1 sm:grid-cols-3 gap-4 transition-all duration-300 ${
                flashKey === 'emb-calc' ? 'ring-4 ring-emerald-400' : ''
              }`}
            >
              <div>
                <span className="text-[11px] text-slate-400 block">এমব্রয়ডারি খরচ (পিস ও ডজন)</span>
                <strong className="text-2xl font-mono text-amber-300">৳{embCostPerPcBdt.toFixed(2)} / পিস</strong>
                <span className="text-xs text-slate-300 block font-mono">৳{embCostPerDzBdt.toFixed(0)} / ডজন</span>
              </div>
              <div className="sm:border-l border-slate-800 sm:pl-4">
                <span className="text-[11px] text-slate-400 block">{embHeadsCount}-হেড মেশিন আউটপুট</span>
                <strong className="text-xl font-mono text-emerald-400">{embPcsPerHour} পিস/ঘণ্টা</strong>
                <span className="text-xs text-slate-300 block font-mono">৮ ঘণ্টা শিফটে: {embShift8HrPcs.toLocaleString()} পিস</span>
              </div>
              <div className="sm:border-l border-slate-800 sm:pl-4">
                <span className="text-[11px] text-slate-400 block">রেয়ন ও ববিন সুতা (প্রতি পিসে)</span>
                <strong className="text-xl font-mono text-cyan-300">~{embThreadMetersPerPc.toFixed(1)} মিটার</strong>
              </div>
            </div>
          </div>

          {/* 5B: Washing / Dyeing Chemical Recipe + Screen Print Paste */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <h4 className="text-base font-extrabold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
              ১২. ওয়াশিং-ডাইং কেমিক্যাল রেসিপি (Liquor Ratio) ও স্ক্রিন প্রিন্ট পেস্ট হিসাব
            </h4>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                triggerOk('wash-print', resWashRef);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 text-xs">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">ব্যাচ ওজন (KG)</label>
                  <CalcNumberInput min={1} fallback={120} value={washBatchKg} onChangeNumber={setWashBatchKg} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">লিকর রেশিও (1 : X)</label>
                  <CalcNumberInput min={1} fallback={8} value={liquorRatio} onChangeNumber={setLiquorRatio} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">কেমিক্যাল (% owf)</label>
                  <CalcNumberInput min={0} fallback={1.5} value={chemOwfPct} onChangeNumber={setChemOwfPct} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">কেমিক্যাল (g/L)</label>
                  <CalcNumberInput min={0} fallback={2} value={chemGpl} onChangeNumber={setChemGpl} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-indigo-700 dark:text-indigo-300 block mb-1">প্রিন্ট প্রস্থ (cm)</label>
                  <CalcNumberInput min={1} fallback={28} value={printWidthCm} onChangeNumber={setPrintWidthCm} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-indigo-700 dark:text-indigo-300 block mb-1">প্রিন্ট উচ্চতা (cm)</label>
                  <CalcNumberInput min={1} fallback={34} value={printHeightCm} onChangeNumber={setPrintHeightCm} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-indigo-700 dark:text-indigo-300 block mb-1">প্রিন্ট অর্ডার (পিস)</label>
                  <CalcNumberInput min={1} fallback={2000} value={printOrderPcs} onChangeNumber={setPrintOrderPcs} className={inputCls} />
                </div>
              </div>
              <div className="flex justify-end">
                <button type="submit" className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>ওকে · পানি, কেমিক্যাল ও প্রিন্ট পেস্ট বের করুন (OK)</span>
                </button>
              </div>
            </form>

            <div
              ref={resWashRef}
              className={`bg-indigo-950 text-white p-5 rounded-2xl grid grid-cols-1 sm:grid-cols-3 gap-4 transition-all duration-300 ${
                flashKey === 'wash-print' ? 'ring-4 ring-emerald-400' : ''
              }`}
            >
              <div>
                <span className="text-[11px] text-indigo-300 block">মেশিনে প্রয়োজনীয় পানি (1:{liquorRatio})</span>
                <strong className="text-2xl font-mono text-cyan-300">{washWaterLiters.toLocaleString()} লিটার</strong>
              </div>
              <div className="sm:border-l border-indigo-800 sm:pl-4">
                <span className="text-[11px] text-indigo-300 block">কেমিক্যাল ওজন (owf ও g/L)</span>
                <strong className="text-sm font-mono text-amber-300 block mt-0.5">
                  {chemOwfPct}% owf = {chemOwfKg.toFixed(2)} KG ({(chemOwfKg * 1000).toFixed(0)} g)
                </strong>
                <strong className="text-sm font-mono text-white block">
                  {chemGpl} g/L = {chemGplKg.toFixed(2)} KG
                </strong>
              </div>
              <div className="sm:border-l border-indigo-800 sm:pl-4">
                <span className="text-[11px] text-indigo-300 block">{printOrderPcs} পিসে স্ক্রিন প্রিন্ট পেস্ট</span>
                <strong className="text-2xl font-mono text-emerald-400">~{printPasteTotalKg.toFixed(1)} KG পেস্ট</strong>
              </div>
            </div>
          </div>

          {/* 5C: Sweater / Knitwear Yarn Calculator */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <h4 className="text-base font-extrabold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
              ১৩. সোয়েটার ও ফ্ল্যাট-নিট সুতার হিসাব (Sweater Yarn & Cone Booking)
            </h4>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                triggerOk('sweater-calc', resSweaterRef);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">১ পিস সোয়েটার ওজন (গ্রাম)</label>
                  <CalcNumberInput min={50} fallback={360} value={sweaterWeightG} onChangeNumber={setSweaterWeightG} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">অর্ডার (পিস)</label>
                  <CalcNumberInput min={1} fallback={1500} value={sweaterOrderPcs} onChangeNumber={setSweaterOrderPcs} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">উইন্ডিং/নিটিং ওয়েস্টেজ %</label>
                  <CalcNumberInput min={0} fallback={7} value={sweaterWastePct} onChangeNumber={setSweaterWastePct} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">প্রতি কোণের ওজন (KG)</label>
                  <CalcNumberInput min={0.2} fallback={1.2} value={sweaterConeKg} onChangeNumber={setSweaterConeKg} className={inputCls} />
                </div>
              </div>
              <div className="flex justify-end">
                <button type="submit" className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>ওকে · সোয়েটার সুতা ও কোণ বের করুন (OK)</span>
                </button>
              </div>
            </form>

            <div
              ref={resSweaterRef}
              className={`bg-slate-900 text-white p-4 rounded-2xl grid grid-cols-1 sm:grid-cols-3 gap-4 transition-all duration-300 ${
                flashKey === 'sweater-calc' ? 'ring-4 ring-emerald-400' : ''
              }`}
            >
              <div>
                <span className="text-[11px] text-slate-400 block">মোট প্রয়োজনীয় সুতা (+{sweaterWastePct}% ওয়েস্টেজ)</span>
                <strong className="text-2xl font-mono text-amber-300">{sweaterTotalYarnKg.toFixed(1)} KG</strong>
              </div>
              <div className="sm:border-l border-slate-800 sm:pl-4">
                <span className="text-[11px] text-slate-400 block">প্রয়োজনীয় কোণ ({sweaterConeKg} KG/কোণ)</span>
                <strong className="text-2xl font-mono text-emerald-400">{sweaterConesNeeded} কোণ</strong>
              </div>
              <div className="sm:border-l border-slate-800 sm:pl-4">
                <span className="text-[11px] text-slate-400 block">প্রতি ডজনে সুতা</span>
                <strong className="text-xl font-mono text-cyan-300">
                  {((sweaterWeightG * 12) / 1000 * (1 + sweaterWastePct / 100)).toFixed(2)} KG/Dz
                </strong>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          6. COMMERCIAL: BACK-TO-BACK L/C & AIR FREIGHT CHARGEABLE WEIGHT
      ====================================================================== */}
      {dept === 'commercial' && (
        <div className="space-y-6">
          {/* 6A: Back-to-Back L/C & Value Addition */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <h4 className="text-base font-extrabold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
              ১৪. কমার্শিয়াল ব্যাক-টু-ব্যাক (B2B L/C) ও লোকাল ভ্যালু এডিশন % হিসাব
            </h4>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                triggerOk('b2b-lc', resB2bLcRef);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">মাস্টার এক্সপোর্ট L/C ($)</label>
                  <CalcNumberInput min={1} fallback={50000} value={masterLcUsd} onChangeNumber={setMasterLcUsd} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">বায়িং কমিশন %</label>
                  <CalcNumberInput min={0} fallback={3} value={buyingCommPct} onChangeNumber={setBuyingCommPct} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">বিদেশি ফ্রেইট/ইনস্যুরেন্স ($)</label>
                  <CalcNumberInput min={0} fallback={1500} value={freightInsUsd} onChangeNumber={setFreightInsUsd} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">ইমপোর্ট/কাঁচামাল ব্যয় ($)</label>
                  <CalcNumberInput min={0} fallback={28000} value={b2bImportRawUsd} onChangeNumber={setB2bImportRawUsd} className={inputCls} />
                </div>
              </div>
              <div className="flex justify-end">
                <button type="submit" className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>ওকে · Net FOB, B2B সীমা ও ভ্যালু এডিশন বের করুন (OK)</span>
                </button>
              </div>
            </form>

            <div
              ref={resB2bLcRef}
              className={`bg-slate-900 text-white p-5 rounded-2xl grid grid-cols-1 sm:grid-cols-3 gap-4 transition-all duration-300 ${
                flashKey === 'b2b-lc' ? 'ring-4 ring-emerald-400' : ''
              }`}
            >
              <div>
                <span className="text-[11px] text-slate-400 block">নিট FOB মূল্য (Net FOB)</span>
                <strong className="text-2xl font-mono text-white">${netFobUsd.toLocaleString(undefined, { maximumFractionDigits: 0 })}</strong>
                <span className="text-[10px] text-slate-400 block">কমিশন: -${buyingCommUsd.toFixed(0)}</span>
              </div>
              <div className="sm:border-l border-slate-800 sm:pl-4">
                <span className="text-[11px] text-slate-400 block">B2B L/C সর্বোচ্চ সীমা (~৭০%)</span>
                <strong className="text-2xl font-mono text-amber-300">${maxB2bEntitlementUsd.toLocaleString(undefined, { maximumFractionDigits: 0 })}</strong>
              </div>
              <div className="sm:border-l border-slate-800 sm:pl-4">
                <span className="text-[11px] text-slate-400 block">দেশীয় ভ্যালু এডিশন %</span>
                <strong className={`text-2xl font-mono ${valueAdditionPct >= 25 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {valueAdditionPct.toFixed(1)}% (${valueAdditionUsd.toLocaleString(undefined, { maximumFractionDigits: 0 })})
                </strong>
                <span className="text-[10px] text-slate-400 block">বাংলাদেশ ব্যাংক স্ট্যান্ডার্ড: সাধারণত ≥ ২৫–৩০%</span>
              </div>
            </div>
          </div>

          {/* 6B: Air Shipment Chargeable Weight */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <h4 className="text-base font-extrabold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
              ১৫. এয়ার শিপমেন্ট ভলিউমেট্রিক ও চার্জেবল ওজন ও কার্গো ভাড়া (Air Freight Weight)
            </h4>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                triggerOk('air-freight', resAirFreightRef);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-xs">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">কার্টন দৈর্ঘ্য (cm)</label>
                  <CalcNumberInput min={1} fallback={60} value={airLenCm} onChangeNumber={setAirLenCm} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">কার্টন প্রস্থ (cm)</label>
                  <CalcNumberInput min={1} fallback={40} value={airWidCm} onChangeNumber={setAirWidCm} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">কার্টন উচ্চতা (cm)</label>
                  <CalcNumberInput min={1} fallback={35} value={airHtCm} onChangeNumber={setAirHtCm} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">গ্রস ওজন/কার্টন (KG)</label>
                  <CalcNumberInput min={0.5} fallback={12} value={airGrossKgPerCtn} onChangeNumber={setAirGrossKgPerCtn} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">কার্টন সংখ্যা</label>
                  <CalcNumberInput min={1} fallback={40} value={airTotalCartons} onChangeNumber={setAirTotalCartons} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">এয়ার রেট ($/KG)</label>
                  <CalcNumberInput min={0.1} fallback={3.8} value={airRateUsdPerKg} onChangeNumber={setAirRateUsdPerKg} className={inputCls} />
                </div>
              </div>
              <div className="flex justify-end">
                <button type="submit" className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>ওকে · এয়ার চার্জেবল ওজন ও ভাড়া বের করুন (OK)</span>
                </button>
              </div>
            </form>

            <div
              ref={resAirFreightRef}
              className={`bg-indigo-950 text-white p-5 rounded-2xl grid grid-cols-1 sm:grid-cols-3 gap-4 transition-all duration-300 ${
                flashKey === 'air-freight' ? 'ring-4 ring-emerald-400' : ''
              }`}
            >
              <div>
                <span className="text-[11px] text-indigo-300 block">প্রকৃত ওজন বনাম ভলিউম ওজন (L×W×H÷6000)</span>
                <strong className="text-sm font-mono text-white block mt-1">
                  Gross: {totalGrossWeightKg.toFixed(1)} KG | Vol: {totalVolWeightKg.toFixed(1)} KG
                </strong>
              </div>
              <div className="sm:border-l border-indigo-800 sm:pl-4">
                <span className="text-[11px] text-indigo-300 block">চার্জেবল ওজন (যেটি বেশি)</span>
                <strong className="text-2xl font-mono text-amber-300">{airChargeableKg.toFixed(1)} KG</strong>
              </div>
              <div className="sm:border-l border-indigo-800 sm:pl-4">
                <span className="text-[11px] text-indigo-300 block">আনুমানিক এয়ার কার্গো ভাড়া</span>
                <strong className="text-2xl font-mono text-emerald-400">
                  ${totalAirFreightUsd.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </strong>
                <span className="text-[11px] text-indigo-200 block font-mono">
                  ≈ ৳{(totalAirFreightUsd * ieUsdRate).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </span>
              </div>
            </div>
          </div>

          {/* 6C: Carton Net/Gross Weight & Bangladesh Cash Incentive */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <h4 className="text-base font-extrabold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
              ১৮ ও ১৯. কার্টন নেট-গ্রস ওজন (Packing List) ও এক্সপোর্ট নগদ সহায়তা (Cash Incentive)
            </h4>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                triggerOk('wt-incentive', resWeightIncentiveRef);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 text-xs">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">১ পিস পোশাক (গ্রাম)</label>
                  <CalcNumberInput min={10} fallback={210} value={pcWeightGram} onChangeNumber={setPcWeightGram} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">পিস/কার্টন</label>
                  <CalcNumberInput min={1} fallback={24} value={ctnPackPcs} onChangeNumber={setCtnPackPcs} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">খালি কার্টন (KG)</label>
                  <CalcNumberInput min={0.1} fallback={1.15} value={emptyCtnKg} onChangeNumber={setEmptyCtnKg} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">পলি-ট্যাগ (গ্রাম/পিস)</label>
                  <CalcNumberInput min={0} fallback={18} value={polyTagGramPerPc} onChangeNumber={setPolyTagGramPerPc} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-indigo-700 dark:text-indigo-300 block mb-1">এক্সপোর্ট বিল ($)</label>
                  <CalcNumberInput min={100} fallback={45000} value={incentiveInvoiceUsd} onChangeNumber={setIncentiveInvoiceUsd} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-indigo-700 dark:text-indigo-300 block mb-1">নগদ সহায়তা %</label>
                  <CalcNumberInput min={0} fallback={4} value={cashIncentivePct} onChangeNumber={setCashIncentivePct} className={inputCls} />
                </div>
                <div>
                  <label className="font-bold text-indigo-700 dark:text-indigo-300 block mb-1">ব্যাংক চার্জ/AIT %</label>
                  <CalcNumberInput min={0} fallback={0.5} value={bankChargePct} onChangeNumber={setBankChargePct} className={inputCls} />
                </div>
              </div>
              <div className="flex justify-end">
                <button type="submit" className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>ওকে · কার্টন ওজন ও ইনসেনটিভ বের করুন (OK)</span>
                </button>
              </div>
            </form>

            <div
              ref={resWeightIncentiveRef}
              className={`bg-slate-900 text-white p-5 rounded-2xl grid grid-cols-1 sm:grid-cols-3 gap-4 transition-all duration-300 ${
                flashKey === 'wt-incentive' ? 'ring-4 ring-emerald-400' : ''
              }`}
            >
              <div>
                <span className="text-[11px] text-slate-400 block">প্রতি কার্টনের Net ও Gross ওজন</span>
                <strong className="text-lg font-mono text-amber-300 block">Net: {netWtPerCtnKg.toFixed(2)} KG</strong>
                <strong className="text-lg font-mono text-white block">Gross: {grossWtPerCtnKg.toFixed(2)} KG</strong>
              </div>
              <div className="sm:border-l border-slate-800 sm:pl-4">
                <span className="text-[11px] text-slate-400 block">মোট {airTotalCartons} কার্টনে প্যাকিং লিস্ট</span>
                <strong className="text-sm font-mono text-cyan-300 block mt-1">
                  Net: {(netWtPerCtnKg * airTotalCartons).toFixed(1)} KG
                </strong>
                <strong className="text-sm font-mono text-white block">
                  Gross: {(grossWtPerCtnKg * airTotalCartons).toFixed(1)} KG
                </strong>
              </div>
              <div className="sm:border-l border-slate-800 sm:pl-4">
                <span className="text-[11px] text-slate-400 block">সরকারি নগদ সহায়তা ({cashIncentivePct}%)</span>
                <strong className="text-2xl font-mono text-emerald-400">
                  ৳{Math.round(incentiveNetBdt).toLocaleString()}
                </strong>
                <span className="text-[10px] text-slate-400 block font-mono">(${incentiveGrossUsd.toFixed(0)} gross)</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
