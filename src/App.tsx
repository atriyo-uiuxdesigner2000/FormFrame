import React, { useEffect, useMemo, useState } from 'react';
import { Lock, Menu, X } from 'lucide-react';
import { Gender, getShapeProfile } from './data/bodyShapes';
import { matchRoute, normalizePathname } from './data/seoRoutes';
import {
  calculateShapeFromMeasurements,
  calculateShapeFromQuiz,
  convertMeasurement,
  DEFAULT_MEASUREMENTS,
  InputMode,
  MeasurementsInput,
  Unit,
} from './utils/calculator';
import { SeoHead } from './components/SeoHead';
import { CalculatorSection } from './components/CalculatorSection';
import { ResultsPanel } from './components/ResultsPanel';
import { AdSlot } from './components/AdSlot';
import { FaqSection } from './components/FaqSection';
import { PseoPage } from './components/PseoPage';
import { CompliancePage } from './components/CompliancePage';
import { DirectoryMatrix } from './components/DirectoryMatrix';

const STORAGE_KEY = 'formframe_state_v1';

interface SavedState {
  gender: Gender;
  mode: InputMode;
  unit: Unit;
  measurementsByGender: Record<Gender, MeasurementsInput>;
  quizAnswersByGender: Record<Gender, Record<string, string>>;
}

function getInitialSavedState(): SavedState {
  const fallback: SavedState = {
    gender: 'women',
    mode: 'measurements',
    unit: 'in',
    measurementsByGender: {
      women: { ...DEFAULT_MEASUREMENTS.women },
      men: { ...DEFAULT_MEASUREMENTS.men },
    },
    quizAnswersByGender: {
      women: {
        'width-balance': 'balanced',
        'waist-definition': 'defined',
        'shoulder-line': 'proportionate',
        'weight-distribution': 'waist-gap',
      },
      men: {
        'upper-lower': 'moderate-v',
        midsection: 'trim-taper',
        'shoulder-structure': 'broad-square',
        'fit-experience': 'easy-fit',
      },
    },
  };

  if (typeof window === 'undefined') return fallback;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<SavedState>;
    return {
      gender: parsed.gender === 'men' ? 'men' : 'women',
      mode: parsed.mode === 'quiz' ? 'quiz' : 'measurements',
      unit: parsed.unit === 'cm' ? 'cm' : 'in',
      measurementsByGender: {
        women: parsed.measurementsByGender?.women ?? { ...DEFAULT_MEASUREMENTS.women },
        men: parsed.measurementsByGender?.men ?? { ...DEFAULT_MEASUREMENTS.men },
      },
      quizAnswersByGender: {
        women: parsed.quizAnswersByGender?.women ?? fallback.quizAnswersByGender.women,
        men: parsed.quizAnswersByGender?.men ?? fallback.quizAnswersByGender.men,
      },
    };
  } catch {
    return fallback;
  }
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePathname(window.location.pathname) : '/'
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [savedState, setSavedState] = useState<SavedState>(() => getInitialSavedState());

  // Sync browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePathname(window.location.pathname));
      setMobileMenuOpen(false);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Persist to localStorage automatically
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedState));
    } catch {
      // Ignore storage quota / private mode issues silently
    }
  }, [savedState]);

  const navigate = (targetPath: string) => {
    const normalized = normalizePathname(targetPath);
    if (normalized !== currentPath) {
      window.history.pushState({}, '', normalized);
      setCurrentPath(normalized);
    }
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCalculator = (preferredGender?: Gender, preferredMode?: InputMode) => {
    if (preferredGender || preferredMode) {
      setSavedState((prev) => ({
        ...prev,
        gender: preferredGender ?? prev.gender,
        mode: preferredMode ?? prev.mode,
      }));
    }
    if (currentPath !== '/') {
      window.history.pushState({}, '', '/');
      setCurrentPath('/');
    }
    setMobileMenuOpen(false);
    setTimeout(() => {
      const el = document.getElementById('calculator-tool');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 60);
  };

  const handleGenderChange = (gender: Gender) => {
    setSavedState((prev) => ({ ...prev, gender }));
  };

  const handleModeChange = (mode: InputMode) => {
    setSavedState((prev) => ({ ...prev, mode }));
  };

  const handleUnitChange = (nextUnit: Unit) => {
    setSavedState((prev) => {
      if (prev.unit === nextUnit) return prev;
      const convertSet = (m: MeasurementsInput): MeasurementsInput => ({
        bustOrChest: convertMeasurement(m.bustOrChest, prev.unit, nextUnit),
        waist: convertMeasurement(m.waist, prev.unit, nextUnit),
        hips: convertMeasurement(m.hips, prev.unit, nextUnit),
        shoulders:
          m.shoulders !== undefined
            ? convertMeasurement(m.shoulders, prev.unit, nextUnit)
            : undefined,
      });

      return {
        ...prev,
        unit: nextUnit,
        measurementsByGender: {
          women: convertSet(prev.measurementsByGender.women),
          men: convertSet(prev.measurementsByGender.men),
        },
      };
    });
  };

  const handleMeasurementChange = (
    field: keyof MeasurementsInput,
    rawValue: string
  ) => {
    setSavedState((prev) => {
      const current = prev.measurementsByGender[prev.gender];
      const parsed = rawValue.trim() === '' ? undefined : Number(rawValue);
      const nextValue =
        parsed !== undefined && Number.isFinite(parsed) ? parsed : undefined;

      return {
        ...prev,
        measurementsByGender: {
          ...prev.measurementsByGender,
          [prev.gender]: {
            ...current,
            [field]: nextValue,
          },
        },
      };
    });
  };

  const handleQuizAnswer = (questionId: string, optionId: string) => {
    setSavedState((prev) => ({
      ...prev,
      quizAnswersByGender: {
        ...prev.quizAnswersByGender,
        [prev.gender]: {
          ...prev.quizAnswersByGender[prev.gender],
          [questionId]: optionId,
        },
      },
    }));
  };

  const handleResetAll = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    const freshWomen =
      savedState.unit === 'cm'
        ? {
            bustOrChest: convertMeasurement(DEFAULT_MEASUREMENTS.women.bustOrChest, 'in', 'cm'),
            waist: convertMeasurement(DEFAULT_MEASUREMENTS.women.waist, 'in', 'cm'),
            hips: convertMeasurement(DEFAULT_MEASUREMENTS.women.hips, 'in', 'cm'),
            shoulders: undefined,
          }
        : { ...DEFAULT_MEASUREMENTS.women };

    const freshMen =
      savedState.unit === 'cm'
        ? {
            shoulders: convertMeasurement(DEFAULT_MEASUREMENTS.men.shoulders!, 'in', 'cm'),
            bustOrChest: convertMeasurement(DEFAULT_MEASUREMENTS.men.bustOrChest, 'in', 'cm'),
            waist: convertMeasurement(DEFAULT_MEASUREMENTS.men.waist, 'in', 'cm'),
            hips: convertMeasurement(DEFAULT_MEASUREMENTS.men.hips, 'in', 'cm'),
          }
        : { ...DEFAULT_MEASUREMENTS.men };

    setSavedState({
      gender: savedState.gender,
      mode: savedState.mode,
      unit: savedState.unit,
      measurementsByGender: {
        women: freshWomen,
        men: freshMen,
      },
      quizAnswersByGender: {
        women: {
          'width-balance': 'balanced',
          'waist-definition': 'defined',
          'shoulder-line': 'proportionate',
          'weight-distribution': 'waist-gap',
        },
        men: {
          'upper-lower': 'moderate-v',
          midsection: 'trim-taper',
          'shoulder-structure': 'broad-square',
          'fit-experience': 'easy-fit',
        },
      },
    });
  };

  const activeMeasurements = savedState.measurementsByGender[savedState.gender];
  const activeQuizAnswers = savedState.quizAnswersByGender[savedState.gender];

  const calculationResult = useMemo(() => {
    if (savedState.mode === 'quiz') {
      return calculateShapeFromQuiz(savedState.gender, activeQuizAnswers);
    }
    // Convert cm back to inches internally for consistent ratio math
    const normalizedInput: MeasurementsInput =
      savedState.unit === 'cm'
        ? {
            bustOrChest: convertMeasurement(activeMeasurements.bustOrChest, 'cm', 'in'),
            waist: convertMeasurement(activeMeasurements.waist, 'cm', 'in'),
            hips: convertMeasurement(activeMeasurements.hips, 'cm', 'in'),
            shoulders:
              activeMeasurements.shoulders !== undefined
                ? convertMeasurement(activeMeasurements.shoulders, 'cm', 'in')
                : undefined,
          }
        : activeMeasurements;

    return calculateShapeFromMeasurements(savedState.gender, normalizedInput);
  }, [savedState.mode, savedState.gender, savedState.unit, activeMeasurements, activeQuizAnswers]);

  const activeProfile = useMemo(
    () => getShapeProfile(calculationResult.gender, calculationResult.shapeId),
    [calculationResult]
  );

  const route = useMemo(() => matchRoute(currentPath), [currentPath]);

  const jumpToResults = () => {
    const el = document.getElementById('results-panel');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#18181B] overflow-x-hidden">
      <SeoHead
        title={route.title}
        description={route.description}
        path={route.path}
        faqs={route.faqs}
      />

      {/* Top Navigation Bar (Strict 3-Zone Contract) */}
      <header className="sticky top-0 z-30 bg-[#FAF9F6]/95 backdrop-blur-xs border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#18181B] whitespace-nowrap shrink-0"
          >
            FormFrame
          </a>

          {/* Zone 2: 4 Concise Nav Links (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                openCalculator();
              }}
              className={`hover:text-[#18181B] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline ${
                currentPath === '/' ? 'text-[#18181B] font-semibold' : ''
              }`}
            >
              Calculator
            </a>
            <a
              href="/body-shape/hourglass"
              onClick={(e) => {
                e.preventDefault();
                navigate('/body-shape/hourglass');
              }}
              className="hover:text-[#18181B] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
            >
              Women&apos;s Shapes
            </a>
            <a
              href="/mens-body-shape/trapezoid"
              onClick={(e) => {
                e.preventDefault();
                navigate('/mens-body-shape/trapezoid');
              }}
              className="hover:text-[#18181B] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
            >
              Men&apos;s Shapes
            </a>
            <a
              href="/hourglass-vs-pear-body-shape"
              onClick={(e) => {
                e.preventDefault();
                navigate('/hourglass-vs-pear-body-shape');
              }}
              className="hover:text-[#18181B] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
            >
              Comparisons
            </a>
          </nav>

          {/* Zone 3: 1 Primary CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => openCalculator(undefined, 'quiz')}
              className="px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-[#FAF9F6] bg-[#18181B] hover:bg-stone-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              60s Visual Quiz
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden p-2 text-[#18181B] border border-stone-200 rounded-lg bg-white hover:bg-stone-50 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Compact Mobile Dropdown Nav */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-stone-200 bg-white px-4 py-3 flex flex-col gap-2.5 text-sm font-medium text-stone-700"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                openCalculator();
              }}
              className="py-1.5 hover:text-[#B45309]"
            >
              Body Shape Calculator
            </a>
            <a
              href="/body-shape/hourglass"
              onClick={(e) => {
                e.preventDefault();
                navigate('/body-shape/hourglass');
              }}
              className="py-1.5 hover:text-[#B45309]"
            >
              Women&apos;s Body Shapes
            </a>
            <a
              href="/mens-body-shape/trapezoid"
              onClick={(e) => {
                e.preventDefault();
                navigate('/mens-body-shape/trapezoid');
              }}
              className="py-1.5 hover:text-[#B45309]"
            >
              Men&apos;s Body Shapes
            </a>
            <a
              href="/hourglass-vs-pear-body-shape"
              onClick={(e) => {
                e.preventDefault();
                navigate('/hourglass-vs-pear-body-shape');
              }}
              className="py-1.5 hover:text-[#B45309]"
            >
              Shape Comparisons
            </a>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10">
        {route.kind === 'home' ? (
          <div className="space-y-8">
            {/* Above-the-Fold Header + Privacy Line */}
            <section className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-stone-600">
                <Lock className="w-3.5 h-3.5 text-[#B45309] shrink-0" />
                <span>100% Private — Zero Photo Upload. Runs locally in your browser.</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#18181B] tracking-tight text-balance max-w-3xl">
                {route.h1}
              </h1>
              <p className="text-sm sm:text-base text-stone-600 max-w-2xl leading-relaxed">
                {route.subtitle}
              </p>
            </section>

            {/* Interactive Calculator Immediately Above the Fold */}
            <CalculatorSection
              gender={savedState.gender}
              onGenderChange={handleGenderChange}
              mode={savedState.mode}
              onModeChange={handleModeChange}
              unit={savedState.unit}
              onUnitChange={handleUnitChange}
              measurements={activeMeasurements}
              onMeasurementChange={handleMeasurementChange}
              quizAnswers={activeQuizAnswers}
              onQuizAnswer={handleQuizAnswer}
              onResetAll={handleResetAll}
              onJumpToResults={jumpToResults}
            />

            {/* Results & Actionable Outfit Blueprint */}
            <ResultsPanel
              profile={activeProfile}
              result={calculationResult}
              onNavigate={navigate}
            />

            {/* Review-Safe AdSlot: ONLY below ResultsPanel & above FAQ */}
            <AdSlot slotId="home-below-results" />

            {/* Home FAQs */}
            <FaqSection faqs={route.faqs} />
          </div>
        ) : route.kind === 'about' ||
          route.kind === 'privacy' ||
          route.kind === 'terms' ||
          route.kind === 'contact' ? (
          <CompliancePage route={route} onOpenCalculator={() => openCalculator()} />
        ) : (
          <PseoPage
            key={route.path}
            route={route}
            onNavigate={navigate}
            onOpenCalculator={(g) => openCalculator(g)}
          />
        )}

        {/* Crawlable Internal Linking Matrix above Footer */}
        <DirectoryMatrix currentPath={currentPath} onNavigate={navigate} />
      </main>

      {/* Clean Editorial Footer */}
      <footer className="border-t border-stone-200 bg-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="font-serif text-lg font-bold text-[#18181B]"
            >
              FormFrame
            </a>
            <p className="text-xs text-stone-500">
              Private proportion styling &amp; outfit guidance · Zero photo uploads.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-stone-600"
          >
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                navigate('/about');
              }}
              className="hover:text-[#18181B] underline-offset-4 hover:underline"
            >
              About
            </a>
            <a
              href="/privacy-policy"
              onClick={(e) => {
                e.preventDefault();
                navigate('/privacy-policy');
              }}
              className="hover:text-[#18181B] underline-offset-4 hover:underline"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              onClick={(e) => {
                e.preventDefault();
                navigate('/terms');
              }}
              className="hover:text-[#18181B] underline-offset-4 hover:underline"
            >
              Terms
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                navigate('/contact');
              }}
              className="hover:text-[#18181B] underline-offset-4 hover:underline"
            >
              Contact
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
