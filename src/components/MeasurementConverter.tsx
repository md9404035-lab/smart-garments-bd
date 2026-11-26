import React, { useEffect, useRef, useState } from 'react';
import { TAPE_FRACTIONS, TapeFraction } from '../data/tapeFractions';
import {
  BUTTON_LIGNE_DATA,
  ButtonLigneItem,
  SEWING_THREAD_RATIOS,
  GARMENT_THREAD_BENCHMARKS,
  THREAD_COUNT_SPECS,
} from '../data/garmentCalculators';
import { Language } from '../utils/translations';
import { parseBnNumber, sanitizeNumericInput } from '../utils/numberInput';
import { FabricConsumptionCalculator } from './FabricConsumptionCalculator';
import { AllGarmentsCalculators } from './AllGarmentsCalculators';
import {
  Ruler,
  Calculator,
  Info,
  ArrowRightLeft,
  Check,
  CheckCircle2,
  Copy,
  Scissors,
  CircleDot,
  Layers,
  Scale,
  Package,
  DollarSign,
  TrendingUp,
  Grid3x3,
  Banknote,
  Search,
} from 'lucide-react';

interface BnNumberInputProps {
  value: number;
  onChangeNumber: (val: number) => void;
  min?: number;
  fallback?: number;
  className?: string;
  placeholder?: string;
}

const BnNumberInput: React.FC<BnNumberInputProps> = ({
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

type CalculatorSection =
  | 'thread'
  | 'fabric'
  | 'button'
  | 'costing'
  | 'all-rmg'
  | 'salary'
  | 'tape';

interface MeasurementConverterProps {
  lang: Language;
}

const THREAD_BULK_TIERS = [1, 12, 100, 500, 1000, 5000, 10000];

export const MeasurementConverter: React.FC<MeasurementConverterProps> = ({ lang }) => {
  const [activeTab, setActiveTab] = useState<CalculatorSection>('thread');
  const [flashKey, setFlashKey] = useState<string | null>(null);
  const threadResultRef = useRef<HTMLDivElement | null>(null);
  const seamResultRef = useRef<HTMLDivElement | null>(null);
  const knitKgResultRef = useRef<HTMLDivElement | null>(null);
  const ligneResultRef = useRef<HTMLDivElement | null>(null);
  const trimsResultRef = useRef<HTMLDivElement | null>(null);
  const costingResultRef = useRef<HTMLDivElement | null>(null);
  const smvResultRef = useRef<HTMLDivElement | null>(null);
  const effResultRef = useRef<HTMLDivElement | null>(null);
  const cbmResultRef = useRef<HTMLDivElement | null>(null);
  const salaryResultRef = useRef<HTMLDivElement | null>(null);
  const spiResultRef = useRef<HTMLDivElement | null>(null);
  const [calcSearch, setCalcSearch] = useState<string>('');

  const triggerCalcResult = (key: string, ref?: React.RefObject<HTMLDivElement | null>) => {
    setFlashKey(key);
    setTimeout(() => setFlashKey((prev) => (prev === key ? null : prev)), 2200);
    if (ref?.current) {
      ref.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  // Tape fractions
  const [selectedFraction, setSelectedFraction] = useState<TapeFraction>(TAPE_FRACTIONS[5]);
  const [customInch, setCustomInch] = useState<string>('21.5');
  const [customCm, setCustomCm] = useState<string>('54.61');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Button & Complete Trims Booking
  const [customLigne, setCustomLigne] = useState<string>('18');
  const [selectedLigneItem, setSelectedLigneItem] = useState<ButtonLigneItem>(BUTTON_LIGNE_DATA[2]);
  const [buttonGarmentQty, setButtonGarmentQty] = useState<number>(500);
  const [buttonsPerGarment, setButtonsPerGarment] = useState<number>(3);
  const [spareButtonsPerGarment, setSpareButtonsPerGarment] = useState<number>(1);
  const [buttonWastagePct, setButtonWastagePct] = useState<number>(5);
  const [zippersPerGarment, setZippersPerGarment] = useState<number>(1);
  const [pcsPerCarton, setPcsPerCarton] = useState<number>(24);

  // Thread Consumption
  const [selectedGarmentIdx, setSelectedGarmentIdx] = useState<number>(0);
  const [orderQuantity, setOrderQuantity] = useState<number>(500);
  const [quantityUnit, setQuantityUnit] = useState<'pcs' | 'dz'>('pcs');
  const [coneMeters, setConeMeters] = useState<number>(5000);
  const [threadExtraCutPct, setThreadExtraCutPct] = useState<number>(3);

  // Custom Seam-by-Seam Thread Length Calculator (in cm)
  const [seamSnlsCm, setSeamSnlsCm] = useState<number>(120);
  const [seamOverlock4Cm, setSeamOverlock4Cm] = useState<number>(260);
  const [seamSafety5Cm, setSeamSafety5Cm] = useState<number>(0);
  const [seamFlatlockCm, setSeamFlatlockCm] = useState<number>(110);
  const [seamChainCm, setSeamChainCm] = useState<number>(0);
  const [customSeamWastePct, setCustomSeamWastePct] = useState<number>(12);

  // Standard of SPI, Needle Gauge & Seam Run Time Calculator
  const [spiValue, setSpiValue] = useState<number>(12);
  const [seamLengthCmSpi, setSeamLengthCmSpi] = useState<number>(75);
  const [machineRpm, setMachineRpm] = useState<number>(4200);
  const [spiFabricGsm, setSpiFabricGsm] = useState<number>(180);

  // Knit KG/Dz Formula
  const [bodyLengthCm, setBodyLengthCm] = useState<string>('72');
  const [sleeveLengthCm, setSleeveLengthCm] = useState<string>('23');
  const [halfChestCm, setHalfChestCm] = useState<string>('52');
  const [fabricGsm, setFabricGsm] = useState<string>('180');
  const [wastagePercent, setWastagePercent] = useState<string>('10');
  const [seamAllowanceCm, setSeamAllowanceCm] = useState<string>('4');

  // GSM <-> Oz + °C <-> °F + Yards <-> Meter + KG <-> Lbs
  const [inputGsm, setInputGsm] = useState<string>('180');
  const [inputOz, setInputOz] = useState<string>('5.31');
  const [inputCelsius, setInputCelsius] = useState<string>('160');
  const [inputFahrenheit, setInputFahrenheit] = useState<string>('320');
  const [inputYardsConv, setInputYardsConv] = useState<string>('100');
  const [inputMetersConv, setInputMetersConv] = useState<string>('91.44');
  const [inputKgConv, setInputKgConv] = useState<string>('25');
  const [inputLbsConv, setInputLbsConv] = useState<string>('55.12');

  // Salary, Overtime (OT), Attendance Bonus, Night/Tiffin, Sampleman Grade-2 & Reverse Check (BLA 2006)
  const [salGross, setSalGross] = useState<number>(16700);
  const [salReceivedTotal, setSalReceivedTotal] = useState<number>(27574);
  const [salOtHours, setSalOtHours] = useState<number>(111);
  const [salAttendBonus, setSalAttendBonus] = useState<number>(750);
  const [salNightTiffinBonus, setSalNightTiffinBonus] = useState<number>(0);
  const [salAbsentDays, setSalAbsentDays] = useState<number>(0);
  const [salPresentDaysYear, setSalPresentDaysYear] = useState<number>(288);
  const [salServiceYears, setSalServiceYears] = useState<number>(5);

  // Costing & SMV Production Target
  const [costOrderQty, setCostOrderQty] = useState<number>(1000);
  const [fabricCostPerPcBdt, setFabricCostPerPcBdt] = useState<number>(165);
  const [trimsThreadCostPerPcBdt, setTrimsThreadCostPerPcBdt] = useState<number>(35);
  const [printWashCostPerPcBdt, setPrintWashCostPerPcBdt] = useState<number>(25);
  const [cmCostPerPcBdt, setCmCostPerPcBdt] = useState<number>(75);
  const [profitMarginPct, setProfitMarginPct] = useState<number>(12);
  const [usdRate, setUsdRate] = useState<number>(120);

  const [smvMinutes, setSmvMinutes] = useState<number>(9.5);
  const [lineOperators, setLineOperators] = useState<number>(28);
  const [efficiencyPct, setEfficiencyPct] = useState<number>(65);
  const [hoursPerDay, setHoursPerDay] = useState<number>(8);

  // Interactive Line Efficiency %, DHU % & Export Carton CBM / Container Load
  const [effProducedPcs, setEffProducedPcs] = useState<number>(920);
  const [effLineManpower, setEffLineManpower] = useState<number>(28);
  const [effWorkMinutes, setEffWorkMinutes] = useState<number>(480);
  const [effSmvInput, setEffSmvInput] = useState<number>(9.5);
  const [dhuCheckedPcs, setDhuCheckedPcs] = useState<number>(400);
  const [dhuDefectsFound, setDhuDefectsFound] = useState<number>(8);

  const [cartonLenCm, setCartonLenCm] = useState<number>(60);
  const [cartonWidCm, setCartonWidCm] = useState<number>(40);
  const [cartonHeightCm, setCartonHeightCm] = useState<number>(30);
  const [shipmentCartons, setShipmentCartons] = useState<number>(250);

  // Converters
  const handleInchChange = (val: string) => {
    const cleaned = sanitizeNumericInput(val);
    setCustomInch(cleaned);
    if (!cleaned || cleaned === '.') {
      setCustomCm('');
      return;
    }
    const num = parseBnNumber(cleaned, NaN, 0);
    setCustomCm(Number.isFinite(num) ? (num * 2.54).toFixed(2) : '');
  };

  const handleCmChange = (val: string) => {
    const cleaned = sanitizeNumericInput(val);
    setCustomCm(cleaned);
    if (!cleaned || cleaned === '.') {
      setCustomInch('');
      return;
    }
    const num = parseBnNumber(cleaned, NaN, 0);
    setCustomInch(Number.isFinite(num) ? (num / 2.54).toFixed(3) : '');
  };

  const handleLigneInputChange = (val: string) => {
    const cleaned = sanitizeNumericInput(val);
    setCustomLigne(cleaned);
    const l = parseBnNumber(cleaned, NaN, 1);
    if (Number.isFinite(l) && cleaned !== '' && cleaned !== '.') {
      const found = BUTTON_LIGNE_DATA.find((b) => b.ligne === Math.round(l));
      if (found) {
        setSelectedLigneItem(found);
      } else {
        setSelectedLigneItem({
          ligne: l,
          mm: parseFloat((l * 0.635).toFixed(2)),
          inches: (l * 0.025).toFixed(3) + '"',
          bnPlacement: 'কাস্টম সাইজের বোতাম',
          enPlacement: 'Custom size button',
          buttonType: 'Custom Ligne Button',
          standardHoles: 4,
        });
      }
    }
  };

  const handleGsmChange = (val: string) => {
    const cleaned = sanitizeNumericInput(val);
    setInputGsm(cleaned);
    if (!cleaned || cleaned === '.') {
      setInputOz('');
      return;
    }
    const num = parseBnNumber(cleaned, NaN, 0);
    setInputOz(Number.isFinite(num) ? (num / 33.906).toFixed(2) : '');
  };

  const handleOzChange = (val: string) => {
    const cleaned = sanitizeNumericInput(val);
    setInputOz(cleaned);
    if (!cleaned || cleaned === '.') {
      setInputGsm('');
      return;
    }
    const num = parseBnNumber(cleaned, NaN, 0);
    setInputGsm(Number.isFinite(num) ? (num * 33.906).toFixed(1) : '');
  };

  const handleCelsiusChange = (val: string) => {
    const cleaned = sanitizeNumericInput(val);
    setInputCelsius(cleaned);
    if (!cleaned || cleaned === '.') {
      setInputFahrenheit('');
      return;
    }
    const num = parseBnNumber(cleaned, NaN, -100);
    setInputFahrenheit(Number.isFinite(num) ? ((num * 9) / 5 + 32).toFixed(1) : '');
  };

  const handleFahrenheitChange = (val: string) => {
    const cleaned = sanitizeNumericInput(val);
    setInputFahrenheit(cleaned);
    if (!cleaned || cleaned === '.') {
      setInputCelsius('');
      return;
    }
    const num = parseBnNumber(cleaned, NaN, -200);
    setInputCelsius(Number.isFinite(num) ? (((num - 32) * 5) / 9).toFixed(1) : '');
  };

  const handleYardsConvChange = (val: string) => {
    const cleaned = sanitizeNumericInput(val);
    setInputYardsConv(cleaned);
    if (!cleaned || cleaned === '.') {
      setInputMetersConv('');
      return;
    }
    const num = parseBnNumber(cleaned, NaN, 0);
    setInputMetersConv(Number.isFinite(num) ? (num * 0.9144).toFixed(2) : '');
  };

  const handleMetersConvChange = (val: string) => {
    const cleaned = sanitizeNumericInput(val);
    setInputMetersConv(cleaned);
    if (!cleaned || cleaned === '.') {
      setInputYardsConv('');
      return;
    }
    const num = parseBnNumber(cleaned, NaN, 0);
    setInputYardsConv(Number.isFinite(num) ? (num / 0.9144).toFixed(2) : '');
  };

  const handleKgConvChange = (val: string) => {
    const cleaned = sanitizeNumericInput(val);
    setInputKgConv(cleaned);
    if (!cleaned || cleaned === '.') {
      setInputLbsConv('');
      return;
    }
    const num = parseBnNumber(cleaned, NaN, 0);
    setInputLbsConv(Number.isFinite(num) ? (num * 2.20462).toFixed(2) : '');
  };

  const handleLbsConvChange = (val: string) => {
    const cleaned = sanitizeNumericInput(val);
    setInputLbsConv(cleaned);
    if (!cleaned || cleaned === '.') {
      setInputKgConv('');
      return;
    }
    const num = parseBnNumber(cleaned, NaN, 0);
    setInputKgConv(Number.isFinite(num) ? (num / 2.20462).toFixed(2) : '');
  };

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  // Button & Trims Math
  const totalButtonPiecesNet = buttonGarmentQty * (buttonsPerGarment + spareButtonsPerGarment);
  const totalButtonPiecesGross = Math.ceil(totalButtonPiecesNet * (1 + buttonWastagePct / 100));
  const buttonGrossCount = totalButtonPiecesGross / 144;
  const buttonGreatGrossCount = totalButtonPiecesGross / 1728;
  const totalZippersNeeded = Math.ceil(buttonGarmentQty * zippersPerGarment * 1.03);
  const totalLabelsNeeded = Math.ceil(buttonGarmentQty * 1.05);
  const totalPolybagsNeeded = Math.ceil(buttonGarmentQty * 1.03);
  const totalCartonsNeeded = Math.ceil((buttonGarmentQty / Math.max(1, pcsPerCarton)) * 1.02);

  // Thread Math
  const currentGarment = GARMENT_THREAD_BENCHMARKS[selectedGarmentIdx] || GARMENT_THREAD_BENCHMARKS[0];
  const totalPieces = quantityUnit === 'dz' ? orderQuantity * 12 : orderQuantity;
  const effectiveThreadPcs = totalPieces * (1 + threadExtraCutPct / 100);
  const metersPerPieceWithWaste =
    currentGarment.averageMetersPerGarment * (1 + currentGarment.wastePercentage / 100);
  const totalThreadMeters = Math.round(effectiveThreadPcs * metersPerPieceWithWaste);
  const totalThreadYards = Math.round(totalThreadMeters * 1.09361);
  const totalConesNeeded = Math.ceil(totalThreadMeters / coneMeters);
  const needleThreadMeters = Math.round(totalThreadMeters * (currentGarment.needleMetersSharePct / 100));
  const looperThreadMeters = totalThreadMeters - needleThreadMeters;
  const needleConesNeeded = Math.ceil(needleThreadMeters / coneMeters);
  const looperConesNeeded = Math.ceil(looperThreadMeters / coneMeters);

  // Custom Seam-by-Seam Math
  const customSeamMetersNet =
    (seamSnlsCm * 2.7 +
      seamOverlock4Cm * 15.5 +
      seamSafety5Cm * 19.0 +
      seamFlatlockCm * 18.0 +
      seamChainCm * 4.8) /
    100;
  const customSeamMetersPerPc = customSeamMetersNet * (1 + customSeamWastePct / 100);
  const customSeamTotalMeters = Math.round(customSeamMetersPerPc * effectiveThreadPcs);
  const customSeamTotalCones = Math.ceil(customSeamTotalMeters / coneMeters);

  // Knit KG/Dozen Math
  const numBL = parseBnNumber(bodyLengthCm, 0, 0);
  const numSL = parseBnNumber(sleeveLengthCm, 0, 0);
  const numHC = parseBnNumber(halfChestCm, 0, 0);
  const numGSM = parseBnNumber(fabricGsm, 0, 0);
  const numWaste = parseBnNumber(wastagePercent, 0, 0);
  const numAllowance = parseBnNumber(seamAllowanceCm, 0, 0);
  const areaSqmPerPiece = ((numBL + numSL + numAllowance) * ((numHC + numAllowance) * 2)) / 10000;
  const gramsPerPiece = areaSqmPerPiece * numGSM;
  const kgPerDozenNet = (gramsPerPiece * 12) / 1000;
  const kgPerDozenGross = parseFloat((kgPerDozenNet * (1 + numWaste / 100)).toFixed(2));
  const kgPerPieceGross = parseFloat((kgPerDozenGross / 12).toFixed(3));

  // Costing & SMV Math
  const baseCostPerPcBdt =
    fabricCostPerPcBdt + trimsThreadCostPerPcBdt + printWashCostPerPcBdt + cmCostPerPcBdt;
  const fobPricePerPcBdt = baseCostPerPcBdt * (1 + profitMarginPct / 100);
  const fobPricePerDozenBdt = fobPricePerPcBdt * 12;
  const fobPricePerPcUsd = usdRate > 0 ? fobPricePerPcBdt / usdRate : 0;
  const fobPricePerDozenUsd = fobPricePerPcUsd * 12;
  const totalOrderValueBdt = fobPricePerPcBdt * costOrderQty;
  const totalOrderValueUsd = fobPricePerPcUsd * costOrderQty;

  const hourlyTargetPcs =
    smvMinutes > 0 ? Math.round(((lineOperators * 60) / smvMinutes) * (efficiencyPct / 100)) : 0;
  const dailyTargetPcs = Math.round(hourlyTargetPcs * hoursPerDay);
  const daysToFinishOrder = dailyTargetPcs > 0 ? Math.ceil(costOrderQty / dailyTargetPcs) : 0;

  // Line Efficiency %, DHU % & CBM / Container Fit Math
  const actualEfficiencyPct =
    effLineManpower > 0 && effWorkMinutes > 0
      ? ((effProducedPcs * effSmvInput) / (effLineManpower * effWorkMinutes)) * 100
      : 0;
  const actualDhuPct = dhuCheckedPcs > 0 ? (dhuDefectsFound / dhuCheckedPcs) * 100 : 0;

  const cbmPerCarton = (cartonLenCm * cartonWidCm * cartonHeightCm) / 1000000;
  const totalShipmentCbm = cbmPerCarton * shipmentCartons;
  const maxCartons20Ft = cbmPerCarton > 0 ? Math.floor(28 / cbmPerCarton) : 0;
  const maxCartons40Ft = cbmPerCarton > 0 ? Math.floor(58 / cbmPerCarton) : 0;
  const maxCartons40Hq = cbmPerCarton > 0 ? Math.floor(68 / cbmPerCarton) : 0;

  // Standard of SPI & Needle Math
  const stitchLengthMm = spiValue > 0 ? 25.4 / spiValue : 0;
  const stitchesPerCm = spiValue / 2.54;
  const totalSeamStitches = (seamLengthCmSpi / 2.54) * spiValue;
  const seamCycleSec = machineRpm > 0 ? totalSeamStitches / (machineRpm / 60) : 0;
  const recommendedNeedleSpec =
    spiFabricGsm < 110
      ? 'Nm 70 / Singer #10 (জর্জেট/হালকা)'
      : spiFabricGsm <= 170
      ? 'Nm 75–80 / Singer #11–12 (টি-শার্ট/পপলিন)'
      : spiFabricGsm <= 240
      ? 'Nm 90 / Singer #14 (পোলো/পিকে/ডাবল জার্সি)'
      : spiFabricGsm <= 340
      ? 'Nm 100 / Singer #16 (ফ্লিস/হালকা ডেনিম)'
      : 'Nm 110–120 / Singer #18–19 (হেভি ডেনিম/ক্যানভাস)';

  // BLA Salary, OT, Sampleman Grade-2 & Reverse Check Math
  const salBasic = salGross > 2450 ? (salGross - 2450) / 1.5 : salGross;
  const salHouseRent = salGross > 2450 ? salBasic * 0.5 : 0;
  const salFixedAllowance = salGross > 2450 ? 2450 : 0;
  const salOtRateHr = salBasic > 0 ? salBasic / 104 : 0;
  const salTotalOt = salOtRateHr * salOtHours;
  const salAbsentCut = (salBasic / 30) * salAbsentDays;
  const salNetPayable = Math.max(
    0,
    salGross + salTotalOt + salAttendBonus + salNightTiffinBonus - salAbsentCut
  );
  const salReverseExtraCash = salReceivedTotal - salGross;
  const salReverseOtCashAfterBonus = Math.max(
    0,
    salReverseExtraCash - salAttendBonus - salNightTiffinBonus
  );
  const salReverseTotalOtHrs = salOtRateHr > 0 && salReverseExtraCash > 0 ? salReverseExtraCash / salOtRateHr : 0;
  const salReverseOtHrsAfterBonus =
    salOtRateHr > 0 ? salReverseOtCashAfterBonus / salOtRateHr : 0;
  const salPerDayAverage = salReceivedTotal > 0 ? salReceivedTotal / 30 : 0;
  const salNextYearGross = Math.round(salBasic * 1.05 * 1.5 + salFixedAllowance);
  const salEarnedLeaveCash = (salPresentDaysYear / 18) * (salGross / 30);
  const salServiceDaysPerYr = salServiceYears >= 10 ? 30 : salServiceYears >= 5 ? 14 : 0;
  const salServiceBenefit = Math.floor(salServiceYears) * salServiceDaysPerYr * (salBasic / 30);

  const quickCalcShortcuts: {
    labelBn: string;
    labelEn: string;
    keywords: string;
    tab: CalculatorSection;
  }[] = [
    { labelBn: 'সুতা ও কোণ', labelEn: 'Thread & Cones', keywords: 'thread স্যুইং সুতা cone seam', tab: 'thread' },
    { labelBn: 'SPI, নিডেল ও মেটাল মান', labelEn: 'SPI, Needle & Metal Spec', keywords: 'spi stitch needle metal gauge sbi স্টিচ নিডেল মেটাল', tab: 'thread' },
    { labelBn: 'কাপড় (গজ/কেজি/রোল)', labelEn: 'Fabric Bulk', keywords: 'fabric কাপড় গজ কেজি রোল gsm', tab: 'fabric' },
    { labelBn: 'বাটন, জিপার, লেবেল', labelEn: 'Buttons & Trims', keywords: 'button ligne zipper label polybag বাটন জিপার', tab: 'button' },
    { labelBn: 'FOB কস্টিং ও CM', labelEn: 'FOB Costing', keywords: 'fob costing cm কস্টিং ডলার', tab: 'costing' },
    { labelBn: 'SMV, লাইন এফিশিয়েন্সি ও DHU', labelEn: 'SMV, Eff & DHU', keywords: 'smv efficiency dhu target লাইন টার্গেট', tab: 'costing' },
    { labelBn: 'কার্টন CBM ও কনটেইনার', labelEn: 'Carton CBM', keywords: 'cbm container 20ft 40ft কার্টন কনটেইনার', tab: 'costing' },
    { labelBn: 'মার্কার, লে-প্ল্যান ও বান্ডেল', labelEn: 'Marker & Bundle', keywords: 'marker lay ply bundle ratio মার্কার বান্ডেল রেশিও', tab: 'all-rmg' },
    { labelBn: 'ওভেন EPI/PPI ও নিটিং', labelEn: 'Woven & Knitting', keywords: 'woven epi ppi tex denier knitting bias ওভেন নিটিং বায়াস', tab: 'all-rmg' },
    { labelBn: 'AQL, ৪-পয়েন্ট ও শ্রিঙ্কেজ', labelEn: 'AQL & 4-Point', keywords: 'aql 4-point rft shrinkage কোয়ালিটি শ্রিঙ্কেজ', tab: 'all-rmg' },
    { labelBn: 'ওয়াশ, এমব্রয়ডারি ও সোয়েটার', labelEn: 'Wash, Emb & Sweater', keywords: 'wash chemical embroidery print sweater ওয়াশ প্রিন্ট সোয়েটার', tab: 'all-rmg' },
    { labelBn: 'B2B L/C, এয়ার ফ্রেইট ও ইনসেনটিভ', labelEn: 'L/C, Air & Incentive', keywords: 'lc b2b air freight weight incentive এলসি ফ্রেইট ওজন', tab: 'all-rmg' },
    { labelBn: 'স্যাম্পল গ্রেড-২ বেতন, OT ও ছুটি', labelEn: 'Sample Grade-2 Salary & OT', keywords: 'salary ot overtime bonus leave gratuity sample grade 2 বেতন ওভারটাইম স্যাম্পল ১৬৭০০ ২৭৫৭৪', tab: 'salary' },
    { labelBn: 'ফিতা, GSM/Oz, °C/°F ও KG/Lbs', labelEn: 'Tape, °C/°F & Units', keywords: 'tape inch cm gsm oz celsius fahrenheit yards kg lbs ফিতা তাপমাত্রা', tab: 'tape' },
  ];

  const filteredShortcuts = calcSearch.trim()
    ? quickCalcShortcuts.filter((s) =>
        `${s.labelBn} ${s.labelEn} ${s.keywords}`.toLowerCase().includes(calcSearch.trim().toLowerCase())
      )
    : quickCalcShortcuts;

  const navItems: {
    id: CalculatorSection;
    bn: string;
    en: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'thread',
      bn: 'সুতার হিসাব',
      en: 'Thread',
      icon: <Scissors className="w-3.5 h-3.5 text-emerald-500" />,
    },
    {
      id: 'fabric',
      bn: 'কাপড় (গজ/কেজি)',
      en: 'Fabric Bulk',
      icon: <Layers className="w-3.5 h-3.5 text-blue-500" />,
    },
    {
      id: 'button',
      bn: 'বাটন ও ট্রিমস',
      en: 'Trims & Carton',
      icon: <CircleDot className="w-3.5 h-3.5 text-amber-500" />,
    },
    {
      id: 'costing',
      bn: 'FOB, SMV ও CBM',
      en: 'FOB, SMV & CBM',
      icon: <DollarSign className="w-3.5 h-3.5 text-rose-500" />,
    },
    {
      id: 'all-rmg',
      bn: 'সব ডিপার্টমেন্ট (১৯)',
      en: '19 RMG Tools',
      icon: <Grid3x3 className="w-3.5 h-3.5 text-cyan-500" />,
    },
    {
      id: 'salary',
      bn: 'বেতন, OT ও ছুটি',
      en: 'Salary & OT',
      icon: <Banknote className="w-3.5 h-3.5 text-emerald-500" />,
    },
    {
      id: 'tape',
      bn: 'ফিতা, °C ও ইউনিট',
      en: 'Tape & Units',
      icon: <Ruler className="w-3.5 h-3.5 text-amber-500" />,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Master Single-Icon All-in-One Calculator Header + Instant Finder */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-5 rounded-2xl border border-indigo-800/60 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-md">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base sm:text-xl font-black tracking-tight text-white">
                {lang === 'bn'
                  ? 'সব-ইন-ওয়ান গার্মেন্টস ক্যালকুলেটর হাব (২৮+ হিসাব)'
                  : 'All-in-One Garments Calculator Hub (28+ Formulas)'}
              </h2>
              <p className="text-xs text-indigo-200">
                {lang === 'bn'
                  ? 'গার্মেন্টস, টেক্সটাইল, কোয়ালিটি, কমার্শিয়াল ও শ্রম আইনের সব হিসাব এখন এক জায়গায় — ক্লিক করেই ফলাফল বের করুন'
                  : 'Every Garment, Fabric, Quality, IE, Commercial & Salary calculator unified in one place'}
              </p>
            </div>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={calcSearch}
              onChange={(e) => setCalcSearch(e.target.value)}
              placeholder={lang === 'bn' ? 'যেকোনো হিসাব খুঁজুন (যেমন: OT, AQL, সুতা)...' : 'Find calculator (OT, AQL, SMV)...'}
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-white/10 border border-white/20 text-xs text-white placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-400"
            />
          </div>
        </div>

        {/* Instant Quick-Jump Directory Chips */}
        <div className="flex flex-wrap gap-1.5">
          {filteredShortcuts.map((sc) => (
            <button
              key={sc.labelEn}
              type="button"
              onClick={() => setActiveTab(sc.tab)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer border ${
                activeTab === sc.tab
                  ? 'bg-emerald-500 text-white border-emerald-400'
                  : 'bg-white/10 hover:bg-white/20 text-indigo-100 border-white/15'
              }`}
            >
              {lang === 'bn' ? sc.labelBn : sc.labelEn}
            </button>
          ))}
        </div>
      </div>

      {/* Unified Sub-Navigation (All 7 Calculator Sections) */}
      <div className="bg-white dark:bg-slate-900 p-2 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-1.5">
        {navItems.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-2.5 py-2.5 text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer ${
                tab.id === 'tape' ? 'col-span-2 sm:col-span-1' : ''
              } ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-50/70 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <span className={isActive ? 'text-white shrink-0' : 'shrink-0'}>{tab.icon}</span>
              <span className="truncate">{lang === 'bn' ? tab.bn : tab.en}</span>
            </button>
          );
        })}
      </div>

      {/* =========================================================================
          TAB 1 (DEFAULT): SEWING THREAD CONSUMPTION & BULK SCALING
      ========================================================================== */}
      {activeTab === 'thread' && (
        <div className="space-y-6">
          {/* Main Thread Consumption Card */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
                  <Scissors className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 leading-tight">
                    {lang === 'bn'
                      ? 'কত মাল বানালে কত সুতা লাগবে — সম্পূর্ণ সুতা ও কোণ হিসাব'
                      : 'Complete Sewing Thread & Cone Consumption Calculator'}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {lang === 'bn'
                      ? '১ পিস থেকে ১০,০০০ পিস পর্যন্ত — নিডেল সুতা + ববিন/লুপার সুতা ও কোণ সংখ্যা (১৪টি পোশাক)'
                      : 'Needle vs bobbin/looper thread split & cone booking across 14 garments'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    'thread-main',
                    `THREAD BOOKING REPORT
Garment: ${currentGarment.bnGarmentType} (${currentGarment.garmentType})
Order Qty: ${totalPieces} pcs (+${threadExtraCutPct}% extra cut)
Thread Spec: ${currentGarment.recommendedThreadType}
Per Garment: ${currentGarment.averageMetersPerGarment}m + ${currentGarment.wastePercentage}% waste = ${metersPerPieceWithWaste.toFixed(1)}m
TOTAL REQUIRED: ${totalThreadMeters.toLocaleString()} meters (${totalThreadYards.toLocaleString()} yards)
- Needle Thread: ${needleThreadMeters.toLocaleString()}m (${needleConesNeeded} cones)
- Bobbin/Looper Thread: ${looperThreadMeters.toLocaleString()}m (${looperConesNeeded} cones)
TOTAL CONES (${coneMeters}m): ${totalConesNeeded} Cones`
                  )
                }
                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 self-start sm:self-auto transition"
              >
                {copiedKey === 'thread-main' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedKey === 'thread-main' ? (lang === 'bn' ? 'কপি হয়েছে' : 'Copied') : lang === 'bn' ? 'হিসাব কপি' : 'Copy'}</span>
              </button>
            </div>

            {/* Inputs Grid */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                triggerCalcResult('thread-main', threadResultRef);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                    {lang === 'bn' ? 'পোশাকের ধরন (১৪টি প্রিসেট):' : 'Select Garment Type:'}
                  </label>
                  <select
                    value={selectedGarmentIdx}
                    onChange={(e) => setSelectedGarmentIdx(parseInt(e.target.value))}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 text-xs font-bold text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  >
                    {GARMENT_THREAD_BENCHMARKS.map((item, idx) => (
                      <option key={item.id} value={idx}>
                        {lang === 'bn' ? item.bnGarmentType : item.garmentType}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                    {lang === 'bn' ? 'কতগুলো মাল বানাবেন (Qty):' : 'Order Quantity:'}
                  </label>
                  <div className="flex items-center gap-2">
                    <BnNumberInput
                      min={1}
                      fallback={1}
                      value={orderQuantity}
                      onChangeNumber={setOrderQuantity}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 text-xs font-mono font-bold text-slate-800 dark:text-white focus:outline-none"
                    />
                    <select
                      value={quantityUnit}
                      onChange={(e) => setQuantityUnit(e.target.value as 'pcs' | 'dz')}
                      className="bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 text-xs font-bold text-slate-700 dark:text-slate-200"
                    >
                      <option value="pcs">{lang === 'bn' ? 'পিস' : 'Pcs'}</option>
                      <option value="dz">{lang === 'bn' ? 'ডজন' : 'Dz'}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                    {lang === 'bn' ? 'সুতার কোণ সাইজ (Cone):' : 'Thread Cone Size:'}
                  </label>
                  <select
                    value={coneMeters}
                    onChange={(e) => setConeMeters(parseInt(e.target.value))}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 text-xs font-bold text-slate-800 dark:text-white focus:outline-none"
                  >
                    <option value={5000}>৫,০০০ মিটার ইন্ডাস্ট্রিয়াল কোণ</option>
                    <option value={4000}>৪,০০০ মিটার কোর-স্পান কোণ</option>
                    <option value={3000}>৩,০০০ মিটার মিডিয়াম কোণ</option>
                    <option value={1000}>১,০০০ মিটার ছোট স্পুল/ববিন</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                    {lang === 'bn' ? 'এক্সট্রা কাটিং / স্যাম্পল বাফার %:' : 'Extra Cut Buffer %:'}
                  </label>
                  <div className="flex items-center gap-1.5">
                    {[0, 2, 3, 5, 10].map((pct) => (
                      <button
                        key={pct}
                        type="button"
                        onClick={() => setThreadExtraCutPct(pct)}
                        className={`flex-1 py-2 rounded-lg font-mono font-bold text-xs border transition ${
                          threadExtraCutPct === pct
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
                        }`}
                      >
                        +{pct}%
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  সংখ্যা লিখে <strong>ওকে</strong> চাপলে সুতা ও কোণের হিসাব হাইলাইট হবে:
                </span>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white text-xs font-extrabold shadow-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{lang === 'bn' ? 'ওকে · সুতার হিসাব দেখুন (OK)' : 'OK · Calculate Thread'}</span>
                </button>
              </div>
            </form>

            {/* Primary Results Dark Display */}
            <div
              ref={threadResultRef}
              className={`bg-slate-900 text-white p-5 rounded-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 transition-all duration-300 ${
                flashKey === 'thread-main' ? 'ring-4 ring-emerald-400' : ''
              }`}
            >
              <div>
                <span className="text-[11px] text-slate-400 block uppercase">
                  {lang === 'bn' ? '১ পিসে সুতা লাগে' : 'Thread per 1 Piece'}
                </span>
                <span className="text-2xl font-mono tabular-nums font-black text-emerald-400">
                  {metersPerPieceWithWaste.toFixed(1)} m
                </span>
                <span className="text-[11px] text-slate-400 block">
                  ({currentGarment.averageMetersPerGarment}m + {currentGarment.wastePercentage}% ওয়েস্টেজ)
                </span>
              </div>

              <div className="border-t sm:border-t-0 sm:border-l border-slate-800 sm:pl-4">
                <span className="text-[11px] text-slate-400 block uppercase">
                  {lang === 'bn' ? `মোট সুতা (${totalPieces.toLocaleString()} পিস)` : 'Total Thread'}
                </span>
                <span className="text-2xl font-mono tabular-nums font-black text-white">
                  {totalThreadMeters.toLocaleString()} m
                </span>
                <span className="text-[11px] text-slate-400 block font-mono">
                  ≈ {totalThreadYards.toLocaleString()} গজ (Yards)
                </span>
              </div>

              <div className="border-t lg:border-t-0 lg:border-l border-slate-800 lg:pl-4">
                <span className="text-[11px] text-slate-400 block uppercase">
                  {lang === 'bn' ? 'নিডেল বনাম লুপার/ববিন ভাগ' : 'Needle vs Looper Split'}
                </span>
                <div className="text-xs font-mono space-y-1 mt-1">
                  <div className="text-cyan-300 font-bold">
                    নিডেল ({currentGarment.needleMetersSharePct}%): {needleConesNeeded} কোণ
                  </div>
                  <div className="text-amber-300 font-bold">
                    লুপার/ববিন ({currentGarment.looperMetersSharePct}%): {looperConesNeeded} কোণ
                  </div>
                </div>
              </div>

              <div className="border-t lg:border-t-0 lg:border-l border-slate-800 lg:pl-4">
                <span className="text-[11px] text-amber-300 block uppercase font-bold">
                  {lang === 'bn' ? `মোট কোণ (${coneMeters.toLocaleString()}m)` : 'Total Cones Needed'}
                </span>
                <span className="text-3xl font-mono tabular-nums font-black text-amber-300">
                  {totalConesNeeded} <span className="text-sm font-normal text-white">কোণ</span>
                </span>
                <span className="text-[11px] text-slate-400 block">
                  প্রতি ১০০ ডজনে ~{currentGarment.dozenConeRequirement5000m} কোণ (৫০০০মি.)
                </span>
              </div>
            </div>

            {/* Thread Specification & Seam Breakdown */}
            <div className="p-4 bg-emerald-50/70 dark:bg-emerald-950/30 rounded-xl border border-emerald-200 dark:border-emerald-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="space-y-1">
                <span className="font-bold text-emerald-950 dark:text-emerald-200 block">
                  {lang === 'bn' ? 'সঠিক সুতার ধরন ও মেশিন অনুযায়ী বণ্টন:' : 'Thread Spec & Seam Breakdown:'}
                </span>
                <span className="text-emerald-800 dark:text-emerald-300 font-semibold block">
                  {lang === 'bn' ? currentGarment.bnRecommendedThreadType : currentGarment.recommendedThreadType}
                </span>
                <span className="text-[11px] text-slate-600 dark:text-slate-300 block">
                  {lang === 'bn' ? currentGarment.seamBreakdownBn : currentGarment.seamBreakdownEn}
                </span>
              </div>
            </div>
          </div>

          {/* Bulk Scaling Table for Thread: কত মাল বানালে কত সুতা ও কোণ লাগবে */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <div>
                <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
                  {lang === 'bn'
                    ? 'কত মাল বানালে কত সুতা ও কোণ লাগবে — এক নজরে তালিকা'
                    : 'Bulk Thread & Cone Requirement Table (1 Pc to 10,000 Pcs)'}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {lang === 'bn'
                    ? `নির্বাচিত পোশাক: ${currentGarment.bnGarmentType} (+${threadExtraCutPct}% এক্সট্রা কাটিংসহ)`
                    : `For ${currentGarment.garmentType} (+${threadExtraCutPct}% extra cut)`}
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold border-b border-slate-200 dark:border-slate-700">
                  <tr>
                    <th className="p-3">{lang === 'bn' ? 'মালের পরিমাণ (Qty)' : 'Order Qty'}</th>
                    <th className="p-3">{lang === 'bn' ? 'মোট মিটার' : 'Total Meters'}</th>
                    <th className="p-3">{lang === 'bn' ? 'মোট গজ' : 'Total Yards'}</th>
                    <th className="p-3">{lang === 'bn' ? '৩,০০০মি. কোণ' : '3,000m Cones'}</th>
                    <th className="p-3">{lang === 'bn' ? '৫,০০০মি. কোণ' : '5,000m Cones'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium text-slate-700 dark:text-slate-300">
                  {THREAD_BULK_TIERS.map((qty) => {
                    const eff = qty * (1 + threadExtraCutPct / 100);
                    const m = Math.round(eff * metersPerPieceWithWaste);
                    const y = Math.round(m * 1.09361);
                    const c3 = Math.ceil(m / 3000);
                    const c5 = Math.ceil(m / 5000);
                    const active = qty === totalPieces;
                    return (
                      <tr
                        key={qty}
                        onClick={() => {
                          setQuantityUnit('pcs');
                          setOrderQuantity(qty);
                        }}
                        className={`cursor-pointer transition ${
                          active
                            ? 'bg-emerald-50/80 dark:bg-emerald-950/50 font-bold text-emerald-950 dark:text-white'
                            : 'hover:bg-slate-50 dark:hover:bg-slate-800/60'
                        }`}
                      >
                        <td className="p-3 font-mono font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                          {qty.toLocaleString()} {lang === 'bn' ? 'পিস' : 'Pcs'} (
                          {(qty / 12).toFixed(qty < 12 ? 2 : 1)} Dz)
                        </td>
                        <td className="p-3 font-mono tabular-nums font-bold">{m.toLocaleString()} m</td>
                        <td className="p-3 font-mono tabular-nums">{y.toLocaleString()} Yds</td>
                        <td className="p-3 font-mono tabular-nums">{c3} কোণ</td>
                        <td className="p-3 font-mono font-bold text-indigo-700 dark:text-indigo-400 tabular-nums">
                          {c5} কোণ
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Custom Seam-by-Seam Thread Length Calculator */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-5">
            <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
              <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {lang === 'bn'
                  ? 'কাস্টম সেলাই মেপে সুতার হিসাব (Custom Seam-by-Seam Thread Calculator)'
                  : 'Custom Seam-Length Thread Calculator'}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'bn'
                  ? 'প্যাটার্ন বা স্যাম্পলের কোন মেশিনে কত সেমি সেলাই আছে তা বসালেই নির্ভুল সুতা বের হবে:'
                  : 'Enter exact seam lengths (cm) per machine stitch type to compute custom thread consumption:'}
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                triggerCalcResult('seam-custom', seamResultRef);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    প্লেইন (ISO 301 ×2.7)
                  </label>
                  <BnNumberInput
                    min={0}
                    fallback={0}
                    value={seamSnlsCm}
                    onChangeNumber={setSeamSnlsCm}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 font-mono font-bold text-slate-900 dark:text-white"
                  />
                  <span className="text-[10px] text-slate-500">cm/pc</span>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    ৪-সুতা OL (×15.5)
                  </label>
                  <BnNumberInput
                    min={0}
                    fallback={0}
                    value={seamOverlock4Cm}
                    onChangeNumber={setSeamOverlock4Cm}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 font-mono font-bold text-slate-900 dark:text-white"
                  />
                  <span className="text-[10px] text-slate-500">cm/pc</span>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    ৫-সুতা সেফটি (×19)
                  </label>
                  <BnNumberInput
                    min={0}
                    fallback={0}
                    value={seamSafety5Cm}
                    onChangeNumber={setSeamSafety5Cm}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 font-mono font-bold text-slate-900 dark:text-white"
                  />
                  <span className="text-[10px] text-slate-500">cm/pc</span>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    ফ্ল্যাটলক (×18.0)
                  </label>
                  <BnNumberInput
                    min={0}
                    fallback={0}
                    value={seamFlatlockCm}
                    onChangeNumber={setSeamFlatlockCm}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 font-mono font-bold text-slate-900 dark:text-white"
                  />
                  <span className="text-[10px] text-slate-500">cm/pc</span>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    চেইনস্টিচ (×4.8)
                  </label>
                  <BnNumberInput
                    min={0}
                    fallback={0}
                    value={seamChainCm}
                    onChangeNumber={setSeamChainCm}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 font-mono font-bold text-slate-900 dark:text-white"
                  />
                  <span className="text-[10px] text-slate-500">cm/pc</span>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    ওয়েস্টেজ %
                  </label>
                  <BnNumberInput
                    min={0}
                    fallback={0}
                    value={customSeamWastePct}
                    onChangeNumber={setCustomSeamWastePct}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 font-mono font-bold text-amber-600 dark:text-amber-400"
                  />
                  <span className="text-[10px] text-slate-500">Wastage %</span>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white text-xs font-extrabold shadow-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{lang === 'bn' ? 'ওকে · সেলাই সুতা বের করুন (OK)' : 'OK · Calculate Seams'}</span>
                </button>
              </div>
            </form>

            <div
              ref={seamResultRef}
              className={`p-4 rounded-xl bg-indigo-950 text-white grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs transition-all duration-300 ${
                flashKey === 'seam-custom' ? 'ring-4 ring-emerald-400' : ''
              }`}
            >
              <div>
                <span className="text-indigo-300 block">কাস্টম ১ পিসে সুতা:</span>
                <strong className="text-xl font-mono tabular-nums text-amber-300">
                  {customSeamMetersPerPc.toFixed(1)} মিটার/পিস
                </strong>
                <span className="text-[11px] text-indigo-200 block">
                  (নেট: {customSeamMetersNet.toFixed(1)} m + {customSeamWastePct}%)
                </span>
              </div>
              <div className="sm:border-l border-indigo-800 sm:pl-4">
                <span className="text-indigo-300 block">
                  {totalPieces.toLocaleString()} পিস অর্ডারে মোট:
                </span>
                <strong className="text-xl font-mono tabular-nums text-white">
                  {customSeamTotalMeters.toLocaleString()} মিটার
                </strong>
              </div>
              <div className="sm:border-l border-indigo-800 sm:pl-4">
                <span className="text-indigo-300 block">প্রয়োজনীয় কোণ ({coneMeters}মি.):</span>
                <strong className="text-xl font-mono tabular-nums text-emerald-400">
                  {customSeamTotalCones} কোণ
                </strong>
              </div>
            </div>
          </div>

          {/* Standard of SPI, Stitch Length (mm), Seam Run Time & Fabric GSM-to-Needle Calculator */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-5">
            <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
              <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {lang === 'bn'
                  ? 'Standard of SPI (স্ট্যান্ডার্ড অফ SPI), সেলাই মিলিমিটার (mm), মেশিন সময় ও নিডেল ক্যালকুলেটর'
                  : 'Standard of SPI, Stitch Length (mm), Seam Run Time & Needle Gauge Calculator'}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'bn'
                  ? 'প্রতি ইঞ্চিতে কতটি ফোঁড় (SPI = 25.4 ÷ mm), কত সেকেন্ডে সেলাই শেষ হবে এবং কাপড়ের GSM অনুযায়ী কোন নিডেল লাগবে তা বের করুন'
                  : 'Compute exact stitch length (mm), total stitches in seam, cycle seconds & GSM-matched needle'}
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                triggerCalcResult('spi-calc', spiResultRef);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    সেলাই ঘনত্ব (SPI / ইঞ্চি)
                  </label>
                  <BnNumberInput
                    min={4}
                    fallback={12}
                    value={spiValue}
                    onChangeNumber={setSpiValue}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    সেলাই দৈর্ঘ্য (cm)
                  </label>
                  <BnNumberInput
                    min={1}
                    fallback={75}
                    value={seamLengthCmSpi}
                    onChangeNumber={setSeamLengthCmSpi}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    মেশিন স্পিড (RPM)
                  </label>
                  <BnNumberInput
                    min={500}
                    fallback={4200}
                    value={machineRpm}
                    onChangeNumber={setMachineRpm}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    কাপড়ের ওজন (GSM)
                  </label>
                  <BnNumberInput
                    min={50}
                    fallback={180}
                    value={spiFabricGsm}
                    onChangeNumber={setSpiFabricGsm}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 font-mono font-bold text-amber-700 dark:text-amber-300"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5 text-[11px]">
                  {[
                    { spi: 8, label: '৮ SPI (হেভি ডেনিম)' },
                    { spi: 10, label: '১০ SPI (টুইল/চিনো)' },
                    { spi: 12, label: '১২ SPI (টি-শার্ট/শার্ট)' },
                    { spi: 14, label: '১৪ SPI (ফাইন ওভেন)' },
                    { spi: 16, label: '১৬ SPI (ড্রেস শার্ট)' },
                  ].map((preset) => (
                    <button
                      key={preset.spi}
                      type="button"
                      onClick={() => setSpiValue(preset.spi)}
                      className={`px-2.5 py-1 rounded-lg border font-bold cursor-pointer ${
                        spiValue === preset.spi
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{lang === 'bn' ? 'ওকে · SPI ও নিডেল হিসাব দেখুন (OK)' : 'OK · Calculate SPI & Needle'}</span>
                </button>
              </div>
            </form>

            <div
              ref={spiResultRef}
              className={`p-4 rounded-xl bg-slate-900 text-white grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs transition-all duration-300 ${
                flashKey === 'spi-calc' ? 'ring-4 ring-emerald-400' : ''
              }`}
            >
              <div>
                <span className="text-slate-400 block">স্টিচ দৈর্ঘ্য (Stitch Length)</span>
                <strong className="text-xl font-mono text-amber-300 block">
                  {stitchLengthMm.toFixed(2)} mm
                </strong>
                <span className="text-[11px] text-slate-300">প্রতি ১ সেমিতে {stitchesPerCm.toFixed(1)} ফোঁড়</span>
              </div>
              <div className="sm:border-l border-slate-800 sm:pl-4">
                <span className="text-slate-400 block">পুরো সেলাইয়ে মোট ফোঁড়</span>
                <strong className="text-xl font-mono text-white block">
                  {Math.round(totalSeamStitches).toLocaleString()} টি
                </strong>
                <span className="text-[11px] text-cyan-300">{seamLengthCmSpi} cm সেলাইয়ে</span>
              </div>
              <div className="sm:border-l border-slate-800 sm:pl-4">
                <span className="text-slate-400 block">মেশিন সেলাই সময়</span>
                <strong className="text-xl font-mono text-emerald-400 block">
                  {seamCycleSec.toFixed(2)} সেকেন্ড
                </strong>
                <span className="text-[11px] text-slate-300">{machineRpm} RPM গতিতে</span>
              </div>
              <div className="sm:border-l border-slate-800 sm:pl-4">
                <span className="text-slate-400 block">উপযুক্ত নিডেল ({spiFabricGsm} GSM)</span>
                <strong className="text-sm font-bold text-amber-200 block mt-0.5 leading-snug">
                  {recommendedNeedleSpec}
                </strong>
                <span className="text-[10px] text-slate-400 block mt-0.5">স্ট্যান্ডার্ড মেটাল ডিটেক্টর: ৯-পয়েন্ট কার্ড</span>
              </div>
            </div>
          </div>

          {/* ISO Stitch Ratios & Thread Ticket/Count Table */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-5">
            <div>
              <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-3 uppercase tracking-wider">
                {lang === 'bn'
                  ? '১. মেশিন অনুযায়ী সুতার অনুপাত (প্রতি ১ সেমি সেলাইয়ে কত সেমি সুতা লাগে):'
                  : 'ISO Stitch Thread Consumption Ratios:'}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {SEWING_THREAD_RATIOS.map((st) => (
                  <div
                    key={st.isoCode}
                    className="p-3 bg-slate-50 dark:bg-slate-800/80 rounded-xl border border-slate-200 dark:border-slate-700 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-slate-900 dark:text-slate-100">
                        {lang === 'bn' ? st.bnSeamName : st.seamName}
                      </span>
                      <span className="font-mono font-black text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950 px-1.5 py-0.5 rounded border border-indigo-200 dark:border-indigo-800 shrink-0">
                        {st.ratio}:1
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono block">
                      {st.isoCode} · নিডেল {st.needleSharePct}% / ববিন-লুপার {st.looperBobbinSharePct}%
                    </span>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300">
                      {lang === 'bn' ? st.bnUsage : st.usage}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-3 uppercase tracking-wider">
                {lang === 'bn'
                  ? '২. সুতার টিকিট / Tex / কাউন্ট এবং উপযুক্ত নিডেল গাইড:'
                  : 'Thread Ticket / Tex / Ne Count Reference:'}
              </h4>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold border-b border-slate-200 dark:border-slate-700">
                    <tr>
                      <th className="p-2.5">Ticket No</th>
                      <th className="p-2.5">Tex Size</th>
                      <th className="p-2.5">Ne Count</th>
                      <th className="p-2.5">Needle Range</th>
                      <th className="p-2.5">{lang === 'bn' ? 'কোন কাপড়ে চলে' : 'Recommended Fabrics'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                    {THREAD_COUNT_SPECS.map((t) => (
                      <tr key={t.ticketNo}>
                        <td className="p-2.5 font-mono font-bold text-indigo-700 dark:text-indigo-400">
                          {t.ticketNo}
                        </td>
                        <td className="p-2.5 font-mono">{t.texSize}</td>
                        <td className="p-2.5 font-mono">{t.neCount}</td>
                        <td className="p-2.5 font-mono text-amber-700 dark:text-amber-400">
                          {t.needleRange}
                        </td>
                        <td className="p-2.5">{lang === 'bn' ? t.usageBn : t.usageEn}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 2: FABRIC CONSUMPTION & BULK SCALING + KNIT KG/DZ
      ========================================================================== */}
      {activeTab === 'fabric' && (
        <div className="space-y-8">
          <FabricConsumptionCalculator lang={lang} />

          {/* Knit KG / Dozen Quick Formula */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-blue-500/10 text-blue-700 dark:text-blue-400 flex items-center justify-center">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 leading-tight">
                    {lang === 'bn'
                      ? 'নিট ডজন ওজন ক্যালকুলেটর (কেজি/ডজন — স্ট্যান্ডার্ড মিল ফর্মুলা)'
                      : 'Knit Fabric Weight Calculator (KG / Dozen)'}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {lang === 'bn'
                      ? 'টি-শার্ট ও পোলো শার্টের নিটিং মিল বুকিংয়ের কেজি হিসাব'
                      : 'Mill booking weight in KG per dozen knit garments'}
                  </p>
                </div>
              </div>
              <span className="text-xs font-mono font-bold text-blue-800 dark:text-blue-300 bg-blue-50 dark:bg-blue-950 px-2.5 py-1 rounded border border-blue-200 dark:border-blue-800">
                (L × W × 2 × GSM / 10⁷) × 12
              </span>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                triggerCalcResult('knit-kg', knitKgResultRef);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {[
                  { label: lang === 'bn' ? 'বডি লেন্থ (cm)' : 'Body Length', val: bodyLengthCm, set: setBodyLengthCm },
                  { label: lang === 'bn' ? 'স্লিভ লেন্থ (cm)' : 'Sleeve Length', val: sleeveLengthCm, set: setSleeveLengthCm },
                  { label: lang === 'bn' ? '১/২ চেস্ট (cm)' : '1/2 Chest', val: halfChestCm, set: setHalfChestCm },
                  { label: 'GSM', val: fabricGsm, set: setFabricGsm },
                  { label: lang === 'bn' ? 'এলাউন্স (cm)' : 'Allowance', val: seamAllowanceCm, set: setSeamAllowanceCm },
                  { label: lang === 'bn' ? 'ওয়েস্টেজ %' : 'Wastage %', val: wastagePercent, set: setWastagePercent },
                ].map((field) => (
                  <div key={field.label}>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {field.label}
                    </label>
                    <input
                      type="text"
                      inputMode="decimal"
                      value={field.val}
                      onChange={(e) => field.set(sanitizeNumericInput(e.target.value))}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-xs font-mono font-bold text-slate-900 dark:text-white"
                    />
                  </div>
                ))}
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white text-xs font-extrabold shadow-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{lang === 'bn' ? 'ওকে · কেজি/ডজন বের করুন (OK)' : 'OK · Calculate KG/Dz'}</span>
                </button>
              </div>
            </form>

            <div
              ref={knitKgResultRef}
              className={`bg-gradient-to-r from-blue-900 to-indigo-950 text-white p-5 rounded-2xl grid grid-cols-1 sm:grid-cols-3 gap-4 items-center transition-all duration-300 ${
                flashKey === 'knit-kg' ? 'ring-4 ring-emerald-400' : ''
              }`}
            >
              <div>
                <span className="text-xs text-blue-200 block uppercase">
                  {lang === 'bn' ? 'ডজন প্রতি কেজি (Gross)' : 'Gross Weight / Dozen'}
                </span>
                <span className="text-3xl font-mono tabular-nums font-black text-amber-300">
                  {kgPerDozenGross} <span className="text-base font-normal text-white">KG/Dz</span>
                </span>
                <span className="text-[11px] text-blue-200 block mt-0.5">
                  নেট: {kgPerDozenNet.toFixed(2)} KG + {numWaste}% ওয়েস্টেজ
                </span>
              </div>
              <div className="border-t sm:border-t-0 sm:border-l border-blue-800 sm:pl-4">
                <span className="text-xs text-blue-200 block uppercase">
                  {lang === 'bn' ? '১ পিসের ওজন' : 'Weight / Piece'}
                </span>
                <span className="text-2xl font-mono tabular-nums font-black text-white">
                  {gramsPerPiece.toFixed(1)} <span className="text-sm font-normal text-blue-200">g</span>
                </span>
                <span className="text-[11px] text-blue-200 block">গ্রস: {kgPerPieceGross} KG / Pcs</span>
              </div>
              <div className="border-t sm:border-t-0 sm:border-l border-blue-800 sm:pl-4">
                <span className="text-xs text-blue-200 block uppercase">
                  {lang === 'bn' ? '১,০০০ ডজন (১২,০০০ পিস)' : 'For 1,000 Dozens'}
                </span>
                <span className="text-2xl font-mono tabular-nums font-black text-emerald-400">
                  {(kgPerDozenGross * 1000).toLocaleString()} KG
                </span>
                <span className="text-[11px] text-blue-200 block">১০০ ডজনে {(kgPerDozenGross * 100).toFixed(0)} KG</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 3: BUTTONS, ZIPPERS, LABELS, POLYBAGS & CARTONS BOOKING
      ========================================================================== */}
      {activeTab === 'button' && (
        <div className="space-y-6">
          {/* Button Ligne Converter + Table */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-amber-500/10 text-amber-700 dark:text-amber-400 flex items-center justify-center">
                  <CircleDot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 leading-tight">
                    {lang === 'bn'
                      ? 'বাটন লাইন (Ligne) চার্ট ও রূপান্তরকারী'
                      : 'Button Ligne (L) Chart & Converter'}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {lang === 'bn'
                      ? '১ লাইন (L) = ০.৬৩৫ মিমি · ১ গ্রস = ১৪৪ পিস · ১ গ্রেট গ্রস (GG) = ১,৭২৮ পিস'
                      : '1 Ligne = 0.635mm · 1 Gross = 144 pcs · 1 Great Gross = 1,728 pcs'}
                  </p>
                </div>
              </div>
            </div>

            <div
              ref={ligneResultRef}
              className={`bg-slate-900 text-white p-5 rounded-2xl grid grid-cols-1 md:grid-cols-4 gap-4 items-center transition-all duration-300 ${
                flashKey === 'ligne-conv' ? 'ring-4 ring-amber-400' : ''
              }`}
            >
              <div>
                <label className="text-xs text-slate-400 block mb-1">
                  {lang === 'bn' ? 'বাটন লাইন লিখুন (L):' : 'Input Ligne:'}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    inputMode="decimal"
                    value={customLigne}
                    onChange={(e) => handleLigneInputChange(e.target.value)}
                    className="w-20 bg-slate-800 border border-slate-700 text-white font-mono font-bold text-xl px-3 py-1.5 rounded-lg"
                  />
                  <span className="text-lg font-bold text-amber-400">L</span>
                  <button
                    type="button"
                    onClick={() => triggerCalcResult('ligne-conv')}
                    className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs cursor-pointer"
                  >
                    ওকে
                  </button>
                </div>
              </div>
              <div className="border-t md:border-t-0 md:border-l border-slate-800 md:pl-4">
                <span className="text-xs text-slate-400 block uppercase">ব্যাস (MM)</span>
                <span className="text-2xl font-mono font-black text-amber-300">{selectedLigneItem.mm} mm</span>
                <span className="text-xs text-slate-400 block font-mono">= {selectedLigneItem.inches}</span>
              </div>
              <div className="md:col-span-2 border-t md:border-t-0 md:border-l border-slate-800 md:pl-4">
                <span className="text-xs text-slate-400 block uppercase">ব্যবহারের স্থান</span>
                <p className="text-xs font-medium text-slate-200 mt-1">
                  {lang === 'bn' ? selectedLigneItem.bnPlacement : selectedLigneItem.enPlacement}
                </p>
                <span className="text-[11px] text-amber-400 font-mono mt-1 block">
                  {selectedLigneItem.standardHoles} Holes ({selectedLigneItem.buttonType})
                </span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold border-b border-slate-200 dark:border-slate-700">
                  <tr>
                    <th className="p-3">লাইন (L)</th>
                    <th className="p-3">মিমি (mm)</th>
                    <th className="p-3">ইঞ্চি</th>
                    <th className="p-3">হোল</th>
                    <th className="p-3">{lang === 'bn' ? 'ব্যবহার' : 'Placement'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300 font-medium">
                  {BUTTON_LIGNE_DATA.map((btn) => {
                    const isSelected = selectedLigneItem.ligne === btn.ligne;
                    return (
                      <tr
                        key={btn.ligne}
                        onClick={() => {
                          setSelectedLigneItem(btn);
                          setCustomLigne(btn.ligne.toString());
                        }}
                        className={`cursor-pointer transition ${
                          isSelected
                            ? 'bg-amber-50/80 dark:bg-amber-950/40 font-bold text-amber-950 dark:text-amber-200'
                            : 'hover:bg-slate-50 dark:hover:bg-slate-800/60'
                        }`}
                      >
                        <td className="p-3 font-mono text-indigo-700 dark:text-indigo-400 font-black">{btn.ligne}L</td>
                        <td className="p-3 font-mono font-bold">{btn.mm} mm</td>
                        <td className="p-3 font-mono">{btn.inches}</td>
                        <td className="p-3 font-mono">{btn.standardHoles}H</td>
                        <td className="p-3">{lang === 'bn' ? btn.bnPlacement : btn.enPlacement}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Complete Trims & Packaging Order Calculator */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 flex items-center justify-center">
                  <Package className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                    {lang === 'bn'
                      ? 'বাটন গ্রস, জিপার, লেবেল, পলি ও কার্টন বুকিং ক্যালকুলেটর'
                      : 'Complete Trims, Buttons Gross, Zipper, Label & Carton Calculator'}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {lang === 'bn'
                      ? 'এক অর্ডারের সব অ্যাক্সেসরিজ ও প্যাকিং ম্যাটেরিয়াল বুকিং এক সাথে হিসাব করুন'
                      : 'One-shot booking calculation for all garment trims & export packing materials'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    'trims-all',
                    `ALL TRIMS & PACKING BOOKING (${buttonGarmentQty} pcs)
- Buttons (${selectedLigneItem.ligne}L): ${totalButtonPiecesGross.toLocaleString()} pcs = ${buttonGrossCount.toFixed(2)} Gross (${Math.ceil(buttonGrossCount)} Gross rounded) | ${buttonGreatGrossCount.toFixed(2)} GG
- Zippers (+3%): ${totalZippersNeeded.toLocaleString()} pcs
- Main / Size / Care Labels (+5% each): ${totalLabelsNeeded.toLocaleString()} pcs each
- Polybags (+3%): ${totalPolybagsNeeded.toLocaleString()} pcs
- Export Cartons (${pcsPerCarton} pcs/ctn +2%): ${totalCartonsNeeded.toLocaleString()} Cartons`
                  )
                }
                className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 self-start sm:self-auto transition"
              >
                {copiedKey === 'trims-all' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedKey === 'trims-all' ? (lang === 'bn' ? 'কপি হয়েছে' : 'Copied') : lang === 'bn' ? 'সব ট্রিমস কপি' : 'Copy Trims'}</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { label: 'পোলো শার্ট (৩+১)', btns: 3, spare: 1, zip: 0 },
                { label: 'ফর্মাল শার্ট (৮+২)', btns: 8, spare: 2, zip: 0 },
                { label: 'ডেনিম/চিনো প্যান্ট (১+জিপার)', btns: 1, spare: 0, zip: 1 },
                { label: 'হুডি/জ্যাকেট জিপ-আপ (০+১ জিপার)', btns: 0, spare: 0, zip: 1 },
              ].map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setButtonsPerGarment(p.btns);
                    setSpareButtonsPerGarment(p.spare);
                    setZippersPerGarment(p.zip);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 hover:bg-amber-50 dark:hover:bg-amber-950/40 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 transition"
                >
                  {p.label}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                triggerCalcResult('trims-calc', trimsResultRef);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    অর্ডার (Pcs)
                  </label>
                  <BnNumberInput
                    min={1}
                    fallback={1}
                    value={buttonGarmentQty}
                    onChangeNumber={setButtonGarmentQty}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    বাটন / পিস
                  </label>
                  <BnNumberInput
                    min={0}
                    fallback={0}
                    value={buttonsPerGarment}
                    onChangeNumber={setButtonsPerGarment}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    স্পেয়ার বাটন
                  </label>
                  <BnNumberInput
                    min={0}
                    fallback={0}
                    value={spareButtonsPerGarment}
                    onChangeNumber={setSpareButtonsPerGarment}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    বাটন ওয়েস্টেজ %
                  </label>
                  <BnNumberInput
                    min={0}
                    fallback={0}
                    value={buttonWastagePct}
                    onChangeNumber={setButtonWastagePct}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 font-mono font-bold text-amber-600 dark:text-amber-400"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    জিপার / পিস
                  </label>
                  <BnNumberInput
                    min={0}
                    fallback={0}
                    value={zippersPerGarment}
                    onChangeNumber={setZippersPerGarment}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    ১ কার্টনে পিস
                  </label>
                  <BnNumberInput
                    min={1}
                    fallback={24}
                    value={pcsPerCarton}
                    onChangeNumber={setPcsPerCarton}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white text-xs font-extrabold shadow-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{lang === 'bn' ? 'ওকে · ট্রিমস হিসাব বের করুন (OK)' : 'OK · Calculate Trims'}</span>
                </button>
              </div>
            </form>

            <div
              ref={trimsResultRef}
              className={`bg-slate-900 text-white p-5 rounded-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 transition-all duration-300 ${
                flashKey === 'trims-calc' ? 'ring-4 ring-emerald-400' : ''
              }`}
            >
              <div>
                <span className="text-[11px] text-slate-400 block">মোট বাটন (Pcs)</span>
                <strong className="text-xl font-mono tabular-nums text-white">
                  {totalButtonPiecesGross.toLocaleString()}
                </strong>
                <span className="text-[11px] text-amber-300 block font-mono">
                  {buttonGrossCount.toFixed(2)} Gross ({buttonGreatGrossCount.toFixed(2)} GG)
                </span>
              </div>
              <div className="sm:border-l border-slate-800 sm:pl-4">
                <span className="text-[11px] text-slate-400 block">জিপার (+৩%)</span>
                <strong className="text-xl font-mono tabular-nums text-cyan-300">
                  {totalZippersNeeded.toLocaleString()} টি
                </strong>
                <span className="text-[11px] text-slate-400 block">পিস প্রতি {zippersPerGarment}টি করে</span>
              </div>
              <div className="lg:border-l border-slate-800 lg:pl-4">
                <span className="text-[11px] text-slate-400 block">মেইন ও কেয়ার লেবেল (+৫%)</span>
                <strong className="text-xl font-mono tabular-nums text-emerald-400">
                  {totalLabelsNeeded.toLocaleString()} টি
                </strong>
                <span className="text-[11px] text-slate-400 block">প্রতি ধরনের লেবেল</span>
              </div>
              <div className="sm:border-l border-slate-800 sm:pl-4">
                <span className="text-[11px] text-slate-400 block">সিঙ্গেল পলি ব্যাগ (+৩%)</span>
                <strong className="text-xl font-mono tabular-nums text-white">
                  {totalPolybagsNeeded.toLocaleString()} টি
                </strong>
                <span className="text-[11px] text-slate-400 block">হ্যাংট্যাগ: {totalLabelsNeeded.toLocaleString()}</span>
              </div>
              <div className="lg:border-l border-slate-800 lg:pl-4">
                <span className="text-[11px] text-amber-300 block font-bold">মাস্টার কার্টন (+২%)</span>
                <strong className="text-2xl font-mono tabular-nums text-amber-300">
                  {totalCartonsNeeded.toLocaleString()} কার্টন
                </strong>
                <span className="text-[11px] text-slate-400 block">{pcsPerCarton} পিস / কার্টন</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 4: GARMENT COSTING (BDT & USD) + FLOOR SMV TARGET CALCULATOR
      ========================================================================== */}
      {activeTab === 'costing' && (
        <div className="space-y-6">
          {/* Costing Calculator */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-rose-500/10 text-rose-700 dark:text-rose-400 flex items-center justify-center">
                  <DollarSign className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                    {lang === 'bn'
                      ? 'গার্মেন্টস কস্টিং ও প্রাইস হিসাব (টাকা ৳ ও ডলার $)'
                      : 'Garment Costing & FOB Calculator (BDT & USD)'}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {lang === 'bn'
                      ? '১ পিস, ১ ডজন ও পুরো অর্ডারের কাপড় + সুতা/ট্রিমস + প্রিন্ট/ওয়াশ + CM ও লাভের হিসাব'
                      : 'Per-piece, per-dozen & bulk FOB price breakdown including fabric, trims, CM & margin'}
                  </p>
                </div>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                triggerCalcResult('costing-calc', costingResultRef);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">অর্ডার (Pcs)</label>
                  <BnNumberInput
                    min={1}
                    fallback={1}
                    value={costOrderQty}
                    onChangeNumber={setCostOrderQty}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">কাপড় খরচ (৳/পিস)</label>
                  <BnNumberInput
                    min={0}
                    fallback={0}
                    value={fabricCostPerPcBdt}
                    onChangeNumber={setFabricCostPerPcBdt}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">সুতা/ট্রিমস (৳/পিস)</label>
                  <BnNumberInput
                    min={0}
                    fallback={0}
                    value={trimsThreadCostPerPcBdt}
                    onChangeNumber={setTrimsThreadCostPerPcBdt}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">প্রিন্ট/ওয়াশ (৳/পিস)</label>
                  <BnNumberInput
                    min={0}
                    fallback={0}
                    value={printWashCostPerPcBdt}
                    onChangeNumber={setPrintWashCostPerPcBdt}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">CM / মজুরি (৳/পিস)</label>
                  <BnNumberInput
                    min={0}
                    fallback={0}
                    value={cmCostPerPcBdt}
                    onChangeNumber={setCmCostPerPcBdt}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">লাভ / মার্জিন %</label>
                  <BnNumberInput
                    min={0}
                    fallback={0}
                    value={profitMarginPct}
                    onChangeNumber={setProfitMarginPct}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 font-mono font-bold text-emerald-600 dark:text-emerald-400"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">ডলার রেট (৳)</label>
                  <BnNumberInput
                    min={1}
                    fallback={120}
                    value={usdRate}
                    onChangeNumber={setUsdRate}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 font-mono font-bold text-indigo-600 dark:text-indigo-400"
                  />
                </div>
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 active:scale-[0.98] text-white text-xs font-extrabold shadow-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{lang === 'bn' ? 'ওকে · FOB দাম বের করুন (OK)' : 'OK · Calculate FOB'}</span>
                </button>
              </div>
            </form>

            <div
              ref={costingResultRef}
              className={`bg-slate-900 text-white p-5 rounded-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 transition-all duration-300 ${
                flashKey === 'costing-calc' ? 'ring-4 ring-emerald-400' : ''
              }`}
            >
              <div>
                <span className="text-[11px] text-slate-400 block">উৎপাদন খরচ (১ পিস)</span>
                <strong className="text-2xl font-mono tabular-nums text-white">
                  ৳{baseCostPerPcBdt.toFixed(1)}
                </strong>
                <span className="text-[11px] text-slate-400 block">
                  ${usdRate > 0 ? (baseCostPerPcBdt / usdRate).toFixed(2) : '0.00'} / pc (মার্জিন ছাড়া)
                </span>
              </div>
              <div className="sm:border-l border-slate-800 sm:pl-4">
                <span className="text-[11px] text-amber-300 block font-bold">বিক্রয় / FOB মূল্য (১ পিস)</span>
                <strong className="text-2xl font-mono tabular-nums text-amber-300">
                  ৳{fobPricePerPcBdt.toFixed(1)}
                </strong>
                <span className="text-xs text-emerald-400 font-mono font-bold block">
                  = ${fobPricePerPcUsd.toFixed(2)} USD / pc
                </span>
              </div>
              <div className="lg:border-l border-slate-800 lg:pl-4">
                <span className="text-[11px] text-slate-400 block">১ ডজন (১২ পিস) FOB</span>
                <strong className="text-2xl font-mono tabular-nums text-white">
                  ৳{Math.round(fobPricePerDozenBdt).toLocaleString()}
                </strong>
                <span className="text-xs text-cyan-300 font-mono block">
                  = ${fobPricePerDozenUsd.toFixed(2)} USD / Dz
                </span>
              </div>
              <div className="lg:border-l border-slate-800 lg:pl-4">
                <span className="text-[11px] text-emerald-300 block font-bold">
                  মোট অর্ডার মূল্য ({costOrderQty.toLocaleString()} পিস)
                </span>
                <strong className="text-2xl font-mono tabular-nums text-emerald-400">
                  ৳{Math.round(totalOrderValueBdt).toLocaleString()}
                </strong>
                <span className="text-xs text-slate-300 font-mono block">
                  = ${Math.round(totalOrderValueUsd).toLocaleString()} USD
                </span>
              </div>
            </div>
          </div>

          {/* Floor SMV & Production Target Calculator */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-5">
            <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {lang === 'bn'
                  ? 'লাইন প্রোডাকশন ও SMV টার্গেট ক্যালকুলেটর (ঘণ্টা ও দৈনিক আউটপুট)'
                  : 'Sewing Line SMV & Daily Output Target Calculator'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'bn'
                  ? 'মেশিন সংখ্যা, SMV ও এফিসিয়েন্সি দিলে দিনে কত পিস মাল বের হবে এবং অর্ডার শেষ করতে কত দিন লাগবে তা বের করুন'
                  : 'Calculate hourly target, daily line output & total lead-time days needed'}
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                triggerCalcResult('smv-calc', smvResultRef);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    অপারেটর / মেশিন সংখ্যা
                  </label>
                  <BnNumberInput
                    min={1}
                    fallback={1}
                    value={lineOperators}
                    onChangeNumber={setLineOperators}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    পোশাকের SMV (মিনিট)
                  </label>
                  <BnNumberInput
                    min={0.5}
                    fallback={1}
                    value={smvMinutes}
                    onChangeNumber={setSmvMinutes}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    লাইন এফিসিয়েন্সি (%)
                  </label>
                  <BnNumberInput
                    min={1}
                    fallback={65}
                    value={efficiencyPct}
                    onChangeNumber={setEfficiencyPct}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 font-mono font-bold text-emerald-600 dark:text-emerald-400"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    প্রতিদিন কাজের ঘণ্টা
                  </label>
                  <BnNumberInput
                    min={1}
                    fallback={8}
                    value={hoursPerDay}
                    onChangeNumber={setHoursPerDay}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white text-xs font-extrabold shadow-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{lang === 'bn' ? 'ওকে · টার্গেট বের করুন (OK)' : 'OK · Calculate Target'}</span>
                </button>
              </div>
            </form>

            <div
              ref={smvResultRef}
              className={`bg-indigo-950 text-white p-5 rounded-2xl grid grid-cols-1 sm:grid-cols-3 gap-4 transition-all duration-300 ${
                flashKey === 'smv-calc' ? 'ring-4 ring-emerald-400' : ''
              }`}
            >
              <div>
                <span className="text-[11px] text-indigo-300 block">ঘণ্টায় টার্গেট (Hourly Target)</span>
                <strong className="text-2xl font-mono tabular-nums text-amber-300">
                  {hourlyTargetPcs.toLocaleString()} পিস/ঘণ্টা
                </strong>
              </div>
              <div className="sm:border-l border-indigo-800 sm:pl-4">
                <span className="text-[11px] text-indigo-300 block">
                  দৈনিক প্রোডাকশন ({hoursPerDay} ঘণ্টায়)
                </span>
                <strong className="text-2xl font-mono tabular-nums text-emerald-400">
                  {dailyTargetPcs.toLocaleString()} পিস/দিন
                </strong>
              </div>
              <div className="sm:border-l border-indigo-800 sm:pl-4">
                <span className="text-[11px] text-indigo-300 block">
                  {costOrderQty.toLocaleString()} পিস শেষ করতে সময়
                </span>
                <strong className="text-2xl font-mono tabular-nums text-white">
                  {daysToFinishOrder} কর্মদিবস
                </strong>
              </div>
            </div>
          </div>

          {/* 3. Actual Line Efficiency % & DHU % Checker */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 rounded-xl">
                  <Calculator className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    লাইন এফিশিয়েন্সি % (Line Efficiency) ও DHU % ক্যালকুলেটর
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    দিনশেষে প্রকৃত এফিশিয়েন্সি % ও প্রতি ১০০ পিসে ডিফেক্টের হার (Defects Per Hundred Units) যাচাই করুন
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEffSmvInput(smvMinutes);
                  setEffLineManpower(lineOperators);
                }}
                className="self-start sm:self-center px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-indigo-600 hover:text-white text-slate-700 dark:text-slate-200 text-xs font-bold border border-slate-200 dark:border-slate-700 transition cursor-pointer"
              >
                উপরের SMV ও অপারেটর বসান
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                triggerCalcResult('eff-calc', effResultRef);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    মোট প্রোডাকশন (পিস)
                  </label>
                  <BnNumberInput
                    min={0}
                    fallback={0}
                    value={effProducedPcs}
                    onChangeNumber={setEffProducedPcs}
                    className="w-full min-h-[42px] px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    লাইন জনবল (জন)
                  </label>
                  <BnNumberInput
                    min={1}
                    fallback={1}
                    value={effLineManpower}
                    onChangeNumber={setEffLineManpower}
                    className="w-full min-h-[42px] px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    কাজের সময় (মিনিট)
                  </label>
                  <BnNumberInput
                    min={1}
                    fallback={480}
                    value={effWorkMinutes}
                    onChangeNumber={setEffWorkMinutes}
                    className="w-full min-h-[42px] px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    স্টাইল SMV (মিনিট)
                  </label>
                  <BnNumberInput
                    min={0.5}
                    fallback={1}
                    value={effSmvInput}
                    onChangeNumber={setEffSmvInput}
                    className="w-full min-h-[42px] px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    চেক করা গার্মেন্টস (পিস)
                  </label>
                  <BnNumberInput
                    min={1}
                    fallback={1}
                    value={dhuCheckedPcs}
                    onChangeNumber={setDhuCheckedPcs}
                    className="w-full min-h-[42px] px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    পাওয়া ডিফেক্ট (পয়েন্ট)
                  </label>
                  <BnNumberInput
                    min={0}
                    fallback={0}
                    value={dhuDefectsFound}
                    onChangeNumber={setDhuDefectsFound}
                    className="w-full min-h-[42px] px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white text-xs font-extrabold shadow-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{lang === 'bn' ? 'ওকে · Efficiency ও DHU বের করুন (OK)' : 'OK · Calculate'}</span>
                </button>
              </div>
            </form>

            <div
              ref={effResultRef}
              className={`bg-slate-900 text-white p-5 rounded-2xl grid grid-cols-1 md:grid-cols-3 gap-4 items-center transition-all duration-300 ${
                flashKey === 'eff-calc' ? 'ring-4 ring-emerald-400' : ''
              }`}
            >
              <div>
                <span className="text-[11px] text-slate-300 block">
                  প্রকৃত লাইন এফিশিয়েন্সি (%)
                </span>
                <strong className="text-2xl font-mono tabular-nums text-emerald-400">
                  {actualEfficiencyPct.toFixed(1)}%
                </strong>
                <span className="text-[10px] text-slate-400 block mt-0.5">
                  সূত্র: ({effProducedPcs} × {effSmvInput}) ÷ ({effLineManpower} × {effWorkMinutes}) × ১০০
                </span>
              </div>
              <div className="md:border-l border-slate-800 md:pl-4">
                <span className="text-[11px] text-slate-300 block">
                  ফ্লোর কোয়ালিটি DHU %
                </span>
                <strong
                  className={`text-2xl font-mono tabular-nums ${
                    actualDhuPct <= 2.5
                      ? 'text-emerald-400'
                      : actualDhuPct <= 3.5
                      ? 'text-amber-300'
                      : 'text-rose-400'
                  }`}
                >
                  {actualDhuPct.toFixed(2)}%
                </strong>
                <span className="text-[10px] text-slate-400 block mt-0.5">
                  সূত্র: ({dhuDefectsFound} ডিফেক্ট ÷ {dhuCheckedPcs} চেক পিস) × ১০০
                </span>
              </div>
              <div className="md:border-l border-slate-800 md:pl-4 space-y-1.5">
                <span className="text-[11px] text-slate-300 block">স্ট্যান্ডার্ড QC অবস্থা</span>
                <div
                  className={`inline-flex items-center px-3 py-1 rounded-lg text-xs font-extrabold ${
                    actualDhuPct <= 2.5
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      : actualDhuPct <= 3.0
                      ? 'bg-amber-500/20 text-amber-200 border border-amber-500/40'
                      : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                  }`}
                >
                  {actualDhuPct <= 2.5
                    ? 'উত্তীর্ণ — নিট স্ট্যান্ডার্ড (< ২.৫%)'
                    : actualDhuPct <= 3.0
                    ? 'সতর্ক — ওভেন সীমা (< ৩.০%), নিটে কমাতে হবে'
                    : 'সতর্কতা! লাইন থামিয়ে রুট কজ ঠিক করুন'}
                </div>
                <div className="text-[10px] text-slate-400">
                  নিট ফ্লোর টার্গেট: ≤ ২.৫% · ওভেন টার্গেট: ≤ ৩.০%
                </div>
              </div>
            </div>
          </div>

          {/* 4. Export Carton CBM & Container Load Fit Calculator */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-5">
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="p-2 bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 rounded-xl">
                <Package className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  কার্টন CBM ও কনটেইনার লোড ক্যালকুলেটর (20ft / 40ft / 40HQ)
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  কার্টনের দৈর্ঘ্য × প্রস্থ × উচ্চতা (সে.মি.) লিখে প্রতি কার্টন ও মোট শিপমেন্ট CBM এবং কত ফিট কনটেইনার লাগবে বের করুন
                </p>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                triggerCalcResult('cbm-calc', cbmResultRef);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    দৈর্ঘ্য — Length (cm)
                  </label>
                  <BnNumberInput
                    min={1}
                    fallback={1}
                    value={cartonLenCm}
                    onChangeNumber={setCartonLenCm}
                    className="w-full min-h-[42px] px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    প্রস্থ — Width (cm)
                  </label>
                  <BnNumberInput
                    min={1}
                    fallback={1}
                    value={cartonWidCm}
                    onChangeNumber={setCartonWidCm}
                    className="w-full min-h-[42px] px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    উচ্চতা — Height (cm)
                  </label>
                  <BnNumberInput
                    min={1}
                    fallback={1}
                    value={cartonHeightCm}
                    onChangeNumber={setCartonHeightCm}
                    className="w-full min-h-[42px] px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    মোট কার্টন সংখ্যা
                  </label>
                  <BnNumberInput
                    min={1}
                    fallback={1}
                    value={shipmentCartons}
                    onChangeNumber={setShipmentCartons}
                    className="w-full min-h-[42px] px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 active:scale-[0.98] text-white text-xs font-extrabold shadow-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{lang === 'bn' ? 'ওকে · CBM ও কনটেইনার বের করুন (OK)' : 'OK · Calculate CBM'}</span>
                </button>
              </div>
            </form>

            <div
              ref={cbmResultRef}
              className={`bg-indigo-950 text-white p-5 rounded-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 transition-all duration-300 ${
                flashKey === 'cbm-calc' ? 'ring-4 ring-emerald-400' : ''
              }`}
            >
              <div>
                <span className="text-[11px] text-indigo-300 block">প্রতি কার্টনের আয়তন</span>
                <strong className="text-xl font-mono tabular-nums text-amber-300">
                  {cbmPerCarton.toFixed(4)} CBM
                </strong>
                <span className="text-[10px] text-indigo-200 block mt-0.5">
                  ({cartonLenCm} × {cartonWidCm} × {cartonHeightCm}) ÷ ১০,০০,০০০
                </span>
              </div>
              <div className="sm:border-l border-indigo-800 sm:pl-4">
                <span className="text-[11px] text-indigo-300 block">
                  মোট {shipmentCartons.toLocaleString()} কার্টনের আয়তন
                </span>
                <strong className="text-2xl font-mono tabular-nums text-emerald-400">
                  {totalShipmentCbm.toFixed(2)} CBM
                </strong>
                <span className="text-[10px] text-indigo-200 block mt-0.5">
                  {totalShipmentCbm <= 28
                    ? '১টি 20ft GP কনটেইনারে ধরবে'
                    : totalShipmentCbm <= 58
                    ? '১টি 40ft GP কনটেইনারে ধরবে'
                    : totalShipmentCbm <= 68
                    ? '১টি 40ft High Cube (HQ)-এ ধরবে'
                    : `${Math.ceil(totalShipmentCbm / 68)}টি 40ft HQ বা ভাগ করে লোড`}
                </span>
              </div>
              <div className="lg:border-l border-indigo-800 lg:pl-4">
                <span className="text-[11px] text-indigo-300 block">20ft / 40ft GP ধারণক্ষমতা</span>
                <strong className="text-sm font-mono tabular-nums text-white block mt-1">
                  20ft (~28 CBM): {maxCartons20Ft.toLocaleString()} কার্টন
                </strong>
                <strong className="text-sm font-mono tabular-nums text-indigo-200 block">
                  40ft (~58 CBM): {maxCartons40Ft.toLocaleString()} কার্টন
                </strong>
              </div>
              <div className="lg:border-l border-indigo-800 lg:pl-4">
                <span className="text-[11px] text-indigo-300 block">40ft High Cube (HQ ~68 CBM)</span>
                <strong className="text-xl font-mono tabular-nums text-white block mt-0.5">
                  {maxCartons40Hq.toLocaleString()} কার্টন
                </strong>
                <span className="text-[10px] text-indigo-200 block">
                  বাংলাদেশ এক্সপোর্টে সবচেয়ে বেশি ব্যবহৃত কনটেইনার
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 5: ALL RMG INDUSTRIAL CALCULATORS (15+ DEPARTMENT FORMULAS)
      ========================================================================== */}
      {activeTab === 'all-rmg' && <AllGarmentsCalculators lang={lang} />}

      {/* =========================================================================
          TAB 6: TAPE FRACTIONS & INCH <-> CM CONVERTER
      ========================================================================== */}
      {activeTab === 'tape' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-amber-500/10 text-amber-700 dark:text-amber-400 flex items-center justify-center">
                  <Ruler className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 leading-tight">
                    {lang === 'bn'
                      ? 'ফিতার ভগ্নাংশ (ইঞ্চি ➔ সেন্টিমিটার)'
                      : 'Tailor Measuring Tape & Fraction Conversion'}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {lang === 'bn'
                      ? 'গার্মেন্টস কাটিং ও সিম এলাউন্সের স্ট্যান্ডার্ড মেজারমেন্ট স্কেল'
                      : 'Standard 1/16" to 2" seam allowances & conversions'}
                  </p>
                </div>
              </div>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                ১ ইঞ্চি = ২.৫৪ সেমি (25.4 মিমি)
              </span>
            </div>

            <div className="bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/60 rounded-xl p-4 mb-6">
              <div className="flex items-center justify-between text-[11px] font-semibold text-amber-900 dark:text-amber-200 mb-1.5">
                <span>ভার্চুয়াল ফিতা (ক্লিক করে ভগ্নাংশ নির্বাচন করুন):</span>
                <span className="font-mono text-amber-700 dark:text-amber-300">০ – ১ ইঞ্চি স্কেল</span>
              </div>

              <div className="relative h-14 bg-amber-100/80 dark:bg-amber-900/40 border-2 border-amber-300 dark:border-amber-700 rounded-lg flex items-end justify-between px-3 select-none overflow-x-auto">
                {TAPE_FRACTIONS.slice(0, 11).map((f) => {
                  const isSelected = selectedFraction.fraction === f.fraction;
                  const isMajor =
                    f.fraction === '1/4"' || f.fraction === '1/2"' || f.fraction === '3/4"' || f.fraction === '1"';
                  const isHalf = f.fraction === '1/2"' || f.fraction === '1"';

                  return (
                    <button
                      key={f.fraction}
                      type="button"
                      onClick={() => setSelectedFraction(f)}
                      className={`group relative flex flex-col items-center justify-end h-full px-1.5 hover:bg-amber-200/60 dark:hover:bg-amber-800/50 rounded-xs transition ${
                        isSelected ? 'bg-amber-300/80 dark:bg-amber-700/60' : ''
                      }`}
                    >
                      <span
                        className={`text-[10px] font-mono leading-none mb-1 ${
                          isSelected
                            ? 'font-bold text-indigo-900 dark:text-white'
                            : 'text-amber-900 dark:text-amber-200'
                        }`}
                      >
                        {f.fraction.replace('"', '')}
                      </span>
                      <div
                        className={`w-0.5 rounded-full ${
                          isSelected
                            ? 'bg-indigo-600 dark:bg-amber-300 w-1 h-9'
                            : isHalf
                            ? 'bg-amber-900 dark:bg-amber-200 h-8'
                            : isMajor
                            ? 'bg-amber-800 dark:bg-amber-300 h-6'
                            : 'bg-amber-600 dark:bg-amber-400 h-4'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-indigo-900 text-white p-4 sm:p-5 rounded-xl shadow-xs mb-6 grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
              <div>
                <span className="text-[11px] text-indigo-300 uppercase tracking-wider block font-semibold">
                  নির্বাচিত মাপ
                </span>
                <span className="text-3xl font-black text-white font-mono tracking-tight">
                  {lang === 'bn' ? selectedFraction.bnFraction : selectedFraction.fraction}
                </span>
                <span className="text-xs text-indigo-200 block font-mono">
                  = {selectedFraction.decimalInch} inch
                </span>
              </div>
              <div className="border-t md:border-t-0 md:border-l border-indigo-700/60 md:pl-4">
                <span className="text-[11px] text-indigo-300 uppercase tracking-wider block font-semibold">
                  সেন্টিমিটার (CM)
                </span>
                <span className="text-2xl font-black text-amber-300 font-mono">{selectedFraction.cm} cm</span>
                <span className="text-xs text-indigo-200 block font-mono">= {selectedFraction.mm} mm</span>
              </div>
              <div className="md:col-span-2 border-t md:border-t-0 md:border-l border-indigo-700/60 md:pl-4">
                <span className="text-[11px] text-indigo-300 uppercase tracking-wider block font-semibold">
                  প্যাটার্ন ও সিম প্রয়োগ
                </span>
                <p className="text-xs text-indigo-100 font-medium mt-0.5">
                  {lang === 'bn' ? selectedFraction.bnGarmentUsage : selectedFraction.garmentUsage}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2.5">
              {TAPE_FRACTIONS.map((f) => {
                const isSelected = selectedFraction.fraction === f.fraction;
                return (
                  <button
                    key={f.fraction}
                    type="button"
                    onClick={() => setSelectedFraction(f)}
                    className={`p-2.5 rounded-xl border text-center transition ${
                      isSelected
                        ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-500 ring-2 ring-indigo-500/20'
                        : 'bg-slate-50/80 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border-slate-200/80 dark:border-slate-700'
                    }`}
                  >
                    <span
                      className={`text-base font-black font-mono block ${
                        isSelected ? 'text-indigo-700 dark:text-indigo-300' : 'text-slate-800 dark:text-white'
                      }`}
                    >
                      {f.fraction}
                    </span>
                    <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 block">
                      {f.cm} cm
                    </span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">{f.mm} mm</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div
              className={`bg-white dark:bg-slate-900 p-6 rounded-2xl border shadow-xs space-y-4 transition-all duration-300 ${
                flashKey === 'inch-cm'
                  ? 'ring-2 ring-indigo-500 border-indigo-400'
                  : 'border-slate-200/80 dark:border-slate-800'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                    {lang === 'bn' ? 'যেকোনো মাপ রূপান্তর (Inch ⇄ CM)' : 'Custom Inch <-> CM Converter'}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => triggerCalcResult('inch-cm')}
                  className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
                >
                  ওকে (OK)
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    ইঞ্চি (Inches)
                  </label>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={customInch}
                    onChange={(e) => handleInchChange(e.target.value)}
                    className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 text-base font-mono font-bold text-slate-900 dark:text-white outline-none"
                  />
                </div>
                <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    সেন্টিমিটার (CM)
                  </label>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={customCm}
                    onChange={(e) => handleCmChange(e.target.value)}
                    className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 text-base font-mono font-bold text-indigo-600 dark:text-indigo-400 outline-none"
                  />
                </div>
              </div>
            </div>

            <div
              className={`bg-white dark:bg-slate-900 p-6 rounded-2xl border shadow-xs space-y-4 transition-all duration-300 ${
                flashKey === 'gsm-oz'
                  ? 'ring-2 ring-purple-500 border-purple-400'
                  : 'border-slate-200/80 dark:border-slate-800'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Scale className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                    {lang === 'bn' ? 'কাপড়ের ওজন (GSM ⇄ Oz/yd²)' : 'Fabric Weight (GSM <-> Oz/yd²)'}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => triggerCalcResult('gsm-oz')}
                  className="px-3 py-1 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold cursor-pointer"
                >
                  ওকে (OK)
                </button>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row items-center gap-4">
                <div className="flex-1 w-full">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    GSM (গ্রাম প্রতি বর্গমিটার):
                  </label>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={inputGsm}
                    onChange={(e) => handleGsmChange(e.target.value)}
                    className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 text-base font-mono font-bold text-slate-900 dark:text-white outline-none"
                  />
                </div>
                <ArrowRightLeft className="w-4 h-4 text-slate-400 shrink-0" />
                <div className="flex-1 w-full">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Oz / yd² (ডেনিম/ওভেন আউন্স):
                  </label>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={inputOz}
                    onChange={(e) => handleOzChange(e.target.value)}
                    className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 text-base font-mono font-bold text-purple-700 dark:text-purple-400 outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
          {/* =========================================================================
              TAB 6: BANGLADESH LABOR LAW SALARY, OT, BONUS & GRATUITY CALCULATOR
          ========================================================================== */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* °C <-> °F Heat Press & Curing Temp */}
            <div
              className={`bg-white dark:bg-slate-900 p-5 rounded-2xl border shadow-xs space-y-3 transition-all duration-300 ${
                flashKey === 'temp-conv' ? 'ring-2 ring-rose-500 border-rose-400' : 'border-slate-200/80 dark:border-slate-800'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">হিট প্রেস / ফিউজিং তাপমাত্রা (°C ⇄ °F)</h4>
                <button type="button" onClick={() => triggerCalcResult('temp-conv')} className="px-2.5 py-1 rounded-lg bg-rose-600 text-white text-[11px] font-bold cursor-pointer">
                  ওকে
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div>
                  <label className="text-slate-600 dark:text-slate-300 block mb-1 font-semibold">সেলসিয়াস (°C)</label>
                  <input type="text" inputMode="decimal" value={inputCelsius} onChange={(e) => handleCelsiusChange(e.target.value)} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 font-mono font-bold text-slate-900 dark:text-white" />
                </div>
                <div>
                  <label className="text-slate-600 dark:text-slate-300 block mb-1 font-semibold">ফারেনহাইট (°F)</label>
                  <input type="text" inputMode="decimal" value={inputFahrenheit} onChange={(e) => handleFahrenheitChange(e.target.value)} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 font-mono font-bold text-rose-600 dark:text-rose-400" />
                </div>
              </div>
            </div>

            {/* Yards <-> Meter */}
            <div
              className={`bg-white dark:bg-slate-900 p-5 rounded-2xl border shadow-xs space-y-3 transition-all duration-300 ${
                flashKey === 'yds-m' ? 'ring-2 ring-blue-500 border-blue-400' : 'border-slate-200/80 dark:border-slate-800'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">গজ ও মিটার রূপান্তর (Yards ⇄ Meter)</h4>
                <button type="button" onClick={() => triggerCalcResult('yds-m')} className="px-2.5 py-1 rounded-lg bg-blue-600 text-white text-[11px] font-bold cursor-pointer">
                  ওকে
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div>
                  <label className="text-slate-600 dark:text-slate-300 block mb-1 font-semibold">গজ (Yards)</label>
                  <input type="text" inputMode="decimal" value={inputYardsConv} onChange={(e) => handleYardsConvChange(e.target.value)} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 font-mono font-bold text-slate-900 dark:text-white" />
                </div>
                <div>
                  <label className="text-slate-600 dark:text-slate-300 block mb-1 font-semibold">মিটার (Meters)</label>
                  <input type="text" inputMode="decimal" value={inputMetersConv} onChange={(e) => handleMetersConvChange(e.target.value)} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 font-mono font-bold text-blue-600 dark:text-blue-400" />
                </div>
              </div>
            </div>

            {/* KG <-> Lbs */}
            <div
              className={`bg-white dark:bg-slate-900 p-5 rounded-2xl border shadow-xs space-y-3 transition-all duration-300 ${
                flashKey === 'kg-lbs' ? 'ring-2 ring-emerald-500 border-emerald-400' : 'border-slate-200/80 dark:border-slate-800'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">ওজন রূপান্তর (KG ⇄ Pounds/Lbs)</h4>
                <button type="button" onClick={() => triggerCalcResult('kg-lbs')} className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-bold cursor-pointer">
                  ওকে
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div>
                  <label className="text-slate-600 dark:text-slate-300 block mb-1 font-semibold">কিলোগ্রাম (KG)</label>
                  <input type="text" inputMode="decimal" value={inputKgConv} onChange={(e) => handleKgConvChange(e.target.value)} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 font-mono font-bold text-slate-900 dark:text-white" />
                </div>
                <div>
                  <label className="text-slate-600 dark:text-slate-300 block mb-1 font-semibold">পাউন্ড (Lbs)</label>
                  <input type="text" inputMode="decimal" value={inputLbsConv} onChange={(e) => handleLbsConvChange(e.target.value)} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 font-mono font-bold text-emerald-600 dark:text-emerald-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'salary' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-5">
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="p-2 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 rounded-xl">
                <Banknote className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  {lang === 'bn'
                    ? 'স্যাম্পল ম্যান (গ্রেড-২) ফিক্সড বেতন ৳১৬,৭০০ ⇄ মোট ৳২৭,৫৭৪, ওভারটাইম (OT), হাজিরা ও ছুটির ক্যালকুলেটর'
                    : 'Sampleman Grade-2 Fixed Salary, Total Payout Reverse Check, OT, Bonus & Leave Calculator'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  বাংলাদেশ শ্রম আইন ও গ্যাজেট সূত্র অনুযায়ী ফিক্সড বেতন (Gross ৳১৬,৭০০) ব্রেকডাউন এবং হাতে পাওয়া মোট বেতন (৳২৭,৫৭৪) এর সম্পূর্ণ হিসাব বের করুন
                </p>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                triggerCalcResult('salary-bla', salaryResultRef);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    ফিক্সড মোট বেতন — Gross (৳)
                  </label>
                  <BnNumberInput
                    min={1000}
                    fallback={16700}
                    value={salGross}
                    onChangeNumber={setSalGross}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-sm font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="font-bold text-indigo-700 dark:text-indigo-300 block mb-1">
                    মাসশেষে হাতে পাওয়া মোট (৳)
                  </label>
                  <BnNumberInput
                    min={0}
                    fallback={27574}
                    value={salReceivedTotal}
                    onChangeNumber={setSalReceivedTotal}
                    className="w-full bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-300 dark:border-indigo-700 rounded-xl p-2.5 text-sm font-mono font-bold text-indigo-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">মোট OT (ঘণ্টা)</label>
                  <BnNumberInput
                    min={0}
                    fallback={0}
                    value={salOtHours}
                    onChangeNumber={setSalOtHours}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-sm font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">হাজিরা বোনাস (৳)</label>
                  <BnNumberInput
                    min={0}
                    fallback={0}
                    value={salAttendBonus}
                    onChangeNumber={setSalAttendBonus}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-sm font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">নাইট / টিফিন / অন্যান্য (৳)</label>
                  <BnNumberInput
                    min={0}
                    fallback={0}
                    value={salNightTiffinBonus}
                    onChangeNumber={setSalNightTiffinBonus}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-sm font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="font-bold text-rose-700 dark:text-rose-400 block mb-1">অনুপস্থিত (দিন)</label>
                  <BnNumberInput
                    min={0}
                    fallback={0}
                    value={salAbsentDays}
                    onChangeNumber={setSalAbsentDays}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-sm font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">বছরে উপস্থিত (দিন)</label>
                  <BnNumberInput
                    min={0}
                    fallback={288}
                    value={salPresentDaysYear}
                    onChangeNumber={setSalPresentDaysYear}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-sm font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">চাকরির বয়স (বছর)</label>
                  <BnNumberInput
                    min={0}
                    fallback={0}
                    value={salServiceYears}
                    onChangeNumber={setSalServiceYears}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-sm font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5 text-[11px]">
                  {[
                    { label: 'স্যাম্পল গ্রেড-২ (৳১৬,৭০০ → ৳২৭,৫৭৪)', gross: 16700, received: 27574, ot: 111, attend: 750 },
                    { label: 'গ্রেড-৪ (৳১২,৫০০)', gross: 12500, received: 17500, ot: 52, attend: 750 },
                    { label: 'গ্রেড-৩ (৳১৩,৫৫০)', gross: 13550, received: 19200, ot: 60, attend: 750 },
                    { label: 'সিনি. অপারেটর (৳১৫,০৫০)', gross: 15050, received: 21500, ot: 65, attend: 750 },
                    { label: 'গ্রেড-১ / সিনি. স্যাম্পল (৳১৮,৫০০)', gross: 18500, received: 29800, ot: 95, attend: 1000 },
                  ].map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => {
                        setSalGross(preset.gross);
                        setSalReceivedTotal(preset.received);
                        setSalOtHours(preset.ot);
                        setSalAttendBonus(preset.attend);
                      }}
                      className={`px-2.5 py-1 rounded-lg border font-bold cursor-pointer ${
                        salGross === preset.gross
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>ওকে · বেতন ও OT হিসাব বের করুন (OK)</span>
                </button>
              </div>
            </form>

            {/* Primary Result Panel */}
            <div
              ref={salaryResultRef}
              className={`bg-slate-900 text-white p-5 rounded-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 transition-all duration-300 ${
                flashKey === 'salary-bla' ? 'ring-4 ring-emerald-400' : ''
              }`}
            >
              <div>
                <span className="text-[11px] text-slate-400 block">ফিক্সড বেতন ব্রেকডাউন (Basic + ভাতা)</span>
                <strong className="text-xl font-mono text-amber-300 block">
                  Basic: ৳{Math.round(salBasic).toLocaleString()}
                </strong>
                <span className="text-[11px] text-slate-300 block">
                  বাড়িভাড়া ৳{Math.round(salHouseRent).toLocaleString()} + স্থায়ী ভাতা ৳{salFixedAllowance.toLocaleString()}
                </span>
                <span className="text-xs text-cyan-300 font-mono block mt-0.5">
                  ১ ঘণ্টা OT রেট = ৳{salOtRateHr.toFixed(2)} (বেসিক÷১০৪)
                </span>
              </div>
              <div className="sm:border-l border-slate-800 sm:pl-4">
                <span className="text-[11px] text-slate-400 block">হাতে পাওয়া বনাম ফিক্সড পার্থক্য</span>
                <strong className="text-xl font-mono text-emerald-400 block">
                  +৳{salReverseExtraCash.toLocaleString()} অতিরিক্ত
                </strong>
                <span className="text-[11px] text-slate-200 block">
                  ৳{salReceivedTotal.toLocaleString()} − ৳{salGross.toLocaleString()} = ৳{salReverseExtraCash.toLocaleString()}
                </span>
                <span className="text-[11px] text-amber-300 font-mono block mt-0.5">
                  গড় দিন প্রতি আয়: ৳{Math.round(salPerDayAverage).toLocaleString()}/দিন
                </span>
              </div>
              <div className="lg:border-l border-slate-800 lg:pl-4">
                <span className="text-[11px] text-slate-400 block">ফরোয়ার্ড OT ও মাসিক প্রাপ্য</span>
                <strong className="text-xl font-mono text-white block">
                  ৳{Math.round(salNetPayable).toLocaleString()}
                </strong>
                <span className="text-[11px] text-emerald-300 block">
                  {salOtHours} ঘণ্টা OT = +৳{Math.round(salTotalOt).toLocaleString()}
                </span>
                <span className="text-[11px] text-rose-300 block">
                  অনুপস্থিতি কর্তন: -৳{Math.round(salAbsentCut).toLocaleString()}
                </span>
              </div>
              <div className="lg:border-l border-slate-800 lg:pl-4">
                <span className="text-[11px] text-slate-400 block">বোনাস, ইনক্রিমেন্ট, ছুটি ও সার্ভিস</span>
                <strong className="text-sm font-mono text-amber-300 block mt-0.5">
                  ঈদ বোনাস: ৳{Math.round(salBasic).toLocaleString()} · ১ বছর পর (৫%): ৳{salNextYearGross.toLocaleString()}
                </strong>
                <span className="text-xs font-mono text-white block mt-0.5">
                  ছুটি ({(salPresentDaysYear / 18).toFixed(1)} দিন): ৳{Math.round(salEarnedLeaveCash).toLocaleString()}
                </span>
                <span className="text-xs font-mono text-cyan-300 block">
                  সার্ভিস বেনিফিট ({Math.floor(salServiceYears)} বছর): ৳{Math.round(salServiceBenefit).toLocaleString()}
                </span>
              </div>
            </div>

            {/* Detailed Step-by-Step Reverse Breakdown Box for Sampleman Grade-2 */}
            <div className="p-4 sm:p-5 rounded-2xl bg-indigo-50/80 dark:bg-indigo-950/35 border border-indigo-200 dark:border-indigo-900 space-y-2.5 text-xs">
              <div className="font-extrabold text-indigo-950 dark:text-indigo-200">
                সহজ হিসাবে বুঝুন — ফিক্সড ৳{salGross.toLocaleString()} টাকা থেকে কীভাবে মোট ৳{salReceivedTotal.toLocaleString()} টাকা হলো?
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-slate-700 dark:text-slate-200">
                <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-indigo-100 dark:border-slate-800">
                  <strong className="text-indigo-700 dark:text-indigo-300 block mb-1">ধাপ ১: মূল বেতন (Basic) ও OT রেট</strong>
                  <p className="leading-relaxed">
                    চিকিৎসা ৳৭৫০ + যাতায়াত ৳৪৫০ + খাদ্য ৳১,২৫০ = <strong>৳২,৪৫০</strong> বাদ দিয়ে দেড় দিয়ে ভাগ করলে মূল বেতন (Basic) = <strong>৳{Math.round(salBasic).toLocaleString()}</strong>। তাই ১ ঘণ্টা ওভারটাইম রেট = {Math.round(salBasic)} ÷ ১০৪ = <strong>৳{salOtRateHr.toFixed(2)} টাকা</strong>।
                  </p>
                </div>
                <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-indigo-100 dark:border-slate-800">
                  <strong className="text-emerald-700 dark:text-emerald-300 block mb-1">ধাপ ২: বাড়তি টাকার উৎস যাচাই</strong>
                  <p className="leading-relaxed">
                    মোট ৳{salReceivedTotal.toLocaleString()} থেকে ফিক্সড ৳{salGross.toLocaleString()} বাদ দিলে বাড়তি আসে <strong>৳{salReverseExtraCash.toLocaleString()}</strong>। হাজিরা (৳{salAttendBonus.toLocaleString()}) ও নাইট/টিফিন (৳{salNightTiffinBonus.toLocaleString()}) বাদ দিলে বাকি <strong>৳{Math.round(salReverseOtCashAfterBonus).toLocaleString()}</strong> আসে ওভারটাইম থেকে।
                  </p>
                </div>
                <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-indigo-100 dark:border-slate-800">
                  <strong className="text-amber-700 dark:text-amber-300 block mb-1">ধাপ ৩: মোট কত ঘণ্টা OT হয়েছে?</strong>
                  <p className="leading-relaxed">
                    হাজিরা বোনাসসহ হিসাব করলে আপনার ওভারটাইম হয়েছে প্রায় <strong>{salReverseOtHrsAfterBonus.toFixed(1)} ঘণ্টা</strong> (আর বোনাস ছাড়া শুধু OT ধরলে <strong>{salReverseTotalOtHrs.toFixed(1)} ঘণ্টা</strong>)। বেতন স্লিপের OT ঘণ্টার সাথে এই সংখ্যাটি মিলিয়ে নিন!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
