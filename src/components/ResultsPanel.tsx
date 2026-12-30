import React, { useState } from 'react';
import { Download, CheckCircle2, ArrowRight, RefreshCw } from 'lucide-react';
import {
  BodyShapeProfile,
  OccasionTag,
} from '../data/bodyShapes';
import { CalculationResult } from '../utils/calculator';
import { downloadCheatSheetPng } from '../utils/cheatSheetCanvas';
import { BodySilhouetteSvg } from './BodySilhouetteSvg';
import { GarmentIconSvg } from './GarmentIconSvg';

interface ResultsPanelProps {
  profile: BodyShapeProfile;
  result: CalculationResult;
  onNavigate: (path: string) => void;
}

export const ResultsPanel: React.FC<ResultsPanelProps> = ({
  profile,
  result,
  onNavigate,
}) => {
  const [occasionFilter, setOccasionFilter] = useState<'All' | OccasionTag>('All');
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadedNotice, setDownloadedNotice] = useState(false);

  const shapeGuidePath =
    profile.gender === 'women'
      ? `/body-shape/${profile.id}`
      : `/mens-body-shape/${profile.id}`;

  const handleDownloadPng = async () => {
    setIsDownloading(true);
    try {
      await downloadCheatSheetPng(profile, result);
      setDownloadedNotice(true);
      setTimeout(() => setDownloadedNotice(false), 3200);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <section
      id="results-panel"
      aria-labelledby="results-heading"
      className="bg-white border border-stone-200 rounded-2xl shadow-sm p-5 sm:p-8"
    >
      {/* Top Overview Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-8 border-b border-stone-200 items-center">
        {/* Silhouette Card */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center bg-[#FAF9F6] border border-stone-200 rounded-xl p-5">
          <BodySilhouetteSvg
            gender={profile.gender}
            shapeId={profile.id}
            className="w-28 h-52 sm:w-32 sm:h-56"
          />
          <p className="text-xs font-medium text-stone-500 mt-2">
            {profile.gender === 'women' ? "Women's Frame" : "Men's Frame"} · {profile.name}
          </p>
        </div>

        {/* Shape Analysis & Metrics */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
            <span className="font-semibold text-[#B45309]">
              {result.method === 'measurements' ? 'Calculated Match' : 'Visual Quiz Match'}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums font-medium text-[#18181B]">
              {result.confidence}% Match Confidence
            </span>
            <span aria-hidden="true">·</span>
            <span>Runs locally on your device</span>
          </div>

          <div>
            <h2
              id="results-heading"
              className="font-serif text-3xl sm:text-4xl font-semibold text-[#18181B] tracking-tight"
            >
              {profile.name} Body Shape
            </h2>
            <p className="text-sm sm:text-base text-stone-600 mt-2 leading-relaxed">
              {profile.proportionSummary}
            </p>
          </div>

          {/* 3-Metric Proportion Row */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-1">
            <div className="bg-[#FAF9F6] border border-stone-200 rounded-xl p-2.5 sm:p-4 min-w-0">
              <p className="text-[11px] sm:text-xs text-stone-500 truncate">Confidence</p>
              <p className="text-base sm:text-2xl font-semibold text-[#18181B] tabular-nums mt-0.5">
                {result.confidence}%
              </p>
            </div>
            <div className="bg-[#FAF9F6] border border-stone-200 rounded-xl p-2.5 sm:p-4 min-w-0">
              <p className="text-[11px] sm:text-xs text-stone-500 truncate">Waist-to-Hip</p>
              <p className="text-base sm:text-2xl font-semibold text-[#18181B] tabular-nums mt-0.5">
                {result.waistToHipRatio.toFixed(2)}
              </p>
            </div>
            <div className="bg-[#FAF9F6] border border-stone-200 rounded-xl p-2.5 sm:p-4 min-w-0">
              <p className="text-[11px] sm:text-xs text-stone-500 truncate">
                {result.upperLabel}
              </p>
              <p className="text-base sm:text-2xl font-semibold text-[#18181B] tabular-nums mt-0.5">
                {result.upperToLowerRatio.toFixed(2)}
              </p>
            </div>
          </div>

          {/* Core Styling Goal */}
          <div className="bg-[#F4F1EA]/80 border border-stone-200 rounded-xl p-4">
            <p className="text-xs font-semibold text-[#B45309]">Core Styling Goal</p>
            <p className="text-sm sm:text-base font-medium text-[#18181B] mt-1">
              {profile.coreStylingGoal}
            </p>
          </div>

          {/* Action Row: PNG Cheat Sheet + Dedicated Guide */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleDownloadPng}
              disabled={isDownloading}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#FAF9F6] bg-[#18181B] hover:bg-stone-800 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
            >
              {isDownloading ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <Download className="w-4 h-4" />
              )}
              <span>
                {downloadedNotice
                  ? 'Cheat Sheet Saved (PNG)'
                  : 'Download Outfit Cheat Sheet (PNG)'}
              </span>
            </button>

            <a
              href={shapeGuidePath}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(shapeGuidePath);
              }}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#18181B] border border-stone-300 hover:border-[#18181B] rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              <span>Read Full {profile.name} Guide</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Categorized Wardrobe Picks */}
      <div className="pt-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-[#18181B]">
              Personalized Wardrobe Blueprint
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 mt-0.5">
              Cut, fabric, and neckline pairings tuned to {profile.name.toLowerCase()} proportions.
            </p>
          </div>

          {/* Interactive Occasion Filter */}
          <div
            role="group"
            aria-label="Filter outfits by occasion"
            className="inline-flex p-1 bg-[#F4F1EA] rounded-xl border border-stone-200 self-start sm:self-auto"
          >
            {(['All', 'Everyday', 'Work', 'Evening'] as const).map((occ) => (
              <button
                key={occ}
                type="button"
                onClick={() => setOccasionFilter(occ)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  occasionFilter === occ
                    ? 'bg-white text-[#18181B] shadow-xs'
                    : 'text-stone-600 hover:text-[#18181B]'
                }`}
              >
                {occ}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {profile.categories.map((cat) => {
            const visiblePicks =
              occasionFilter === 'All'
                ? cat.picks
                : cat.picks.filter((p) => p.occasion === occasionFilter);

            const displayPicks = visiblePicks.length > 0 ? visiblePicks : cat.picks;

            return (
              <div
                key={cat.key}
                className="bg-[#FAF9F6] border border-stone-200 rounded-xl p-5 flex flex-col gap-3.5"
              >
                <div className="flex items-center gap-3 pb-2.5 border-b border-stone-200/80">
                  <div className="w-9 h-9 rounded-lg bg-white border border-stone-200 flex items-center justify-center shrink-0">
                    <GarmentIconSvg type={cat.iconType} className="w-5 h-5 text-[#B45309]" />
                  </div>
                  <h4 className="text-base font-semibold text-[#18181B]">{cat.label}</h4>
                </div>

                <ul className="space-y-3">
                  {displayPicks.map((pick) => (
                    <li key={pick.name} className="text-sm">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-semibold text-[#18181B]">{pick.name}</span>
                        <span className="text-xs text-stone-500 shrink-0">
                          {pick.occasion}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-stone-600 mt-0.5 leading-relaxed">
                        {pick.fitNote}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Shopping Checklist & Fits to Skip */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-8 mt-8 border-t border-stone-200">
        <div className="bg-[#FAF9F6] border border-stone-200 rounded-xl p-5">
          <h3 className="font-serif text-xl font-semibold text-[#18181B] mb-3">
            Quick Shopping Checklist
          </h3>
          <ul className="space-y-2.5">
            {profile.quickShoppingChecklist.map((tip) => (
              <li key={tip} className="flex items-start gap-2.5 text-sm text-stone-700">
                <CheckCircle2 className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-[#F4F1EA]/70 border border-stone-200 rounded-xl p-5">
          <h3 className="font-serif text-xl font-semibold text-[#18181B] mb-3">
            Fits to Skip (Smart Swaps)
          </h3>
          <ul className="space-y-2.5">
            {profile.fitsToSkip.map((swap) => (
              <li key={swap} className="flex items-start gap-2.5 text-sm text-stone-700">
                <ArrowRight className="w-4 h-4 text-[#18181B] shrink-0 mt-0.5" />
                <span>{swap}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
