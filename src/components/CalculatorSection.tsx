import React, { useEffect, useState } from 'react';
import { RotateCcw, Calculator, Sparkles, Check } from 'lucide-react';
import { Gender } from '../data/bodyShapes';
import {
  InputMode,
  MeasurementsInput,
  QUIZ_QUESTIONS,
  Unit,
} from '../utils/calculator';
import {
  MeasurementGuideSvg,
  MeasurementZone,
} from './MeasurementGuideSvg';
import { QuizVisualSvg } from './BodySilhouetteSvg';

interface CalculatorSectionProps {
  gender: Gender;
  onGenderChange: (gender: Gender) => void;
  mode: InputMode;
  onModeChange: (mode: InputMode) => void;
  unit: Unit;
  onUnitChange: (unit: Unit) => void;
  measurements: MeasurementsInput;
  onMeasurementChange: (field: keyof MeasurementsInput, rawValue: string) => void;
  quizAnswers: Record<string, string>;
  onQuizAnswer: (questionId: string, optionId: string) => void;
  onResetAll: () => void;
  onJumpToResults: () => void;
}

export const CalculatorSection: React.FC<CalculatorSectionProps> = ({
  gender,
  onGenderChange,
  mode,
  onModeChange,
  unit,
  onUnitChange,
  measurements,
  onMeasurementChange,
  quizAnswers,
  onQuizAnswer,
  onResetAll,
  onJumpToResults,
}) => {
  const [activeZone, setActiveZone] = useState<MeasurementZone>(
    gender === 'women' ? 'bustOrChest' : 'shoulders'
  );

  useEffect(() => {
    setActiveZone(gender === 'women' ? 'bustOrChest' : 'shoulders');
  }, [gender]);

  const questions = QUIZ_QUESTIONS[gender];
  const answeredCount = questions.filter((q) => Boolean(quizAnswers[q.id])).length;

  const formatInputVal = (val: number | undefined): string => {
    if (val === undefined || Number.isNaN(val)) return '';
    return String(val);
  };

  const fields: {
    key: keyof MeasurementsInput;
    zone: MeasurementZone;
    label: string;
    optional?: boolean;
    placeholder: string;
  }[] =
    gender === 'women'
      ? [
          {
            key: 'bustOrChest',
            zone: 'bustOrChest',
            label: 'Bust',
            placeholder: unit === 'in' ? '36' : '91.5',
          },
          {
            key: 'waist',
            zone: 'waist',
            label: 'Waist',
            placeholder: unit === 'in' ? '27' : '68.5',
          },
          {
            key: 'hips',
            zone: 'hips',
            label: 'Hips',
            placeholder: unit === 'in' ? '37' : '94',
          },
          {
            key: 'shoulders',
            zone: 'shoulders',
            label: 'Shoulders',
            optional: true,
            placeholder: unit === 'in' ? 'e.g. 39' : 'e.g. 99',
          },
        ]
      : [
          {
            key: 'shoulders',
            zone: 'shoulders',
            label: 'Shoulders',
            placeholder: unit === 'in' ? '46' : '117',
          },
          {
            key: 'bustOrChest',
            zone: 'bustOrChest',
            label: 'Chest',
            placeholder: unit === 'in' ? '41' : '104',
          },
          {
            key: 'waist',
            zone: 'waist',
            label: 'Waist',
            placeholder: unit === 'in' ? '33' : '84',
          },
          {
            key: 'hips',
            zone: 'hips',
            label: 'Hips',
            placeholder: unit === 'in' ? '39' : '99',
          },
        ];

  return (
    <section
      id="calculator-tool"
      className="bg-white border border-stone-200 rounded-2xl shadow-sm p-4 sm:p-7"
    >
      {/* Top Toolbar: Stacked cleanly on mobile */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-5 border-b border-stone-200">
        {/* Input Mode Tabs */}
        <div
          role="tablist"
          aria-label="Calculator input mode"
          className="inline-flex p-1 bg-[#F4F1EA] rounded-xl border border-stone-200/80 w-full sm:w-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'measurements'}
            onClick={() => onModeChange('measurements')}
            className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-2.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'measurements'
                ? 'bg-white text-[#18181B] shadow-xs'
                : 'text-stone-600 hover:text-[#18181B]'
            }`}
          >
            <Calculator className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#B45309] shrink-0" />
            <span>Exact Measurements</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'quiz'}
            onClick={() => onModeChange('quiz')}
            className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-2.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'quiz'
                ? 'bg-white text-[#18181B] shadow-xs'
                : 'text-stone-600 hover:text-[#18181B]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#B45309] shrink-0" />
            <span>60-Second Quiz</span>
          </button>
        </div>

        {/* Gender Toggle + Reset */}
        <div className="flex items-center justify-between sm:justify-end gap-3">
          <div
            role="group"
            aria-label="Select profile style"
            className="inline-flex p-1 bg-[#F4F1EA] rounded-xl border border-stone-200/80"
          >
            <button
              type="button"
              onClick={() => {
                onGenderChange('women');
                setActiveZone('bustOrChest');
              }}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                gender === 'women'
                  ? 'bg-[#18181B] text-[#FAF9F6]'
                  : 'text-stone-600 hover:text-[#18181B]'
              }`}
            >
              Women
            </button>
            <button
              type="button"
              onClick={() => {
                onGenderChange('men');
                setActiveZone('shoulders');
              }}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                gender === 'men'
                  ? 'bg-[#18181B] text-[#FAF9F6]'
                  : 'text-stone-600 hover:text-[#18181B]'
              }`}
            >
              Men
            </button>
          </div>

          <button
            type="button"
            onClick={onResetAll}
            title="Reset saved measurements and quiz choices"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-stone-600 hover:text-[#18181B] border border-stone-200 rounded-lg hover:bg-stone-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {mode === 'measurements' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 items-stretch">
          {/* Left Column: Inputs & Unit Toggle */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <div>
                  <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#18181B]">
                    {gender === 'women' ? "Women's Proportions" : "Men's Proportions"}
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-600 mt-0.5">
                    Enter your measurements for instant ratio analysis.
                  </p>
                </div>

                {/* in / cm Unit Toggle */}
                <div
                  role="group"
                  aria-label="Measurement unit"
                  className="inline-flex p-1 bg-[#F4F1EA] rounded-lg border border-stone-200 shrink-0"
                >
                  <button
                    type="button"
                    onClick={() => onUnitChange('in')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      unit === 'in'
                        ? 'bg-white text-[#18181B] shadow-xs'
                        : 'text-stone-600 hover:text-[#18181B]'
                    }`}
                  >
                    in
                  </button>
                  <button
                    type="button"
                    onClick={() => onUnitChange('cm')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      unit === 'cm'
                        ? 'bg-white text-[#18181B] shadow-xs'
                        : 'text-stone-600 hover:text-[#18181B]'
                    }`}
                  >
                    cm
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {fields.map((f) => {
                  const isFocused = activeZone === f.zone;
                  const value = measurements[f.key];
                  return (
                    <div
                      key={f.key}
                      onMouseEnter={() => setActiveZone(f.zone)}
                      className={`rounded-xl border p-3.5 transition-colors ${
                        isFocused
                          ? 'border-[#B45309] bg-[#FAF9F6]'
                          : 'border-stone-200 bg-white hover:border-stone-300'
                      }`}
                    >
                      <div className="flex items-baseline justify-between mb-1.5">
                        <label
                          htmlFor={`measure-${f.key}`}
                          className="text-sm font-semibold text-[#18181B]"
                        >
                          {f.label}
                        </label>
                        {f.optional && (
                          <span className="text-xs font-medium text-stone-500">
                            Optional
                          </span>
                        )}
                      </div>
                      <div className="relative flex items-center">
                        <input
                          id={`measure-${f.key}`}
                          type="number"
                          inputMode="decimal"
                          step="0.5"
                          min="1"
                          max="300"
                          value={formatInputVal(value)}
                          placeholder={f.placeholder}
                          onFocus={() => setActiveZone(f.zone)}
                          onChange={(e) => onMeasurementChange(f.key, e.target.value)}
                          className="w-full bg-white border border-stone-200 rounded-lg px-3 py-2.5 pr-11 text-base font-medium tabular-nums text-[#18181B] placeholder:text-stone-400 focus:outline-none focus:border-[#B45309] focus:ring-1 focus:ring-[#B45309]"
                        />
                        <span className="absolute right-3 text-xs font-medium text-stone-500 pointer-events-none">
                          {unit}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Action & Auto-Save Line */}
            <div className="mt-6 pt-4 border-t border-stone-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <p className="text-xs text-stone-500">
                Auto-saved locally · Results update live below
              </p>
              <button
                type="button"
                onClick={onJumpToResults}
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#FAF9F6] bg-[#B45309] hover:bg-[#92400E] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                View Outfit Blueprint
              </button>
            </div>
          </div>

          {/* Right Column: Interactive SVG Measurement Guide */}
          <div className="lg:col-span-5">
            <MeasurementGuideSvg
              gender={gender}
              activeZone={activeZone}
              onSelectZone={setActiveZone}
            />
          </div>
        </div>
      ) : (
        /* Tab 2: 60-Second Visual Quiz */
        <div className="pt-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#18181B]">
                60-Second Visual Silhouette Quiz
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 mt-0.5">
                Pick the closest silhouette—no tape measure needed.
              </p>
            </div>
            <p className="text-xs font-medium text-stone-500 tabular-nums shrink-0">
              {answeredCount} of {questions.length} answered
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {questions.map((q) => {
              const selected = quizAnswers[q.id];
              return (
                <div
                  key={q.id}
                  className="bg-[#FAF9F6] border border-stone-200 rounded-xl p-4 sm:p-5 flex flex-col gap-3"
                >
                  <div>
                    <h3 className="text-sm sm:text-base font-semibold text-[#18181B]">
                      {q.title}
                    </h3>
                    <p className="text-xs text-stone-600 mt-0.5">{q.subtitle}</p>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5">
                    {q.options.map((opt) => {
                      const isChosen = selected === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => onQuizAnswer(q.id, opt.id)}
                          className={`w-full text-left flex items-center gap-3 p-3 rounded-xl border transition-colors cursor-pointer ${
                            isChosen
                              ? 'bg-white border-[#B45309] ring-1 ring-[#B45309]'
                              : 'bg-white border-stone-200 hover:border-stone-300'
                          }`}
                        >
                          <QuizVisualSvg visualKey={opt.visualKey} />
                          <div className="min-w-0 flex-1">
                            <p className="text-xs sm:text-sm font-semibold text-[#18181B]">
                              {opt.label}
                            </p>
                            <p className="text-xs text-stone-500 mt-0.5 leading-snug">
                              {opt.detail}
                            </p>
                          </div>
                          <div
                            className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                              isChosen
                                ? 'bg-[#B45309] border-[#B45309] text-white'
                                : 'border-stone-300 bg-white'
                            }`}
                          >
                            {isChosen && <Check className="w-3 h-3" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <p className="text-xs text-stone-500">
              Weighted scoring updates results live below.
            </p>
            <button
              type="button"
              onClick={onJumpToResults}
              className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#FAF9F6] bg-[#B45309] hover:bg-[#92400E] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              See My Shape Blueprint
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
