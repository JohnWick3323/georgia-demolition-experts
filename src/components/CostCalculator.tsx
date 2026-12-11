import { useMemo, useState } from 'react';
import { Calculator, Phone, ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { calculatorPresets, type CalculatorProjectKey } from '../data/costs';

interface CostCalculatorProps {
  defaultProject?: CalculatorProjectKey;
  phoneDisplay?: string;
  phoneHref?: string;
  quoteTargetId?: string;
}

const fmtCurrency = (n: number): string => {
  const rounded = n >= 1000 ? Math.round(n / 100) * 100 : Math.round(n / 50) * 50;
  return '$' + rounded.toLocaleString('en-US');
};

export default function CostCalculator({
  defaultProject = 'house-demolition',
  phoneDisplay = '(888) 643-4199',
  phoneHref = 'tel:+18886434199',
  quoteTargetId = 'calculator-quote-form',
}: CostCalculatorProps) {
  const [projectKey, setProjectKey] = useState<CalculatorProjectKey>(defaultProject);
  const activePreset = useMemo(
    () => calculatorPresets.find((p) => p.key === projectKey) ?? calculatorPresets[0],
    [projectKey]
  );

  const [unitsMap, setUnitsMap] = useState<Record<CalculatorProjectKey, number>>(() =>
    Object.fromEntries(calculatorPresets.map((p) => [p.key, p.defaultUnits])) as Record<CalculatorProjectKey, number>
  );
  const [optionMap, setOptionMap] = useState<Record<CalculatorProjectKey, string>>(() =>
    Object.fromEntries(calculatorPresets.map((p) => [p.key, p.options[0].id])) as Record<CalculatorProjectKey, string>
  );
  const [tightAccess, setTightAccess] = useState(false);
  const [surveyAllowance, setSurveyAllowance] = useState(false);

  const units = unitsMap[activePreset.key] ?? activePreset.defaultUnits;
  const selectedOptionId = optionMap[activePreset.key] ?? activePreset.options[0].id;
  const selectedOption =
    activePreset.options.find((o) => o.id === selectedOptionId) ?? activePreset.options[0];

  const estimate = useMemo(() => {
    const baseLow = activePreset.baseMobilizationLow + units * activePreset.lowRatePerUnit;
    const baseHigh = activePreset.baseMobilizationHigh + units * activePreset.highRatePerUnit;
    let low = baseLow + selectedOption.lowAdd;
    let high = baseHigh + selectedOption.highAdd;
    if (tightAccess) {
      low *= 1.12;
      high *= 1.18;
    }
    if (surveyAllowance && (activePreset.key === 'house-demolition' || activePreset.key === 'mobile-home')) {
      low += 900;
      high += 2400;
    }
    return {
      low: Math.max(1500, Math.round(low / 100) * 100),
      high: Math.max(2200, Math.round(high / 100) * 100),
    };
  }, [activePreset, units, selectedOption, tightAccess, surveyAllowance]);

  const formattedUnits =
    activePreset.key === 'land-clearing'
      ? `${(units / 10).toFixed(1)} acres`
      : activePreset.key === 'mobile-home'
      ? `${units} linear ft`
      : `${units.toLocaleString('en-US')} sq ft`;

  const scrollToQuote = () => {
    const el = document.getElementById(quoteTargetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.location.href = '/contact/';
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-neutral-200 shadow-xl overflow-hidden">
      {/* Header */}
      <div className="px-6 py-5 border-b border-neutral-100 flex flex-wrap items-center justify-between gap-3 bg-neutral-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary-600 text-white flex items-center justify-center shrink-0">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-heading font-bold text-lg text-neutral-900">
              Georgia Demolition &amp; Sitework Budget Estimator
            </h3>
            <p className="text-xs text-neutral-500 font-body">
              Select your project scope to preview typical market planning ranges across Georgia
            </p>
          </div>
        </div>
        <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-primary-50 text-primary-700 font-heading">
          Free Planning Tool
        </span>
      </div>

      {/* Project type tabs */}
      <div className="px-6 pt-5 pb-3 border-b border-neutral-100">
        <span className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-2.5 font-heading">
          1. Choose Project Type
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {calculatorPresets.map((preset) => {
            const active = preset.key === activePreset.key;
            return (
              <button
                key={preset.key}
                type="button"
                onClick={() => setProjectKey(preset.key)}
                className={`text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all font-heading ${
                  active
                    ? 'border-primary-600 bg-primary-50 text-primary-700 shadow-sm'
                    : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300 hover:bg-neutral-50'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Controls + Live Output */}
      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-6">
          {/* Size slider */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <label htmlFor="calc-size-range" className="text-sm font-semibold text-neutral-800 font-heading">
                2. {activePreset.unitName}
              </label>
              <span className="px-3 py-1 rounded-lg bg-neutral-900 text-white text-sm font-bold font-heading">
                {formattedUnits}
              </span>
            </div>
            <input
              id="calc-size-range"
              type="range"
              min={activePreset.unitMin}
              max={activePreset.unitMax}
              step={activePreset.unitStep}
              value={units}
              onChange={(e) =>
                setUnitsMap((prev) => ({ ...prev, [activePreset.key]: Number(e.target.value) }))
              }
              className="w-full accent-[#C41C1C] cursor-pointer h-2 bg-neutral-200 rounded-lg"
            />
            <div className="flex justify-between text-[11px] text-neutral-400 mt-1 font-body">
              <span>
                {activePreset.key === 'land-clearing'
                  ? `${(activePreset.unitMin / 10).toFixed(1)} ac`
                  : `${activePreset.unitMin.toLocaleString('en-US')}`}
              </span>
              <span>
                {activePreset.key === 'land-clearing'
                  ? `${(activePreset.unitMax / 10).toFixed(1)} ac`
                  : `${activePreset.unitMax.toLocaleString('en-US')}`}
              </span>
            </div>
          </div>

          {/* Scope Option */}
          <div>
            <span className="block text-sm font-semibold text-neutral-800 mb-2 font-heading">
              3. {activePreset.optionLabel}
            </span>
            <div className="space-y-2">
              {activePreset.options.map((opt) => {
                const isSelected = opt.id === selectedOption.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setOptionMap((prev) => ({ ...prev, [activePreset.key]: opt.id }))}
                    className={`w-full text-left px-4 py-2.5 rounded-xl border text-sm transition-all flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'border-primary-600 bg-primary-50/70 text-neutral-900 font-medium'
                        : 'border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50'
                    }`}
                  >
                    <span className="font-body">{opt.label}</span>
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-primary-600 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Conditional Georgia Modifiers */}
          <div className="space-y-2 pt-1">
            <span className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 font-heading">
              Site Conditions (Optional)
            </span>
            <label className="flex items-start gap-2.5 text-sm text-neutral-700 cursor-pointer font-body">
              <input
                type="checkbox"
                checked={tightAccess}
                onChange={(e) => setTightAccess(e.target.checked)}
                className="mt-0.5 rounded border-neutral-300 accent-[#C41C1C]"
              />
              <span>Tight urban driveway, narrow gate, or steep slope access (+12–18% allowance)</span>
            </label>
            {(activePreset.key === 'house-demolition' || activePreset.key === 'mobile-home') && (
              <label className="flex items-start gap-2.5 text-sm text-neutral-700 cursor-pointer font-body">
                <input
                  type="checkbox"
                  checked={surveyAllowance}
                  onChange={(e) => setSurveyAllowance(e.target.checked)}
                  className="mt-0.5 rounded border-neutral-300 accent-[#C41C1C]"
                />
                <span>Include asbestos inspection &amp; clearance allowance (older Georgia structures)</span>
              </label>
            )}
          </div>
        </div>

        {/* Result Card */}
        <div className="lg:col-span-5 bg-neutral-900 text-white rounded-2xl p-6 space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary-400 font-heading mb-1">
              Estimated Georgia Budget Range
            </p>
            <div className="font-heading font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
              {fmtCurrency(estimate.low)} &ndash; {fmtCurrency(estimate.high)}
            </div>
            <p className="text-xs text-neutral-400 mt-2 leading-relaxed font-body">
              {activePreset.summaryNote}
            </p>
          </div>

          <div className="border-t border-white/10 pt-4 space-y-2 text-xs text-neutral-300 font-body">
            <div className="flex items-center justify-between">
              <span className="text-neutral-400">Selected Scope:</span>
              <span className="font-semibold text-white text-right">{activePreset.label}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-neutral-400">Size Entered:</span>
              <span className="font-semibold text-white">{formattedUnits}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-neutral-400 shrink-0">Related Guide:</span>
              <a href={activePreset.guideHref} className="text-primary-400 hover:text-primary-300 underline text-right">
                Detailed cost breakdown →
              </a>
            </div>
          </div>

          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              onClick={scrollToQuote}
              className="w-full py-3.5 px-5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-heading font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer"
            >
              Lock In Exact Written Quote
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={phoneHref}
              className="w-full py-3 px-5 rounded-xl border border-white/20 hover:bg-white/10 text-white font-heading font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4 text-primary-400" />
              Call {phoneDisplay}
            </a>
          </div>

          <p className="text-[11px] text-neutral-400 leading-relaxed flex items-start gap-1.5 font-body">
            <Info className="w-3.5 h-3.5 text-neutral-400 shrink-0 mt-0.5" />
            <span>
              Market planning range only. Final firm quote follows an on-site property inspection,
              utility check, and disposal confirmation.
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
