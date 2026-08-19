import React, { useState } from 'react';
import { useUI } from '../../context/UIContext';
import { X, Ruler, CheckCircle2, Zap, Shield, Sparkles } from 'lucide-react';

export const SizeCalculatorModal = () => {
  const { isSizeCalcOpen, setIsSizeCalcOpen } = useUI();

  const [heightCm, setHeightCm] = useState(175);
  const [weightKg, setWeightKg] = useState(74);
  const [fitPreference, setFitPreference] = useState('competition'); // 'competition' or 'regular'
  const [gearType, setGearType] = useState('rashguard'); // 'rashguard' or 'shorts'

  if (!isSizeCalcOpen) return null;

  // Calculate recommended size based on BMI and combat fit guidelines
  const getRecommendedSize = () => {
    // Height & weight logic for fight compression gear
    if (gearType === 'rashguard') {
      if (weightKg < 62) return fitPreference === 'competition' ? 'S' : 'M';
      if (weightKg <= 73) return fitPreference === 'competition' ? 'M' : 'L';
      if (weightKg <= 85) return fitPreference === 'competition' ? 'L' : 'XL';
      if (weightKg <= 96) return fitPreference === 'competition' ? 'XL' : '2XL';
      return '3XL';
    } else {
      // Fight shorts (waist consideration)
      if (weightKg < 64) return 'S'; // 30"
      if (weightKg <= 75) return 'M'; // 32"
      if (weightKg <= 86) return 'L'; // 34"
      if (weightKg <= 98) return 'XL'; // 36"
      return '2XL'; // 38"
    }
  };

  const recommendedSize = getRecommendedSize();

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-xl bg-[#0d0d16] border border-combat-700 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={() => setIsSizeCalcOpen(false)}
          className="absolute top-4 right-4 p-2 text-combat-400 hover:text-white bg-combat-900 rounded-full border border-combat-750 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="space-y-1.5 mb-6">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-gold-metallic">
            <Ruler className="w-4 h-4" />
            <span>ATHLETE FIT ENGINE</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-wide">
            COMBAT SIZE CALCULATOR
          </h2>
          <p className="text-xs text-combat-400">
            Enter your height and weight to get the exact tournament-grade recommendation.
          </p>
        </div>

        {/* Form Controls */}
        <div className="space-y-5">
          
          {/* Gear Type Toggle */}
          <div className="grid grid-cols-2 gap-2 p-1 bg-combat-900 rounded-xl border border-combat-800">
            <button
              onClick={() => setGearType('rashguard')}
              className={`py-2 text-xs font-mono font-bold rounded-lg transition-all ${
                gearType === 'rashguard'
                  ? 'bg-red-combat text-white shadow-neon-red'
                  : 'text-combat-400 hover:text-white'
              }`}
            >
              🥋 Rashguards / Tops
            </button>
            <button
              onClick={() => setGearType('shorts')}
              className={`py-2 text-xs font-mono font-bold rounded-lg transition-all ${
                gearType === 'shorts'
                  ? 'bg-red-combat text-white shadow-neon-red'
                  : 'text-combat-400 hover:text-white'
              }`}
            >
              ⚡ Fight Shorts
            </button>
          </div>

          {/* Height Slider */}
          <div className="space-y-2 bg-combat-850 p-4 rounded-xl border border-combat-750">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-combat-400 uppercase font-bold">Athlete Height:</span>
              <span className="text-white font-bold">{heightCm} cm ({Math.floor(heightCm / 30.48)}' {Math.round((heightCm % 30.48) / 2.54)}")</span>
            </div>
            <input
              type="range"
              min={150}
              max={205}
              value={heightCm}
              onChange={(e) => setHeightCm(Number(e.target.value))}
              className="w-full accent-red-combat cursor-pointer bg-combat-700"
            />
          </div>

          {/* Weight Slider */}
          <div className="space-y-2 bg-combat-850 p-4 rounded-xl border border-combat-750">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-combat-400 uppercase font-bold">Athlete Weight:</span>
              <span className="text-white font-bold">{weightKg} kg ({(weightKg * 2.20462).toFixed(1)} lbs)</span>
            </div>
            <input
              type="range"
              min={50}
              max={120}
              value={weightKg}
              onChange={(e) => setWeightKg(Number(e.target.value))}
              className="w-full accent-gold-champ cursor-pointer bg-combat-700"
            />
          </div>

          {/* Fit Preference (For Rashguards) */}
          {gearType === 'rashguard' && (
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-combat-400 uppercase font-bold">
                Fit Preference:
              </label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button
                  onClick={() => setFitPreference('competition')}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    fitPreference === 'competition'
                      ? 'border-red-combat bg-red-combat/15 text-white font-bold'
                      : 'border-combat-750 bg-combat-850 text-combat-400 hover:text-white'
                  }`}
                >
                  <div className="font-bold text-white">Competition Snug</div>
                  <div className="text-[10px] text-combat-400 mt-0.5">Second-skin feel (IBJJF/Grappling)</div>
                </button>

                <button
                  onClick={() => setFitPreference('regular')}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    fitPreference === 'regular'
                      ? 'border-red-combat bg-red-combat/15 text-white font-bold'
                      : 'border-combat-750 bg-combat-850 text-combat-400 hover:text-white'
                  }`}
                >
                  <div className="font-bold text-white">Comfort Training</div>
                  <div className="text-[10px] text-combat-400 mt-0.5">Slightly relaxed gym training fit</div>
                </button>
              </div>
            </div>
          )}

          {/* AI Result Card */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-[#141424] via-combat-900 to-[#1f101d] border-2 border-red-500/60 shadow-neon-red flex items-center justify-between">
            <div>
              <div className="text-[11px] font-mono text-emerald-400 font-bold uppercase flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Recommended Optimal Size:</span>
              </div>
              <div className="text-3xl font-black text-white font-mono mt-1">
                SIZE {recommendedSize}
              </div>
              <div className="text-[11px] text-combat-400 mt-0.5">
                {gearType === 'rashguard'
                  ? fitPreference === 'competition'
                    ? 'Perfect tight compression lock for No-Gi sparring.'
                    : 'Comfortable everyday athletic cut.'
                  : 'Tailored for unrestricted 180° leg extension.'}
              </div>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-red-combat text-white flex items-center justify-center font-heading text-3xl font-black shadow-lg">
              {recommendedSize}
            </div>
          </div>

          <button
            onClick={() => setIsSizeCalcOpen(false)}
            className="w-full py-3 bg-combat-800 hover:bg-combat-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-colors"
          >
            Apply & Return to Shopping
          </button>

        </div>

      </div>
    </div>
  );
};
