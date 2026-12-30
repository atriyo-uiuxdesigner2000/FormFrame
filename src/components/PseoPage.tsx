import React, { useState } from 'react';
import { ArrowRight, Calculator, CheckCircle2 } from 'lucide-react';
import {
  Gender,
  getShapeProfile,
  OccasionTag,
} from '../data/bodyShapes';
import { SeoRouteConfig } from '../data/seoRoutes';
import { BodySilhouetteSvg } from './BodySilhouetteSvg';
import { GarmentIconSvg } from './GarmentIconSvg';
import { AdSlot } from './AdSlot';
import { FaqSection } from './FaqSection';

interface PseoPageProps {
  route: SeoRouteConfig;
  onNavigate: (path: string) => void;
  onOpenCalculator: (gender?: Gender) => void;
}

export const PseoPage: React.FC<PseoPageProps> = ({
  route,
  onNavigate,
  onOpenCalculator,
}) => {
  const [occasionFilter, setOccasionFilter] = useState<'All' | OccasionTag>('All');
  const [selectedCategoryKey, setSelectedCategoryKey] = useState<string>(
    route.focusCategoryKey ?? 'all'
  );

  // Comparison view
  if (route.kind === 'comparison' && route.comparison) {
    const comp = route.comparison;
    const leftProfile = getShapeProfile(comp.leftGender, comp.leftShapeId);
    const rightProfile = getShapeProfile(comp.rightGender, comp.rightShapeId);

    const leftPath =
      comp.leftGender === 'women'
        ? `/body-shape/${leftProfile.id}`
        : `/mens-body-shape/${leftProfile.id}`;
    const rightPath =
      comp.rightGender === 'women'
        ? `/body-shape/${rightProfile.id}`
        : `/mens-body-shape/${rightProfile.id}`;

    return (
      <div className="space-y-8">
        {/* Hero Header */}
        <section className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 mb-3">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="hover:text-[#18181B] underline-offset-4 hover:underline"
            >
              Calculator
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-[#B45309] font-medium">Proportion Comparison</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#18181B] tracking-tight text-balance">
            {route.h1}
          </h1>
          <p className="text-base text-stone-600 mt-3 max-w-2xl leading-relaxed">
            {route.subtitle}
          </p>

          {/* Side-by-side Silhouettes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-7">
            {[
              { profile: leftProfile, path: leftPath, takeaway: comp.leftTakeaway },
              { profile: rightProfile, path: rightPath, takeaway: comp.rightTakeaway },
            ].map((item) => (
              <div
                key={item.profile.id}
                className="bg-[#FAF9F6] border border-stone-200 rounded-xl p-5 flex items-center gap-5"
              >
                <BodySilhouetteSvg
                  gender={item.profile.gender}
                  shapeId={item.profile.id}
                  className="w-20 h-36 sm:w-24 sm:h-40 shrink-0"
                />
                <div className="min-w-0">
                  <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#18181B]">
                    {item.profile.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-600 mt-1 leading-relaxed">
                    {item.takeaway}
                  </p>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.path);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B45309] hover:text-[#92400E] mt-3"
                  >
                    <span>Explore {item.profile.name} outfits</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Comparison Table */}
          <div className="mt-8 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-stone-300 text-xs uppercase tracking-wider text-stone-500">
                  <th className="py-3 pr-4 font-semibold">Feature</th>
                  <th className="py-3 px-4 font-semibold text-[#18181B]">
                    {leftProfile.name}
                  </th>
                  <th className="py-3 pl-4 font-semibold text-[#18181B]">
                    {rightProfile.name}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 text-sm">
                {comp.rows.map((row) => (
                  <tr key={row.feature}>
                    <td className="py-3.5 pr-4 font-medium text-[#18181B] align-top">
                      {row.feature}
                    </td>
                    <td className="py-3.5 px-4 text-stone-600 align-top">
                      {row.leftValue}
                    </td>
                    <td className="py-3.5 pl-4 text-stone-600 align-top">
                      {row.rightValue}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* How to Tell */}
          <div className="mt-8 bg-[#F4F1EA]/80 border border-stone-200 rounded-xl p-5">
            <h2 className="font-serif text-xl font-semibold text-[#18181B] mb-2.5">
              How to Tell Which One You Are
            </h2>
            <ul className="space-y-2">
              {comp.howToTell.map((tip) => (
                <li key={tip} className="flex items-start gap-2.5 text-sm text-stone-700">
                  <CheckCircle2 className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Calculator CTA */}
          <div className="mt-7 pt-6 border-t border-stone-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[#18181B]">
                Still deciding between {leftProfile.name} and {rightProfile.name}?
              </p>
              <p className="text-xs text-stone-600 mt-0.5">
                Calculate your exact Waist-to-Hip and Upper-to-Lower ratios privately in seconds.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenCalculator(route.gender)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#FAF9F6] bg-[#B45309] hover:bg-[#92400E] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Calculator className="w-4 h-4" />
              <span>Open Body Shape Calculator</span>
            </button>
          </div>
        </section>

        <AdSlot slotId={`comparison-${route.path}`} />

        <FaqSection title="Comparison FAQs" faqs={route.faqs} />
      </div>
    );
  }

  // Standard Shape or Category pSEO View
  const gender: Gender = route.gender ?? 'women';
  const profile = getShapeProfile(gender, route.shapeId ?? 'hourglass');

  const activeCategoryKey =
    selectedCategoryKey === 'all' && route.focusCategoryKey
      ? route.focusCategoryKey
      : selectedCategoryKey;

  const displayedCategories =
    activeCategoryKey === 'all'
      ? profile.categories
      : profile.categories.filter((c) => c.key === activeCategoryKey);

  return (
    <div className="space-y-8">
      {/* Editorial Intro + Silhouette Card */}
      <section className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 mb-3">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="hover:text-[#18181B] underline-offset-4 hover:underline"
          >
            Calculator
          </a>
          <span aria-hidden="true">/</span>
          <span>{gender === 'women' ? "Women's Style Guide" : "Men's Style Guide"}</span>
          <span aria-hidden="true">/</span>
          <span className="text-[#B45309] font-medium">{profile.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-4">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#18181B] tracking-tight text-balance">
              {route.h1}
            </h1>
            <p className="text-base text-stone-600 leading-relaxed max-w-2xl">
              {route.subtitle}
            </p>
            <p className="text-sm text-stone-700 leading-relaxed max-w-2xl">
              {profile.proportionSummary}
            </p>

            <div className="bg-[#FAF9F6] border border-stone-200 rounded-xl p-4 max-w-2xl">
              <p className="text-xs font-semibold text-[#B45309]">Core Styling Goal</p>
              <p className="text-sm font-medium text-[#18181B] mt-1">
                {profile.coreStylingGoal}
              </p>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenCalculator(gender)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#FAF9F6] bg-[#B45309] hover:bg-[#92400E] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Calculator className="w-4 h-4" />
                <span>Verify Your Ratios in Calculator</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col items-center justify-center bg-[#FAF9F6] border border-stone-200 rounded-xl p-5">
            <BodySilhouetteSvg
              gender={gender}
              shapeId={profile.id}
              className="w-28 h-48 sm:w-32 sm:h-52"
            />
            <ul className="w-full mt-3 pt-3 border-t border-stone-200 space-y-1.5 text-xs text-stone-600">
              {profile.visualCues.map((cue) => (
                <li key={cue} className="flex items-start gap-2">
                  <span className="text-[#B45309] font-bold">·</span>
                  <span>{cue}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Pre-filtered Interactive Outfit Recommendations */}
      <section className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-5 border-b border-stone-200">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#18181B]">
              Curated Wardrobe Picks
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 mt-1">
              Filter by garment category or occasion for {profile.name.toLowerCase()} proportions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Category Filter */}
            <div className="inline-flex flex-wrap p-1 bg-[#F4F1EA] rounded-xl border border-stone-200 gap-1">
              <button
                type="button"
                onClick={() => setSelectedCategoryKey('all')}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  activeCategoryKey === 'all'
                    ? 'bg-white text-[#18181B] shadow-xs'
                    : 'text-stone-600 hover:text-[#18181B]'
                }`}
              >
                All Categories
              </button>
              {profile.categories.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setSelectedCategoryKey(cat.key)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    activeCategoryKey === cat.key
                      ? 'bg-white text-[#18181B] shadow-xs'
                      : 'text-stone-600 hover:text-[#18181B]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Occasion Filter */}
            <div className="inline-flex p-1 bg-[#F4F1EA] rounded-xl border border-stone-200">
              {(['All', 'Everyday', 'Work', 'Evening'] as const).map((occ) => (
                <button
                  key={occ}
                  type="button"
                  onClick={() => setOccasionFilter(occ)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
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
        </div>

        <div
          className={`grid grid-cols-1 ${
            displayedCategories.length > 1 ? 'md:grid-cols-2' : ''
          } gap-5 pt-6`}
        >
          {displayedCategories.map((cat) => {
            const filteredPicks =
              occasionFilter === 'All'
                ? cat.picks
                : cat.picks.filter((p) => p.occasion === occasionFilter);
            const picksToShow = filteredPicks.length > 0 ? filteredPicks : cat.picks;

            return (
              <div
                key={cat.key}
                className="bg-[#FAF9F6] border border-stone-200 rounded-xl p-5 flex flex-col gap-4"
              >
                <div className="flex items-center gap-3 pb-2.5 border-b border-stone-200/80">
                  <div className="w-9 h-9 rounded-lg bg-white border border-stone-200 flex items-center justify-center shrink-0">
                    <GarmentIconSvg type={cat.iconType} className="w-5 h-5 text-[#B45309]" />
                  </div>
                  <h3 className="text-base font-semibold text-[#18181B]">{cat.label}</h3>
                </div>

                <ul className="space-y-3">
                  {picksToShow.map((pick) => (
                    <li key={pick.name}>
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm font-semibold text-[#18181B]">
                          {pick.name}
                        </span>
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

        {/* Checklist & Fits to Skip */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-7 mt-7 border-t border-stone-200">
          <div className="bg-[#FAF9F6] border border-stone-200 rounded-xl p-5">
            <h3 className="font-serif text-xl font-semibold text-[#18181B] mb-3">
              Quick Shopping Checklist
            </h3>
            <ul className="space-y-2.5">
              {profile.quickShoppingChecklist.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-stone-700">
                  <CheckCircle2 className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#F4F1EA]/70 border border-stone-200 rounded-xl p-5">
            <h3 className="font-serif text-xl font-semibold text-[#18181B] mb-3">
              Fits to Skip (Smart Swaps)
            </h3>
            <ul className="space-y-2.5">
              {profile.fitsToSkip.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-stone-700">
                  <ArrowRight className="w-4 h-4 text-[#18181B] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <AdSlot slotId={`pseo-${route.path}`} />

      <FaqSection title={`${profile.name} Styling FAQs`} faqs={route.faqs} />
    </div>
  );
};
