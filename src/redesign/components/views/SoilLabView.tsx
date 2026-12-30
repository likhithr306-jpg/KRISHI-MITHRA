import { useMemo, useState } from 'react';
import { DEFAULT_SOIL_INPUTS, IMAGES } from '../../data/krishiData';
import type { SoilInputs } from '../../types';
import { SoilProfileGraphic } from '../AgriScenes';
import SafeImage from '../SafeImage';

function evaluateRange(val: number, low: number, high: number): { label: string; color: string; bar: string } {
  if (val < low) return { label: 'Low', color: 'text-[#B45309] dark:text-[#E59C47]', bar: 'bg-[#E59C47]' };
  if (val > high) return { label: 'High', color: 'text-[#B91C1C] dark:text-[#F07171]', bar: 'bg-[#DC4C4C]' };
  return { label: 'Optimal', color: 'text-[#1B5E3A] dark:text-[#57C287]', bar: 'bg-[#2E9E5B]' };
}

export default function SoilLabView() {
  const [soil, setSoil] = useState<SoilInputs>(DEFAULT_SOIL_INPUTS);

  const phState = evaluateRange(soil.ph, 6.0, 7.5);
  const nState = evaluateRange(soil.nitrogen, 280, 560);
  const pState = evaluateRange(soil.phosphorus, 11, 25);
  const kState = evaluateRange(soil.potassium, 140, 280);
  const ocState = evaluateRange(soil.organicCarbon, 0.5, 1.0);

  const advice = useMemo(() => {
    const notes: string[] = [];
    if (soil.ph < 6.0) {
      notes.push('Slightly acidic soil: incorporate agricultural lime as advised by your soil testing lab before sowing.');
    } else if (soil.ph > 7.5) {
      notes.push('Alkaline tendency: apply farmyard manure (FYM) or gypsum as recommended for your survey plot.');
    } else {
      notes.push('pH sits in the balanced zone for paddy, ragi, maize, and most vegetables.');
    }

    if (soil.nitrogen < 280) {
      notes.push('Nitrogen reads low: split nitrogen applications across basal and vegetative stages instead of one heavy dose.');
    }
    if (soil.phosphorus < 11) {
      notes.push('Phosphorus reads low: apply basal SSP/DAP near the root zone during land preparation.');
    }
    if (soil.potassium < 140) {
      notes.push('Potassium reads low: supplement with MOP to strengthen stem lodging resistance and grain fill.');
    }
    if (soil.organicCarbon < 0.5) {
      notes.push('Organic carbon is below 0.5%: incorporate compost, green manure (sunnhemp), or crop residue.');
    }
    return notes;
  }, [soil]);

  const update = (key: keyof SoilInputs, value: number) => {
    setSoil((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-7">
      <div className="rounded-2xl overflow-hidden bg-gradient-to-r from-[#3D2818] via-[#4A321F] to-[#7C5332] text-white px-6 py-6 sm:px-7 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <SoilProfileGraphic soil={soil} />
          <div>
            <p className="text-xs font-medium text-[#FAD89E]">
              Sample soil report defaults · Adjust sliders with your Soil Health Card values
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-white">
              Soil Lab &amp; Nutrient Guidance
            </h1>
          </div>
        </div>
        <div className="rounded-xl bg-white/12 border border-white/15 px-4 py-2.5 text-left sm:text-right shrink-0">
          <p className="text-xs text-white/80">Current pH</p>
          <p className="font-mono text-xl font-semibold tabular-nums text-[#FDE08D]">
            {soil.ph.toFixed(1)} · {phState.label}
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-7 border border-[#DCE2DA] dark:border-[#24302A] rounded-xl bg-white dark:bg-[#131A16] p-6 space-y-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-[#17211B] dark:text-[#ECF1EE]">
              Soil test values
            </h2>
            <button
              type="button"
              onClick={() => setSoil(DEFAULT_SOIL_INPUTS)}
              className="text-xs font-medium text-[#1B5E3A] dark:text-[#57C287] hover:underline cursor-pointer"
            >
              Reset sample
            </button>
          </div>

          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <label htmlFor="soil-ph" className="font-medium">Soil pH (target 6.0 – 7.5)</label>
                <span className="font-mono tabular-nums">
                  {soil.ph.toFixed(1)} · <span className={phState.color}>{phState.label}</span>
                </span>
              </div>
              <input
                id="soil-ph"
                type="range"
                min="4.5"
                max="9.0"
                step="0.1"
                value={soil.ph}
                onChange={(e) => update('ph', Number(e.target.value))}
                className="w-full accent-[#1B5E3A]"
              />
              <div className="mt-1 h-1.5 rounded-full bg-[#EFECE4] dark:bg-[#2A241E] overflow-hidden">
                <div className={`h-full transition-all ${phState.bar}`} style={{ width: `${((soil.ph - 4.5) / 4.5) * 100}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <label htmlFor="soil-n" className="font-medium">Nitrogen N (kg/ha)</label>
                <span className="font-mono tabular-nums">
                  {soil.nitrogen} · <span className={nState.color}>{nState.label}</span>
                </span>
              </div>
              <input
                id="soil-n"
                type="range"
                min="80"
                max="650"
                step="5"
                value={soil.nitrogen}
                onChange={(e) => update('nitrogen', Number(e.target.value))}
                className="w-full accent-[#1B5E3A]"
              />
              <div className="mt-1 h-1.5 rounded-full bg-[#EFECE4] dark:bg-[#2A241E] overflow-hidden">
                <div className={`h-full transition-all ${nState.bar}`} style={{ width: `${((soil.nitrogen - 80) / 570) * 100}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <label htmlFor="soil-p" className="font-medium">Phosphorus P (kg/ha)</label>
                <span className="font-mono tabular-nums">
                  {soil.phosphorus} · <span className={pState.color}>{pState.label}</span>
                </span>
              </div>
              <input
                id="soil-p"
                type="range"
                min="2"
                max="50"
                step="1"
                value={soil.phosphorus}
                onChange={(e) => update('phosphorus', Number(e.target.value))}
                className="w-full accent-[#1B5E3A]"
              />
              <div className="mt-1 h-1.5 rounded-full bg-[#EFECE4] dark:bg-[#2A241E] overflow-hidden">
                <div className={`h-full transition-all ${pState.bar}`} style={{ width: `${((soil.phosphorus - 2) / 48) * 100}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <label htmlFor="soil-k" className="font-medium">Potassium K (kg/ha)</label>
                <span className="font-mono tabular-nums">
                  {soil.potassium} · <span className={kState.color}>{kState.label}</span>
                </span>
              </div>
              <input
                id="soil-k"
                type="range"
                min="50"
                max="400"
                step="5"
                value={soil.potassium}
                onChange={(e) => update('potassium', Number(e.target.value))}
                className="w-full accent-[#1B5E3A]"
              />
              <div className="mt-1 h-1.5 rounded-full bg-[#EFECE4] dark:bg-[#2A241E] overflow-hidden">
                <div className={`h-full transition-all ${kState.bar}`} style={{ width: `${((soil.potassium - 50) / 350) * 100}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <label htmlFor="soil-oc" className="font-medium">Organic Carbon (%)</label>
                <span className="font-mono tabular-nums">
                  {soil.organicCarbon.toFixed(2)}% · <span className={ocState.color}>{ocState.label}</span>
                </span>
              </div>
              <input
                id="soil-oc"
                type="range"
                min="0.1"
                max="1.5"
                step="0.02"
                value={soil.organicCarbon}
                onChange={(e) => update('organicCarbon', Number(e.target.value))}
                className="w-full accent-[#1B5E3A]"
              />
              <div className="mt-1 h-1.5 rounded-full bg-[#EFECE4] dark:bg-[#2A241E] overflow-hidden">
                <div className={`h-full transition-all ${ocState.bar}`} style={{ width: `${((soil.organicCarbon - 0.1) / 1.4) * 100}%` }} />
              </div>
            </div>
          </div>
        </section>

        <section className="lg:col-span-5 border border-[#DCE2DA] dark:border-[#24302A] rounded-xl bg-white dark:bg-[#131A16] overflow-hidden">
          <div className="h-44">
            <SafeImage
              src={IMAGES.soil}
              alt="Dark fertile agricultural soil in farmer hands"
              className="w-full h-full object-cover"
              fallbackLabel="Soil Health Reference"
            />
          </div>
          <div className="p-6 space-y-4">
            <h2 className="text-base font-semibold text-[#17211B] dark:text-[#ECF1EE]">
              Computed soil guidance
            </h2>
            <ul className="space-y-2.5 text-sm leading-relaxed text-[#45534A] dark:text-[#B1BFB5] list-disc pl-5">
              {advice.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <p className="pt-2 border-t border-[#E7ECE6] dark:border-[#222D27] text-xs text-[#55635A] dark:text-[#9AA89E]">
              General rule-of-thumb guidance only. Always verify dosage rates against an official Soil Health Card.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
