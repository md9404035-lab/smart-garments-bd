import React from 'react';
import { TimingVisualKey } from '../data/machineTimingAndParts';
import { Language } from '../utils/translations';

interface TimingVisualDiagramProps {
  visualKey: TimingVisualKey;
  lang: Language;
}

export const TimingVisualDiagram: React.FC<TimingVisualDiagramProps> = ({ visualKey, lang }) => {
  const isBn = lang === 'bn';

  return (
    <div className="bg-slate-950 rounded-xl border border-slate-800 p-3 flex flex-col justify-between h-full">
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-300">
          {isBn ? 'মেকানিকাল টাইমিং ডায়াগ্রাম (mm মাপ)' : 'Timing Clearance Schematic (mm)'}
        </span>
        <span className="text-[10px] font-mono text-emerald-400 font-bold">
          {visualKey.toUpperCase()}
        </span>
      </div>

      <div className="w-full aspect-[4/3] bg-slate-900/90 rounded-lg border border-slate-800 flex items-center justify-center overflow-hidden p-1.5">
        {(visualKey === 'snls' || visualKey === 'digital_snls') && (
          <svg viewBox="0 0 360 250" className="w-full h-full" role="img" aria-label="SNLS & Digital Lockstitch Hook Timing Diagram">
            <defs>
              <marker id="arr-amber" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 Z" fill="#fbbf24" />
              </marker>
              <marker id="arr-cyan" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 Z" fill="#38bdf8" />
              </marker>
            </defs>
            {/* Throat Plate & Electronic/Manual Feed Dog */}
            <rect x="20" y="96" width="128" height="10" rx="2" fill="#475569" />
            <rect x="204" y="96" width="136" height="10" rx="2" fill="#475569" />
            <path d="M90 96 L94 87 L102 96 L106 87 L114 96 L118 87 L124 96 Z" fill={visualKey === 'digital_snls' ? '#38bdf8' : '#94a3b8'} />
            <text x="20" y="80" fill="#cbd5e1" fontSize="10" fontWeight="bold">
              {visualKey === 'digital_snls'
                ? isBn ? 'ডিজিটাল স্টেপ-ফিড: ০.৭–১.০ mm (জিরো লোকাস)' : 'Stepper Feed: 0.7-1.0mm (Digital Home)'
                : isBn ? 'থ্রোট প্লেট / ফিড ডগ: ০.৮–১.০ mm' : 'Feed Dog: 0.8-1.0mm above plate'}
            </text>

            {/* Needle & Scarf */}
            <rect x="166" y="16" width="12" height="148" rx="4" fill="#e2e8f0" />
            <path d="M178 134 Q173 145 178 156 L178 134 Z" fill="#0f172a" />
            <ellipse cx="172" cy="158" rx="2.5" ry="6" fill="#0f172a" />
            <polygon points="166,164 178,164 172,184" fill="#cbd5e1" />

            <path d="M172 156 C192 146 196 168 175 162" fill="none" stroke="#38bdf8" strokeWidth="2.5" />

            <circle cx="222" cy="172" r="44" fill="none" stroke="#64748b" strokeWidth="3" strokeDasharray="6 4" />
            <path d="M181 146 C198 138 232 142 246 168 C252 184 236 212 208 212 L208 192 C226 192 232 174 222 162 C214 152 195 152 181 146 Z" fill="#f59e0b" opacity="0.88" />
            <circle cx="181" cy="146" r="3" fill="#fef08a" />

            <line x1="145" y1="184" x2="145" y2="160" stroke="#fbbf24" strokeWidth="2" markerEnd="url(#arr-amber)" />
            <line x1="138" y1="184" x2="164" y2="184" stroke="#64748b" strokeDasharray="3 3" />
            <text x="16" y="176" fill="#fbbf24" fontSize="11" fontWeight="bold">
              {isBn ? 'নিডেল রাইজ ২.০–২.২ mm' : 'Needle Rise 2.0-2.2mm'}
            </text>
            <text x="16" y="191" fill="#94a3b8" fontSize="9.5">
              {visualKey === 'digital_snls'
                ? isBn ? '(Maintenance মোডে হুক মিলান)' : '(Set in Maintenance Mode)'
                : isBn ? '(BDC থেকে উপরে উঠার সময়)' : '(from Bottom Dead Center)'}
            </text>

            <line x1="215" y1="132" x2="184" y2="144" stroke="#38bdf8" strokeWidth="1.8" markerEnd="url(#arr-cyan)" />
            <rect x="206" y="110" width="142" height="26" rx="5" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="1" />
            <text x="214" y="126" fill="#e0f2fe" fontSize="10.5" fontWeight="bold">
              {isBn ? 'গ্যাপ: 0.05 – 0.08 mm' : 'Gap: 0.05 - 0.08 mm'}
            </text>

            <text x="184" y="232" fill="#e2e8f0" fontSize="10" fontWeight="bold">
              {visualKey === 'digital_snls'
                ? isBn ? 'শর্ট-টেইল কাটার: ২.৫–৩.০ mm টেইল' : 'Short-Tail Trimmer: 2.5-3.0mm'
                : isBn ? 'হুক পয়েন্ট স্কার্ফের মাঝামাঝি' : 'Hook tip 1.0-1.2mm above eye'}
            </text>
          </svg>
        )}

        {visualKey === 'twin_needle' && (
          <svg viewBox="0 0 360 250" className="w-full h-full" role="img" aria-label="2-Needle Split Bar Timing Schematic">
            {/* Gauge Block */}
            <rect x="116" y="12" width="128" height="22" rx="4" fill="#334155" />
            <text x="128" y="27" fill="#e2e8f0" fontSize="10" fontWeight="bold">
              {isBn ? 'গেজ: ১/৪" (6.4mm) স্প্লিট বার' : 'Gauge: 1/4" Split-Bar Clutch'}
            </text>

            {/* Twin Parallel Needles */}
            <rect x="130" y="34" width="10" height="114" rx="3" fill="#e2e8f0" />
            <rect x="220" y="34" width="10" height="114" rx="3" fill="#e2e8f0" />
            <polygon points="130,148 140,148 135,164" fill="#cbd5e1" />
            <polygon points="220,148 230,148 225,164" fill="#cbd5e1" />

            {/* Throat plate */}
            <rect x="20" y="92" width="96" height="9" rx="2" fill="#475569" />
            <rect x="152" y="92" width="56" height="9" rx="2" fill="#475569" />
            <rect x="244" y="92" width="96" height="9" rx="2" fill="#475569" />

            {/* Left & Right Vertical Rotary Hooks */}
            <circle cx="96" cy="176" r="34" fill="none" stroke="#f59e0b" strokeWidth="4" />
            <path d="M128 148 A34 34 0 0 1 114 202 L98 188 A16 16 0 0 0 112 152 Z" fill="#f59e0b" />
            <circle cx="264" cy="176" r="34" fill="none" stroke="#f59e0b" strokeWidth="4" />
            <path d="M232 148 A34 34 0 0 0 246 202 L262 188 A16 16 0 0 1 248 152 Z" fill="#f59e0b" />

            <text x="16" y="76" fill="#fbbf24" fontSize="10.5" fontWeight="bold">
              {isBn ? 'দুই নিডেলই সমান লেভেল (২.০–২.২mm রাইজ)' : 'Equal Level: 2.0-2.2mm Rise'}
            </text>
            <text x="16" y="232" fill="#38bdf8" fontSize="10.5" fontWeight="bold">
              {isBn ? 'বাম ও ডান উভয় হুক গ্যাপ: 0.05 – 0.08 mm সমান' : 'Both Left & Right Hook Gap: 0.05-0.08mm'}
            </text>
          </svg>
        )}

        {visualKey === 'kansai' && (
          <svg viewBox="0 0 360 250" className="w-full h-full" role="img" aria-label="Kansai Multi-Needle Timing Schematic">
            {/* 4-Needle Row */}
            {[94, 128, 162, 196].map((nx, idx) => (
              <g key={idx}>
                <rect x={nx} y="20" width="7" height="114" rx="2" fill="#e2e8f0" />
                <polygon points={`${nx},134 ${nx + 7},134 ${nx + 3.5},148`} fill="#cbd5e1" />
                <path d={`M${nx + 8} 138 L${nx + 32} 162 L${nx + 28} 168 L${nx + 5} 144 Z`} fill="#38bdf8" />
              </g>
            ))}

            {/* Level check line */}
            <line x1="80" y1="148" x2="220" y2="148" stroke="#fbbf24" strokeDasharray="4 2" strokeWidth="1.5" />
            <text x="20" y="70" fill="#fbbf24" fontSize="10" fontWeight="bold">
              {isBn ? 'সব নিডেল সমান লাইনে (২.৪–২.৮ mm রাইজ)' : 'In-Line Rise: 2.4-2.8mm'}
            </text>

            {/* Throat plate & Rear Puller Roller */}
            <rect x="20" y="96" width="60" height="8" rx="2" fill="#475569" />
            <rect x="218" y="96" width="122" height="8" rx="2" fill="#475569" />
            <circle cx="292" cy="70" r="24" fill="#64748b" stroke="#94a3b8" strokeWidth="3" strokeDasharray="5 3" />
            <text x="242" y="38" fill="#34d399" fontSize="10" fontWeight="bold">
              {isBn ? 'রিয়ার পুলার রোলার' : 'Rear Puller Roller'}
            </text>

            <text x="20" y="206" fill="#38bdf8" fontSize="10.5" fontWeight="bold">
              {isBn ? 'মাল্টি-লুপার ↔ নিডেল স্কার্ফ: 0.05 – 0.10 mm' : 'Multi-Looper Gap: 0.05-0.10mm'}
            </text>
            <text x="20" y="226" fill="#cbd5e1" fontSize="9.5">
              {isBn ? 'ফিড ডগ ও পুলার স্পিড সিঙ্ক (ওয়েস্টব্যান্ড ইলাস্টিক সমান টান)' : 'Sync feed dog & puller speed for twist-free waistband'}
            </text>
          </svg>
        )}

        {visualKey === 'zigzag' && (
          <svg viewBox="0 0 360 250" className="w-full h-full" role="img" aria-label="Industrial Zigzag Timing Schematic">
            {/* Wide oval plate */}
            <rect x="20" y="96" width="90" height="10" rx="2" fill="#475569" />
            <rect x="250" y="96" width="90" height="10" rx="2" fill="#475569" />
            <rect x="110" y="102" width="140" height="4" fill="#334155" />

            {/* Left Throw & Right Throw Needles */}
            <rect x="128" y="18" width="10" height="130" rx="3" fill="#94a3b8" stroke="#e2e8f0" strokeDasharray="3 2" />
            <rect x="222" y="18" width="10" height="130" rx="3" fill="#e2e8f0" />
            {/* Zigzag swing double arrow */}
            <line x1="142" y1="54" x2="218" y2="54" stroke="#fbbf24" strokeWidth="2.5" />
            <text x="126" y="42" fill="#fbbf24" fontSize="10.5" fontWeight="bold">
              {isBn ? 'সর্বোচ্চ জিগজ্যাগ (8–10mm)' : 'Max Swing (8-10mm)'}
            </text>

            {/* Rotary hook positioned for both swings */}
            <circle cx="180" cy="170" r="40" fill="none" stroke="#f59e0b" strokeWidth="4" strokeDasharray="6 3" />
            <path d="M226 144 A40 40 0 1 1 136 164 L154 166 A22 22 0 1 0 212 150 Z" fill="#f59e0b" opacity="0.9" />

            <text x="20" y="82" fill="#cbd5e1" fontSize="10" fontWeight="bold">
              {isBn ? 'বাম থ্রো' : 'Left Throw'}
            </text>
            <text x="242" y="82" fill="#34d399" fontSize="10" fontWeight="bold">
              {isBn ? 'ডান থ্রো (২.২mm)' : 'Right (2.2mm)'}
            </text>
            <text x="20" y="228" fill="#38bdf8" fontSize="10.5" fontWeight="bold">
              {isBn ? 'বাম ও ডান উভয় থ্রোতে হুক গ্যাপ: 0.05 – 0.08 mm' : 'Even 0.05-0.08mm gap on BOTH L/R swings'}
            </text>
          </svg>
        )}

        {visualKey === 'pattern_ams' && (
          <svg viewBox="0 0 360 250" className="w-full h-full" role="img" aria-label="Programmable X-Y Pattern Sewing Schematic">
            {/* Acrylic X-Y Cassette */}
            <rect x="34" y="78" width="292" height="16" rx="4" fill="#38bdf8" opacity="0.3" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="42" y="70" fill="#bae6fd" fontSize="10" fontWeight="bold">
              {isBn ? 'X-Y অ্যাক্রিলিক ক্যাসেট জিগ (হোম পজিশন 0.0mm)' : 'X-Y Cassette Jig (Home Calibration 0.0mm)'}
            </text>

            {/* Needle & Intermediate Presser Foot */}
            <rect x="174" y="16" width="11" height="134" rx="3" fill="#e2e8f0" />
            <rect x="160" y="96" width="39" height="10" rx="2" fill="#a78bfa" />
            <text x="210" y="114" fill="#c4b5fd" fontSize="9.5" fontWeight="bold">
              {isBn ? 'ইন্টারমিডিয়েট ফুট: ০.৫mm' : 'Interm. Foot: 0.5mm'}
            </text>

            {/* Throat plate & 2x Large Hook */}
            <rect x="44" y="116" width="116" height="8" rx="2" fill="#475569" />
            <rect x="200" y="116" width="116" height="8" rx="2" fill="#475569" />
            <circle cx="180" cy="176" r="38" fill="none" stroke="#f59e0b" strokeWidth="4" />
            <path d="M180 138 A38 38 0 0 1 214 192 L198 182 A20 20 0 0 0 180 156 Z" fill="#f59e0b" />

            <text x="20" y="148" fill="#fbbf24" fontSize="10.5" fontWeight="bold">
              {isBn ? 'রাইজ: ২.০–২.৪mm' : 'Rise: 2.0-2.4mm'}
            </text>
            <text x="20" y="232" fill="#38bdf8" fontSize="10.5" fontWeight="bold">
              {isBn ? '২x বড় হুক গ্যাপ: 0.05 – 0.08 mm | শর্ট নাইফ ১.৫mm' : '2x Hook Gap: 0.05-0.08mm | Short Knife'}
            </text>
          </svg>
        )}

        {visualKey === 'overlock' && (
          <svg viewBox="0 0 360 250" className="w-full h-full" role="img" aria-label="Overlock Looper Timing Diagram">
            {/* Twin Needles */}
            <rect x="132" y="16" width="8" height="122" rx="3" fill="#e2e8f0" />
            <rect x="162" y="16" width="8" height="122" rx="3" fill="#e2e8f0" />
            <polygon points="132,138 140,138 136,154" fill="#cbd5e1" />
            <polygon points="162,138 170,138 166,154" fill="#cbd5e1" />

            {/* Throat plate & Height line */}
            <rect x="16" y="88" width="110" height="8" rx="2" fill="#475569" />
            <rect x="180" y="88" width="160" height="8" rx="2" fill="#475569" />
            <line x1="115" y1="92" x2="115" y2="152" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="3 2" />
            <text x="18" y="114" fill="#fbbf24" fontSize="10" fontWeight="bold">
              {isBn ? 'হাইট: ৯.৫–১০.৫ mm' : 'Bar Height: 9.8mm'}
            </text>

            {/* Lower Looper swinging right */}
            <path d="M38 188 Q96 172 152 142 L156 149 Q104 185 48 202 Z" fill="#38bdf8" />
            <circle cx="154" cy="145" r="3" fill="#bae6fd" />
            {/* 3.2-3.5mm swing back bracket */}
            <line x1="136" y1="158" x2="136" y2="178" stroke="#f87171" strokeDasharray="3 2" />
            <line x1="96" y1="158" x2="96" y2="178" stroke="#f87171" strokeDasharray="3 2" />
            <line x1="96" y1="170" x2="136" y2="170" stroke="#f87171" strokeWidth="2" />
            <text x="20" y="218" fill="#38bdf8" fontSize="10.5" fontWeight="bold">
              {isBn ? 'লোয়ার লুপার সুইং: ৩.২–৩.৫ mm' : 'Lower Looper Swing: 3.2-3.5mm'}
            </text>

            {/* Upper Looper crossing */}
            <path d="M292 42 Q232 62 182 110 L176 102 Q226 50 286 30 Z" fill="#34d399" />
            <text x="202" y="130" fill="#34d399" fontSize="10" fontWeight="bold">
              {isBn ? 'আপার লুপার ক্রস (0.1–0.2mm)' : 'Upper Looper Cross'}
            </text>

            {/* Knives */}
            <rect x="242" y="96" width="38" height="22" rx="2" fill="#94a3b8" />
            <polygon points="246,72 282,72 266,92 246,92" fill="#f59e0b" />
            <text x="228" y="152" fill="#fbbf24" fontSize="10" fontWeight="bold">
              {isBn ? 'নাইফ বাইট: ০.৫–১.০ mm' : 'Knife Overlap: 0.5-1.0mm'}
            </text>
          </svg>
        )}

        {(visualKey === 'flatlock' || visualKey === 'foa') && (
          <svg viewBox="0 0 360 250" className="w-full h-full" role="img" aria-label="Flatlock & FOA Looper Schematic">
            {/* 3 Needles */}
            <rect x="116" y="14" width="7" height="122" rx="3" fill="#e2e8f0" />
            <rect x="144" y="14" width="7" height="122" rx="3" fill="#e2e8f0" />
            <rect x="172" y="14" width="7" height="122" rx="3" fill="#e2e8f0" />
            <polygon points="116,136 123,136 119.5,150" fill="#cbd5e1" />
            <polygon points="144,136 151,136 147.5,150" fill="#cbd5e1" />
            <polygon points="172,136 179,136 175.5,150" fill="#cbd5e1" />

            {/* Top Cover Spreader */}
            <path d="M235 44 L170 68 L173 74 L240 52 Z" fill="#a78bfa" />
            <text x="195" y="34" fill="#c4b5fd" fontSize="10" fontWeight="bold">
              {visualKey === 'foa'
                ? isBn ? 'FOA ল্যাপ সিম ফোল্ডার + পুলার' : 'Lap Seam Folder + Puller'
                : isBn ? 'স্প্রেডার হাইট: ৫.৫–৬.০ mm' : 'Spreader Height: 5.5-6.0mm'}
            </text>

            {/* Throat plate */}
            <rect x="20" y="94" width="88" height="8" rx="2" fill="#475569" />
            <rect x="192" y="94" width="148" height="8" rx="2" fill="#475569" />

            {/* Underbed Looper */}
            <path d="M292 178 C242 178 190 156 122 142 L120 150 C186 168 238 190 292 190 Z" fill="#38bdf8" />
            {/* Rear needle guard */}
            <rect x="108" y="128" width="76" height="6" rx="2" fill="#f59e0b" opacity="0.85" />

            <text x="20" y="130" fill="#fbbf24" fontSize="9.5" fontWeight="bold">
              {isBn ? 'গার্ড: 0.05mm' : 'Guard: 0.05mm'}
            </text>
            <text x="18" y="210" fill="#38bdf8" fontSize="10.5" fontWeight="bold">
              {visualKey === 'foa'
                ? isBn ? 'লুপার ↔ নিডেল গ্যাপ: 0.05–0.08mm (অ্যাভয়েড ০.৩–০.৫)' : 'Looper Gap: 0.05-0.08mm'
                : isBn ? 'লুপার ব্যাক সুইং: ৩.৩–৩.৫mm | গ্যাপ: 0.05–0.10mm' : 'Back Swing: 3.3-3.5mm | Gap: 0.05-0.10mm'}
            </text>
            <text x="18" y="228" fill="#34d399" fontSize="10" fontWeight="bold">
              {isBn ? 'ফিড ডগ: ০.৮–১.২mm | নিডেল হাইট: ১০.৮–১১.২mm' : 'Bar Height: 10.8-11.2mm | Feed: 0.8-1.2mm'}
            </text>
          </svg>
        )}

        {(visualKey === 'bartack' || visualKey === 'buttonhole') && (
          <svg viewBox="0 0 360 250" className="w-full h-full" role="img" aria-label="Bartack & Buttonhole Schematic">
            {/* Work Clamp */}
            <rect x="74" y="64" width="60" height="12" rx="3" fill="#64748b" />
            <rect x="224" y="64" width="60" height="12" rx="3" fill="#64748b" />
            <text x="22" y="54" fill="#cbd5e1" fontSize="10" fontWeight="bold">
              {visualKey === 'bartack'
                ? isBn ? 'X-Y ওয়ার্ক ক্ল্যাম্প (১৩–১৭mm লিফট)' : 'X-Y Clamp (13-17mm lift)'
                : isBn ? 'বাম-ডান জিগজ্যাগ ও ক্ল্যাম্প প্লেট' : 'L/R Zigzag & Clamp Plate'}
            </text>

            {/* Left & Right Zigzag Needle positions */}
            <rect x="150" y="18" width="9" height="126" rx="3" fill="#e2e8f0" />
            <rect x="196" y="18" width="9" height="126" rx="3" fill="#94a3b8" strokeDasharray="3 2" />

            {/* Chisel Knife for buttonhole */}
            {visualKey === 'buttonhole' && (
              <g>
                <rect x="172" y="24" width="12" height="58" fill="#f43f5e" opacity="0.85" />
                <polygon points="172,82 184,82 178,94" fill="#fda4af" />
                <text x="218" y="96" fill="#fda4af" fontSize="9.5" fontWeight="bold">
                  {isBn ? 'চিজেল নাইফ (>০.৪mm গ্যাপ)' : 'Chisel Drop (>0.4mm)'}
                </text>
              </g>
            )}

            {/* Throat Plate */}
            <rect x="24" y="102" width="112" height="10" rx="2" fill="#475569" />
            <rect x="222" y="102" width="112" height="10" rx="2" fill="#475569" />

            {/* Oscillating Shuttle Hook */}
            <path d="M134 176 A44 44 0 1 1 222 176 L202 176 A24 24 0 1 0 154 176 Z" fill="#f59e0b" opacity="0.9" />
            <circle cx="154" cy="144" r="3.5" fill="#fef08a" />

            <text x="24" y="148" fill="#fbbf24" fontSize="10" fontWeight="bold">
              {isBn ? 'রাইজ ২.০ mm' : '2.0mm Rise'}
            </text>
            <text x="24" y="220" fill="#38bdf8" fontSize="10.5" fontWeight="bold">
              {visualKey === 'buttonhole'
                ? isBn ? 'উভয় থ্রো গ্যাপ: 0.05–0.08mm (ডানে টাইমিং)' : 'Both L/R Throw Gap: 0.05-0.08mm'
                : isBn ? 'শাটল হুক গ্যাপ: 0.05mm | ল্যাচ: 0.5mm' : 'Shuttle Gap: 0.05mm | Latch: 0.5mm'}
            </text>
          </svg>
        )}

        {visualKey === 'normal_brother_juki' && (
          <svg viewBox="0 0 360 250" className="w-full h-full" role="img" aria-label="Brother vs Juki Normal SNLS Timing Schematic">
            {/* Juki Needle Bar (Left) */}
            <rect x="64" y="18" width="16" height="140" rx="4" fill="#e2e8f0" />
            <line x1="60" y1="88" x2="84" y2="88" stroke="#fbbf24" strokeWidth="2.5" />
            <line x1="60" y1="108" x2="84" y2="108" stroke="#38bdf8" strokeWidth="2.5" />
            <text x="20" y="64" fill="#fbbf24" fontSize="10.5" fontWeight="bold">Juki DDL (২.০ mm)</text>
            <text x="16" y="182" fill="#38bdf8" fontSize="9.5" fontWeight="bold">
              {isBn ? 'হুক গ্যাপ: ০.০৫–০.০৮ mm' : 'Hook Gap: 0.05-0.08mm'}
            </text>

            {/* Divider */}
            <line x1="180" y1="16" x2="180" y2="210" stroke="#334155" strokeDasharray="4 4" strokeWidth="1.5" />

            {/* Brother Needle Bar (Right) */}
            <rect x="246" y="18" width="16" height="146" rx="4" fill="#cbd5e1" />
            <line x1="242" y1="80" x2="266" y2="80" stroke="#34d399" strokeWidth="2.5" />
            <line x1="242" y1="106" x2="266" y2="106" stroke="#f59e0b" strokeWidth="2.5" />
            <text x="196" y="64" fill="#34d399" fontSize="10.5" fontWeight="bold">Brother DB2 (২.৪ mm)</text>
            <text x="194" y="182" fill="#34d399" fontSize="9.5" fontWeight="bold">
              {isBn ? 'রিটেইনার: ০.৭ mm | গ্যাপ ০.০৮' : 'Retainer: 0.7mm | Gap 0.08'}
            </text>

            <text x="20" y="226" fill="#e2e8f0" fontSize="10" fontWeight="bold">
              {isBn ? 'দ্রষ্টব্য: Juki ২.০ mm ও Brother ২.৪ mm রাইজ আলাদা রিং মার্ক' : 'Note: Juki 2.0mm vs Brother 2.4mm rise ring marks differ'}
            </text>
          </svg>
        )}

        {visualKey === 'pegasus_overlock' && (
          <svg viewBox="0 0 360 250" className="w-full h-full" role="img" aria-label="Pegasus EX5214 Overlock Timing Schematic">
            <rect x="132" y="16" width="8" height="122" rx="3" fill="#e2e8f0" />
            <rect x="162" y="16" width="8" height="122" rx="3" fill="#e2e8f0" />
            <rect x="18" y="88" width="106" height="8" rx="2" fill="#475569" />
            <rect x="182" y="88" width="156" height="8" rx="2" fill="#475569" />

            <text x="16" y="114" fill="#fbbf24" fontSize="10" fontWeight="bold">
              {isBn ? 'Pegasus হাইট: ৯.৫–১০.০ mm' : 'Pegasus Bar: 9.5-10.0mm'}
            </text>

            {/* Tighter 3.0-3.2mm lower looper */}
            <path d="M40 186 Q98 170 152 142 L156 149 Q104 182 48 198 Z" fill="#34d399" />
            <line x1="100" y1="168" x2="136" y2="168" stroke="#f87171" strokeWidth="2" />
            <text x="16" y="218" fill="#34d399" fontSize="10.5" fontWeight="bold">
              {isBn ? 'Pegasus লোয়ার সুইং: ৩.০–৩.২ mm' : 'Pegasus Lower Swing: 3.0-3.2mm'}
            </text>
            <text x="18" y="236" fill="#38bdf8" fontSize="9.5" fontWeight="bold">
              {isBn ? '(Juki থেকে ০.৩ mm কম — ০.০৫ mm গার্ড স্পর্শ)' : '(Tighter than Juki — Front Guard 0.05mm)'}
            </text>
          </svg>
        )}

        {visualKey === 'cylinder_bed' && (
          <svg viewBox="0 0 360 250" className="w-full h-full" role="img" aria-label="Cylinder Bed Interlock Timing Schematic">
            {/* Tubular cylinder free arm outline */}
            <rect x="20" y="96" width="210" height="44" rx="18" fill="#334155" stroke="#64748b" strokeWidth="2" />
            <text x="32" y="122" fill="#e2e8f0" fontSize="10" fontWeight="bold">
              {isBn ? 'সিলিন্ডার আর্ম (টিউবুলার স্লিভ / বটম হ্যাম)' : 'Cylinder Free-Arm (Sleeve/Hem)'}
            </text>

            {/* 3 Needles */}
            <rect x="122" y="16" width="6" height="84" rx="2" fill="#e2e8f0" />
            <rect x="148" y="16" width="6" height="84" rx="2" fill="#e2e8f0" />
            <rect x="174" y="16" width="6" height="84" rx="2" fill="#e2e8f0" />

            {/* Underbed looper + Rear guard */}
            <path d="M292 178 C240 178 192 156 126 144 L124 152 C188 168 238 190 292 190 Z" fill="#38bdf8" />
            <text x="20" y="198" fill="#fbbf24" fontSize="10.5" fontWeight="bold">
              {isBn ? 'ব্যাক সুইং: Pegasus ৩.১–৩.৩ | Juki ৩.৩–৩.৫ mm' : 'Swing: Pegasus 3.1-3.3 | Juki 3.3-3.5mm'}
            </text>
            <text x="20" y="220" fill="#38bdf8" fontSize="10" fontWeight="bold">
              {isBn ? 'নিডেল হাইট: ১০.৫–১১.২ mm | গার্ড: ০.০৫ mm' : 'Height: 10.5-11.2mm | Rear Guard: 0.05mm'}
            </text>
          </svg>
        )}

        {visualKey === 'flatbed_coverstitch' && (
          <svg viewBox="0 0 360 250" className="w-full h-full" role="img" aria-label="Flatbed Coverstitch Neck Binding Schematic">
            {/* Flat table bed */}
            <rect x="16" y="96" width="328" height="14" rx="3" fill="#475569" />
            <text x="24" y="128" fill="#cbd5e1" fontSize="10" fontWeight="bold">
              {isBn ? 'ফ্ল্যাটবেড টেবিল + কলার/নেক বাইন্ডিং ফোল্ডার' : 'Flush Flatbed + Neck Binding Folder'}
            </text>

            {/* Binding Folder */}
            <path d="M226 66 L290 66 L290 92 L212 92 Z" fill="#a78bfa" opacity="0.8" />
            <text x="204" y="54" fill="#c4b5fd" fontSize="9.5" fontWeight="bold">
              {isBn ? 'ফোল্ডার গ্যাপ: ২–৩ mm' : 'Folder Mouth: 2-3mm'}
            </text>

            {/* 3 Needles */}
            <rect x="128" y="16" width="6" height="90" rx="2" fill="#e2e8f0" />
            <rect x="150" y="16" width="6" height="90" rx="2" fill="#e2e8f0" />
            <rect x="172" y="16" width="6" height="90" rx="2" fill="#e2e8f0" />

            <path d="M286 176 L130 144 L128 152 L286 186 Z" fill="#38bdf8" />
            <text x="20" y="206" fill="#fbbf24" fontSize="10.5" fontWeight="bold">
              {isBn ? 'হাইট: ১০.৮–১১.০ mm | স্প্রেডার: ৫.৫ mm' : 'Height: 10.8-11.0mm | Spreader: 5.5mm'}
            </text>
            <text x="20" y="226" fill="#34d399" fontSize="10" fontWeight="bold">
              {isBn ? 'লুপার ↔ নিডেল: 0.05–0.08 mm | Diff Feed: ১.১–১.৩' : 'Looper Gap: 0.05-0.08mm | Diff: 1.1-1.3'}
            </text>
          </svg>
        )}

        {visualKey === 'picot_blindstitch' && (
          <svg viewBox="0 0 360 250" className="w-full h-full" role="img" aria-label="Picot & Blindstitch Timing Schematic">
            {/* Curved Blindstitch / Picot Needle */}
            <path d="M126 30 Q186 42 204 114 L194 116 Q178 54 124 40 Z" fill="#e2e8f0" />
            <text x="20" y="34" fill="#fbbf24" fontSize="10" fontWeight="bold">
              {isBn ? 'বাঁকা নিডেল (LW×6T / 2SDT-4D)' : 'Curved Needle (LWx6T / Picot)'}
            </text>

            {/* Rib / Plunger dial */}
            <circle cx="176" cy="144" r="18" fill="#64748b" stroke="#38bdf8" strokeWidth="2" />
            <text x="210" y="148" fill="#38bdf8" fontSize="10" fontWeight="bold">
              {isBn ? 'প্লাঞ্জার গভীরতা (১–৫)' : 'Plunger Dial (1-5)'}
            </text>

            {/* Crochet Looper & Shell loops */}
            <path d="M276 84 L196 112 L202 120 L282 94 Z" fill="#f59e0b" />
            <path d="M40 184 Q56 164 72 184 Q88 164 104 184 Q120 164 136 184 Q152 164 168 184" fill="none" stroke="#34d399" strokeWidth="3" />
            <text x="20" y="222" fill="#34d399" fontSize="10.5" fontWeight="bold">
              {isBn ? 'ক্রোশে লুপার ↔ নিডেল গ্যাপ: 0.05–0.10 mm' : 'Crochet Looper Gap: 0.05-0.10mm'}
            </text>
          </svg>
        )}
      </div>

      <p className="text-[11px] text-slate-300 mt-2 leading-snug">
        {isBn
          ? 'হলুদ/নীল পয়েন্ট দেখে ফিলার গেজ (Feeler Gauge) দিয়ে মিলিমিটার (mm) ক্লিয়ারেন্স যাচাই করুন।'
          : 'Verify highlighted millimeter (mm) clearances with a calibrated feeler gauge.'}
      </p>
    </div>
  );
};
