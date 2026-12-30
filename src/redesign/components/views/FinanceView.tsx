import { CROP_OPTIONS } from '../../data/krishiData';
import type { FinanceInputs } from '../../types';
import { WheatSheafGraphic } from '../AgriScenes';

interface FinanceViewProps {
  finance: FinanceInputs;
  onChangeFinance: (next: FinanceInputs) => void;
}

export default function FinanceView({ finance, onChangeFinance }: FinanceViewProps) {
  const costPerAcre =
    finance.seedCost +
    finance.fertilizerCost +
    finance.laborCost +
    finance.irrigationCost +
    finance.otherCost;
  const totalCost = costPerAcre * finance.acres;
  const totalYield = finance.yieldPerAcre * finance.acres;
  const grossRevenue = totalYield * finance.expectedPrice;
  const netProfit = grossRevenue - totalCost;
  const breakEvenPrice = totalYield > 0 ? Math.ceil(totalCost / totalYield) : 0;
  const roiPct = totalCost > 0 ? (netProfit / totalCost) * 100 : 0;

  const update = (key: keyof FinanceInputs, value: number | string) => {
    onChangeFinance({ ...finance, [key]: value });
  };

  const applyCropPreset = (cropId: string) => {
    const preset = CROP_OPTIONS.find((c) => c.id === cropId);
    if (!preset) return;
    onChangeFinance({
      ...finance,
      cropId,
      yieldPerAcre: preset.defaultYield,
      expectedPrice: preset.defaultPrice,
    });
  };

  return (
    <div className="space-y-7">
      <div className="rounded-2xl overflow-hidden bg-gradient-to-r from-[#183029] via-[#1F3A32] to-[#2C6B4E] text-white px-6 py-6 sm:px-7 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <WheatSheafGraphic />
          <div>
            <p className="text-xs font-medium text-[#FCE394]">
              Saved locally · Planning estimate before market transport &amp; commission
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-white">
              Season Profit &amp; Break-Even Calculator
            </h1>
          </div>
        </div>
        <div className="rounded-xl bg-white/12 border border-white/15 px-4 py-2.5 text-left sm:text-right shrink-0">
          <p className="text-xs text-white/80">Return on investment</p>
          <p className="font-mono text-xl font-semibold tabular-nums text-[#FDE08D]">
            {roiPct.toFixed(1)}% ROI
          </p>
        </div>
      </div>

      {/* Results Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-[#F0D99B] dark:border-[#493D22] bg-[#FFF5D9] dark:bg-[#241E12] p-5">
          <p className="text-xs font-medium text-[#7A5908] dark:text-[#ECC76B]">Total input cost</p>
          <p className="mt-1.5 font-mono text-xl font-semibold tabular-nums text-[#3D2B03] dark:text-[#F8E2A6]">
            ₹{Math.round(totalCost).toLocaleString('en-IN')}
          </p>
        </div>
        <div className="rounded-xl border border-[#C6DCF5] dark:border-[#23394D] bg-[#EBF3FC] dark:bg-[#131F2A] p-5">
          <p className="text-xs font-medium text-[#1E5288] dark:text-[#7BB4EA]">Gross revenue</p>
          <p className="mt-1.5 font-mono text-xl font-semibold tabular-nums text-[#123357] dark:text-[#CAE3FB]">
            ₹{Math.round(grossRevenue).toLocaleString('en-IN')}
          </p>
        </div>
        <div
          className={`rounded-xl border p-5 ${
            netProfit >= 0
              ? 'border-[#C1E2C9] dark:border-[#22402C] bg-[#EAF5EC] dark:bg-[#132219]'
              : 'border-[#F2C6C6] dark:border-[#4A2525] bg-[#FDEFEF] dark:bg-[#291515]'
          }`}
        >
          <p
            className={`text-xs font-medium ${
              netProfit >= 0
                ? 'text-[#1B5E3A] dark:text-[#6AD199]'
                : 'text-[#A01D1D] dark:text-[#F28B8B]'
            }`}
          >
            Estimated net profit
          </p>
          <p
            className={`mt-1.5 font-mono text-xl font-semibold tabular-nums ${
              netProfit >= 0
                ? 'text-[#124228] dark:text-[#9BE4BC]'
                : 'text-[#7F1414] dark:text-[#F7B2B2]'
            }`}
          >
            {netProfit >= 0 ? '+' : ''}₹{Math.round(netProfit).toLocaleString('en-IN')}
          </p>
        </div>
        <div className="rounded-xl border border-[#DCCDF0] dark:border-[#392B4A] bg-[#F4EEFA] dark:bg-[#1E1728] p-5">
          <p className="text-xs font-medium text-[#5B3A82] dark:text-[#BEA0E6]">Break-even price</p>
          <p className="mt-1.5 font-mono text-xl font-semibold tabular-nums text-[#3A2257] dark:text-[#E0CEFA]">
            ₹{breakEvenPrice.toLocaleString('en-IN')}/q
          </p>
          <p className="text-xs text-[#694A91] dark:text-[#B597DB] font-mono tabular-nums mt-0.5">
            {totalYield.toFixed(1)} q total yield
          </p>
        </div>
      </div>

      {/* Visual Cost vs Revenue Bar & Expense Breakdown */}
      <section className="rounded-xl border border-[#DCE2DA] dark:border-[#24302A] bg-white dark:bg-[#131A16] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-semibold text-[#17211B] dark:text-[#ECF1EE]">
            Cost vs Revenue Visual Balance
          </h2>
          <span className="text-xs font-mono tabular-nums text-[#55635A] dark:text-[#9AA89E]">
            {netProfit >= 0 ? 'Profit zone' : 'Loss warning'} · {roiPct.toFixed(1)}% ROI
          </span>
        </div>

        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="font-medium text-[#7A5908] dark:text-[#ECC76B]">Total Cost</span>
              <span className="font-mono tabular-nums">₹{Math.round(totalCost).toLocaleString('en-IN')}</span>
            </div>
            <div className="h-4 rounded-full bg-[#F4EEE4] dark:bg-[#232018] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#D98200] to-[#F2B729] transition-all duration-500"
                style={{ width: `${Math.max(4, Math.min(100, (totalCost / Math.max(totalCost, grossRevenue, 1)) * 100))}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="font-medium text-[#1B5E3A] dark:text-[#6AD199]">Expected Harvest Revenue</span>
              <span className="font-mono tabular-nums">₹{Math.round(grossRevenue).toLocaleString('en-IN')}</span>
            </div>
            <div className="h-4 rounded-full bg-[#E6EFE8] dark:bg-[#19261E] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#1B5E3A] to-[#4CC77F] transition-all duration-500"
                style={{ width: `${Math.max(4, Math.min(100, (grossRevenue / Math.max(totalCost, grossRevenue, 1)) * 100))}%` }}
              />
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-[#ECEFE9] dark:border-[#222D27] space-y-2">
          <p className="text-xs text-[#55635A] dark:text-[#9AA89E]">Per-acre spend share</p>
          <div className="h-3.5 w-full rounded-full overflow-hidden flex bg-[#ECEFE9] dark:bg-[#222D27]">
            {[
              { value: finance.seedCost, color: 'bg-[#E59C47]', label: 'Seeds' },
              { value: finance.fertilizerCost, color: 'bg-[#2E9E5B]', label: 'Fertilizer' },
              { value: finance.laborCost, color: 'bg-[#2B86C5]', label: 'Labor' },
              { value: finance.irrigationCost, color: 'bg-[#7A59B5]', label: 'Water' },
              { value: finance.otherCost, color: 'bg-[#B86A4C]', label: 'Other' },
            ].map((seg) => (
              <div
                key={seg.label}
                title={`${seg.label}: ₹${seg.value}`}
                className={`${seg.color} transition-all duration-500`}
                style={{ width: `${(seg.value / Math.max(1, costPerAcre)) * 100}%` }}
              />
            ))}
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-[#55635A] dark:text-[#9AA89E]">
            <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#E59C47]" />Seeds</span>
            <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#2E9E5B]" />Fertilizer</span>
            <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#2B86C5]" />Labor</span>
            <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#7A59B5]" />Water</span>
            <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#B86A4C]" />Other</span>
          </div>
        </div>
      </section>

      {/* Inputs */}
      <div className="grid lg:grid-cols-2 gap-6">
        <section className="border border-[#DCE2DA] dark:border-[#24302A] rounded-xl bg-white dark:bg-[#131A16] p-6 space-y-4">
          <h2 className="text-base font-semibold text-[#17211B] dark:text-[#ECF1EE]">
            Plot &amp; harvest assumptions
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="f-crop" className="block text-xs text-[#55635A] dark:text-[#9AA89E] mb-1">
                Crop preset
              </label>
              <select
                id="f-crop"
                value={finance.cropId}
                onChange={(e) => applyCropPreset(e.target.value)}
                className="w-full h-10 px-3 text-sm rounded-lg border border-[#CFD7CE] dark:border-[#2C3A33] bg-[#F6F7F5] dark:bg-[#0E1411]"
              >
                {CROP_OPTIONS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="f-acres" className="block text-xs text-[#55635A] dark:text-[#9AA89E] mb-1">
                Cultivated area (acres)
              </label>
              <input
                id="f-acres"
                type="number"
                min="0.1"
                step="0.5"
                value={finance.acres}
                onChange={(e) => update('acres', Math.max(0.1, Number(e.target.value) || 0.1))}
                className="w-full h-10 px-3 text-sm font-mono tabular-nums rounded-lg border border-[#CFD7CE] dark:border-[#2C3A33] bg-[#F6F7F5] dark:bg-[#0E1411]"
              />
            </div>
            <div>
              <label htmlFor="f-yield" className="block text-xs text-[#55635A] dark:text-[#9AA89E] mb-1">
                Expected yield (quintals/acre)
              </label>
              <input
                id="f-yield"
                type="number"
                min="0"
                step="1"
                value={finance.yieldPerAcre}
                onChange={(e) => update('yieldPerAcre', Math.max(0, Number(e.target.value) || 0))}
                className="w-full h-10 px-3 text-sm font-mono tabular-nums rounded-lg border border-[#CFD7CE] dark:border-[#2C3A33] bg-[#F6F7F5] dark:bg-[#0E1411]"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="f-price" className="block text-xs text-[#55635A] dark:text-[#9AA89E] mb-1">
                Expected selling price (₹ / quintal)
              </label>
              <input
                id="f-price"
                type="number"
                min="0"
                step="50"
                value={finance.expectedPrice}
                onChange={(e) => update('expectedPrice', Math.max(0, Number(e.target.value) || 0))}
                className="w-full h-10 px-3 text-sm font-mono tabular-nums rounded-lg border border-[#CFD7CE] dark:border-[#2C3A33] bg-[#F6F7F5] dark:bg-[#0E1411]"
              />
            </div>
          </div>
        </section>

        <section className="border border-[#DCE2DA] dark:border-[#24302A] rounded-xl bg-white dark:bg-[#131A16] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-[#17211B] dark:text-[#ECF1EE]">
              Cost per acre (₹)
            </h2>
            <span className="font-mono text-xs tabular-nums text-[#55635A] dark:text-[#9AA89E]">
              ₹{costPerAcre.toLocaleString('en-IN')} / ac
            </span>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {(
              [
                ['seedCost', 'Seed / seedlings'],
                ['fertilizerCost', 'Fertilizer & manure'],
                ['laborCost', 'Labor & machinery'],
                ['irrigationCost', 'Irrigation & power'],
                ['otherCost', 'Crop care & misc'],
              ] as const
            ).map(([key, label]) => (
              <div key={key}>
                <label htmlFor={`cost-${key}`} className="block text-xs text-[#55635A] dark:text-[#9AA89E] mb-1">
                  {label}
                </label>
                <input
                  id={`cost-${key}`}
                  type="number"
                  min="0"
                  step="100"
                  value={finance[key]}
                  onChange={(e) => update(key, Math.max(0, Number(e.target.value) || 0))}
                  className="w-full h-10 px-3 text-sm font-mono tabular-nums rounded-lg border border-[#CFD7CE] dark:border-[#2C3A33] bg-[#F6F7F5] dark:bg-[#0E1411]"
                />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
