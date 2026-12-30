import {
  BodyShapeId,
  Gender,
  MenShapeId,
  WomenShapeId,
} from '../data/bodyShapes';

export type Unit = 'in' | 'cm';
export type InputMode = 'measurements' | 'quiz';

export interface MeasurementsInput {
  bustOrChest: number; // Women: Bust, Men: Chest
  waist: number;
  hips: number;
  shoulders?: number; // Optional for Women, Required for Men
}

export interface CalculationResult {
  gender: Gender;
  shapeId: BodyShapeId;
  confidence: number; // 72–98%
  waistToHipRatio: number;
  upperToLowerRatio: number;
  upperLabel: string;
  method: InputMode;
}

export interface QuizQuestion {
  id: string;
  title: string;
  subtitle: string;
  options: {
    id: string;
    label: string;
    detail: string;
    visualKey: string;
    weights: Record<string, number>;
  }[];
}

export const DEFAULT_MEASUREMENTS: Record<Gender, MeasurementsInput> = {
  women: {
    bustOrChest: 36,
    waist: 27,
    hips: 37,
    shoulders: undefined,
  },
  men: {
    shoulders: 46,
    bustOrChest: 41,
    waist: 33,
    hips: 39,
  },
};

export function convertMeasurement(value: number, from: Unit, to: Unit): number {
  if (!Number.isFinite(value) || value <= 0) return value;
  if (from === to) return value;
  const converted = from === 'in' ? value * 2.54 : value / 2.54;
  return Math.round(converted * 10) / 10;
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function safePositive(val: number | undefined, fallback: number): number {
  if (typeof val !== 'number' || !Number.isFinite(val) || val <= 0) {
    return fallback;
  }
  return val;
}

/**
 * Normalizes optional shoulder breadth entries (e.g. someone enters 16" biacromial breadth
 * instead of ~39" shoulder circumference) so ratio math stays accurate without error states.
 */
function normalizeShoulderCircumference(
  rawShoulders: number | undefined,
  chestOrBust: number
): number | undefined {
  if (typeof rawShoulders !== 'number' || !Number.isFinite(rawShoulders) || rawShoulders <= 0) {
    return undefined;
  }
  if (rawShoulders < chestOrBust * 0.65) {
    // User entered linear shoulder-to-shoulder width rather than full circumference
    return rawShoulders * 2.45;
  }
  return rawShoulders;
}

export function calculateShapeFromMeasurements(
  gender: Gender,
  input: MeasurementsInput
): CalculationResult {
  if (gender === 'women') {
    const bust = safePositive(input.bustOrChest, 36);
    const waist = safePositive(input.waist, 28);
    const hips = safePositive(input.hips, 37);
    const normShoulders = normalizeShoulderCircumference(input.shoulders, bust);

    const upper = normShoulders ? bust * 0.65 + normShoulders * 0.35 : bust;
    const waistToHip = waist / hips;
    const upperToHip = upper / hips;
    const waistToUpper = waist / upper;

    // Prototype ratio targets for smooth nearest-match scoring (always classifies cleanly)
    const prototypes: Record<
      WomenShapeId,
      { upperToHip: number; waistToHip: number; waistToUpper: number }
    > = {
      hourglass: { upperToHip: 1.0, waistToHip: 0.72, waistToUpper: 0.72 },
      pear: { upperToHip: 0.87, waistToHip: 0.75, waistToUpper: 0.86 },
      apple: { upperToHip: 1.02, waistToHip: 0.92, waistToUpper: 0.9 },
      rectangle: { upperToHip: 0.99, waistToHip: 0.84, waistToUpper: 0.85 },
      'inverted-triangle': { upperToHip: 1.13, waistToHip: 0.79, waistToUpper: 0.7 },
    };

    const scores: { id: WomenShapeId; dist: number }[] = (
      Object.keys(prototypes) as WomenShapeId[]
    ).map((id) => {
      const p = prototypes[id];
      const d =
        Math.pow((upperToHip - p.upperToHip) * 2.4, 2) +
        Math.pow((waistToHip - p.waistToHip) * 2.8, 2) +
        Math.pow((waistToUpper - p.waistToUpper) * 1.9, 2);
      return { id, dist: Math.sqrt(d) };
    });

    // Rule-based reinforcement so clear textbook ratios always map unambiguously
    if (upperToHip >= 0.94 && upperToHip <= 1.06 && waistToHip <= 0.77 && waistToUpper <= 0.78) {
      const idx = scores.findIndex((s) => s.id === 'hourglass');
      scores[idx].dist *= 0.65;
    } else if (upperToHip < 0.93 && waistToHip < 0.88) {
      const idx = scores.findIndex((s) => s.id === 'pear');
      scores[idx].dist *= 0.65;
    } else if (upperToHip > 1.07 && waistToUpper < 0.82) {
      const idx = scores.findIndex((s) => s.id === 'inverted-triangle');
      scores[idx].dist *= 0.65;
    } else if (waistToHip >= 0.87 || waistToUpper >= 0.88) {
      const idx = scores.findIndex((s) => s.id === 'apple');
      scores[idx].dist *= 0.7;
    } else {
      const idx = scores.findIndex((s) => s.id === 'rectangle');
      scores[idx].dist *= 0.72;
    }

    scores.sort((a, b) => a.dist - b.dist);
    const best = scores[0];
    const second = scores[1];
    const margin = clamp((second.dist - best.dist) * 45, 2, 18);
    const fitBonus = clamp(92 - best.dist * 38, 72, 96);
    const confidence = Math.round(clamp((fitBonus + margin * 0.35), 74, 98));

    return {
      gender: 'women',
      shapeId: best.id,
      confidence,
      waistToHipRatio: Math.round(waistToHip * 100) / 100,
      upperToLowerRatio: Math.round(upperToHip * 100) / 100,
      upperLabel: normShoulders ? 'Upper / Hip Ratio' : 'Bust / Hip Ratio',
      method: 'measurements',
    };
  }

  // Men calculation
  const chest = safePositive(input.bustOrChest, 41);
  const waist = safePositive(input.waist, 33);
  const hips = safePositive(input.hips, 39);
  const shoulders =
    normalizeShoulderCircumference(input.shoulders, chest) ?? chest * 1.12;

  const upper = shoulders * 0.55 + chest * 0.45;
  const waistToHip = waist / hips;
  const upperToHip = upper / hips;
  const upperToWaist = upper / waist;

  const prototypes: Record<
    MenShapeId,
    { upperToWaist: number; upperToHip: number; waistToHip: number }
  > = {
    trapezoid: { upperToWaist: 1.32, upperToHip: 1.13, waistToHip: 0.85 },
    'inverted-triangle': { upperToWaist: 1.48, upperToHip: 1.26, waistToHip: 0.85 },
    rectangle: { upperToWaist: 1.13, upperToHip: 1.05, waistToHip: 0.92 },
    triangle: { upperToWaist: 0.97, upperToHip: 0.94, waistToHip: 0.97 },
    oval: { upperToWaist: 1.01, upperToHip: 1.04, waistToHip: 1.04 },
  };

  const scores: { id: MenShapeId; dist: number }[] = (
    Object.keys(prototypes) as MenShapeId[]
  ).map((id) => {
    const p = prototypes[id];
    const d =
      Math.pow((upperToWaist - p.upperToWaist) * 2.2, 2) +
      Math.pow((upperToHip - p.upperToHip) * 2.0, 2) +
      Math.pow((waistToHip - p.waistToHip) * 2.4, 2);
    return { id, dist: Math.sqrt(d) };
  });

  if (upperToWaist >= 1.4) {
    const idx = scores.findIndex((s) => s.id === 'inverted-triangle');
    scores[idx].dist *= 0.65;
  } else if (upperToWaist >= 1.2 && upperToHip >= 1.07 && waistToHip <= 0.92) {
    const idx = scores.findIndex((s) => s.id === 'trapezoid');
    scores[idx].dist *= 0.65;
  } else if (waistToHip >= 1.0 && upperToWaist <= 1.08) {
    const idx = scores.findIndex((s) => s.id === 'oval');
    scores[idx].dist *= 0.68;
  } else if (upperToHip < 0.98 && waistToHip < 1.0) {
    const idx = scores.findIndex((s) => s.id === 'triangle');
    scores[idx].dist *= 0.68;
  } else {
    const idx = scores.findIndex((s) => s.id === 'rectangle');
    scores[idx].dist *= 0.7;
  }

  scores.sort((a, b) => a.dist - b.dist);
  const best = scores[0];
  const second = scores[1];
  const margin = clamp((second.dist - best.dist) * 40, 2, 18);
  const fitBonus = clamp(92 - best.dist * 34, 72, 96);
  const confidence = Math.round(clamp(fitBonus + margin * 0.35, 74, 98));

  return {
    gender: 'men',
    shapeId: best.id,
    confidence,
    waistToHipRatio: Math.round(waistToHip * 100) / 100,
    upperToLowerRatio: Math.round(upperToHip * 100) / 100,
    upperLabel: 'Upper / Hip Ratio',
    method: 'measurements',
  };
}

export const QUIZ_QUESTIONS: Record<Gender, QuizQuestion[]> = {
  women: [
    {
      id: 'width-balance',
      title: '1. Upper vs. Lower Width',
      subtitle: 'Compare shoulder/bust width to your hips.',
      options: [
        {
          id: 'balanced',
          label: 'Roughly even top and bottom',
          detail: 'Shoulders and hips align closely in width.',
          visualKey: 'women-balanced',
          weights: { hourglass: 3, rectangle: 3 },
        },
        {
          id: 'wider-hips',
          label: 'Hips wider than shoulders',
          detail: 'Lower half is noticeably broader than bust.',
          visualKey: 'women-pear',
          weights: { pear: 4 },
        },
        {
          id: 'wider-top',
          label: 'Shoulders wider than hips',
          detail: 'Upper frame tapers toward narrower hips.',
          visualKey: 'women-inverted',
          weights: { 'inverted-triangle': 4 },
        },
        {
          id: 'fuller-center',
          label: 'Fuller through the middle',
          detail: 'Bust and midsection carry more central width.',
          visualKey: 'women-apple',
          weights: { apple: 4 },
        },
      ],
    },
    {
      id: 'waist-definition',
      title: '2. Waist Definition',
      subtitle: 'Check how your waist curves below the ribcage.',
      options: [
        {
          id: 'defined',
          label: 'Noticeably cinched inward',
          detail: 'Clear inward curve at your narrowest point.',
          visualKey: 'waist-cinched',
          weights: { hourglass: 4, pear: 2 },
        },
        {
          id: 'moderate',
          label: 'Soft, gentle curve',
          detail: 'Subtle waist dip in fitted tops.',
          visualKey: 'waist-gentle',
          weights: { pear: 2, 'inverted-triangle': 2, rectangle: 1 },
        },
        {
          id: 'straight',
          label: 'Clean straight line',
          detail: 'Ribcage, waist, and hips stay nearly even.',
          visualKey: 'waist-straight',
          weights: { rectangle: 4 },
        },
        {
          id: 'rounded',
          label: 'Softly rounded midsection',
          detail: 'Waist sits level with or fuller than hips.',
          visualKey: 'waist-rounded',
          weights: { apple: 4 },
        },
      ],
    },
    {
      id: 'shoulder-line',
      title: '3. Shoulder Line & Frame',
      subtitle: 'Notice your natural collarbone angle.',
      options: [
        {
          id: 'athletic-broad',
          label: 'Broad and squared',
          detail: 'Strong shoulder line fills structured jackets.',
          visualKey: 'shoulder-broad',
          weights: { 'inverted-triangle': 3, rectangle: 1 },
        },
        {
          id: 'proportionate',
          label: 'Balanced and softly curved',
          detail: 'Shoulders align evenly with hip width.',
          visualKey: 'shoulder-even',
          weights: { hourglass: 3, rectangle: 2 },
        },
        {
          id: 'sloped-narrow',
          label: 'Narrow or gently sloped',
          detail: 'Tops often feel roomy at the shoulders.',
          visualKey: 'shoulder-narrow',
          weights: { pear: 3, apple: 1 },
        },
      ],
    },
    {
      id: 'weight-distribution',
      title: '4. Natural Fit Clues',
      subtitle: 'Match how standard sizing usually fits you.',
      options: [
        {
          id: 'waist-gap',
          label: 'Jeans gap at the back waist',
          detail: 'Hip fit leaves extra room at waistband.',
          visualKey: 'fit-curves',
          weights: { hourglass: 2, pear: 3 },
        },
        {
          id: 'top-tight',
          label: 'Blazers feel snug at shoulders',
          detail: 'Bottoms fit slim while tops need shoulder ease.',
          visualKey: 'fit-top',
          weights: { 'inverted-triangle': 3 },
        },
        {
          id: 'mid-room',
          label: 'Shirts need ease at midsection',
          detail: 'Legs stay trim while waist prefers drape.',
          visualKey: 'fit-mid',
          weights: { apple: 3 },
        },
        {
          id: 'uniform-fit',
          label: 'Tops and bottoms match size',
          detail: 'Consistent sizing, using belts for waist shape.',
          visualKey: 'fit-even',
          weights: { rectangle: 3, hourglass: 1 },
        },
      ],
    },
  ],
  men: [
    {
      id: 'upper-lower',
      title: '1. Upper vs. Lower Width',
      subtitle: 'Compare shoulder breadth to waist and hips.',
      options: [
        {
          id: 'moderate-v',
          label: 'Shoulders moderately wider than waist',
          detail: 'Balanced athletic taper without sharp drop.',
          visualKey: 'men-trapezoid',
          weights: { trapezoid: 4 },
        },
        {
          id: 'sharp-v',
          label: 'Shoulders much wider than waist',
          detail: 'Pronounced V-taper across upper back.',
          visualKey: 'men-inverted',
          weights: { 'inverted-triangle': 4 },
        },
        {
          id: 'straight-even',
          label: 'Shoulders and waist roughly equal',
          detail: 'Straight vertical line from shoulder to hip.',
          visualKey: 'men-rectangle',
          weights: { rectangle: 4 },
        },
        {
          id: 'lower-fuller',
          label: 'Hips or waist wider than shoulders',
          detail: 'Visual weight sits fuller in lower torso.',
          visualKey: 'men-triangle',
          weights: { triangle: 3, oval: 3 },
        },
      ],
    },
    {
      id: 'midsection',
      title: '2. Midsection & Waist Profile',
      subtitle: 'Check torso shape above your trouser waistband.',
      options: [
        {
          id: 'trim-taper',
          label: 'Trim waist with chest taper',
          detail: 'Shirts narrow cleanly below your ribcage.',
          visualKey: 'waist-cinched',
          weights: { trapezoid: 3, 'inverted-triangle': 3 },
        },
        {
          id: 'even-torso',
          label: 'Straight, uniform torso width',
          detail: 'Chest and waist sit at similar width.',
          visualKey: 'waist-straight',
          weights: { rectangle: 3 },
        },
        {
          id: 'soft-center',
          label: 'Fullness centered at midsection',
          detail: 'Fuller waist paired with proportional, trim legs.',
          visualKey: 'waist-rounded',
          weights: { oval: 4, triangle: 1 },
        },
        {
          id: 'lower-hip-bias',
          label: 'Fullness below navel and hips',
          detail: 'Sloped chest leading to fuller lower hips.',
          visualKey: 'men-lower',
          weights: { triangle: 4 },
        },
      ],
    },
    {
      id: 'shoulder-structure',
      title: '3. Shoulder Line & Posture',
      subtitle: 'Notice how tees sit across your shoulders.',
      options: [
        {
          id: 'broad-square',
          label: 'Broad, angular shoulder frame',
          detail: 'Shoulder seams feel snug before chest does.',
          visualKey: 'shoulder-broad',
          weights: { 'inverted-triangle': 3, trapezoid: 2 },
        },
        {
          id: 'even-lean',
          label: 'Lean, level shoulders',
          detail: 'Lightly structured blazers sharpen upper width.',
          visualKey: 'shoulder-even',
          weights: { rectangle: 3, trapezoid: 1 },
        },
        {
          id: 'rounded-slope',
          label: 'Softly sloped shoulders',
          detail: 'Collarbones curve smoothly into upper arms.',
          visualKey: 'shoulder-narrow',
          weights: { triangle: 3, oval: 3 },
        },
      ],
    },
    {
      id: 'fit-experience',
      title: '4. Off-the-Rack Fit Clue',
      subtitle: 'Pick the closest everyday shopping experience.',
      options: [
        {
          id: 'easy-fit',
          label: 'Most tailored cuts fit evenly',
          detail: 'Slim-straight trousers and tops align naturally.',
          visualKey: 'fit-even',
          weights: { trapezoid: 3, rectangle: 2 },
        },
        {
          id: 'chest-tight',
          label: 'Shirts pull at chest, loose at waist',
          detail: 'Chest sizing leaves extra waist fabric.',
          visualKey: 'fit-top',
          weights: { 'inverted-triangle': 3 },
        },
        {
          id: 'button-ease',
          label: 'Buttons pull slightly at midsection',
          detail: 'Slim pants fit easily; shirts need torso ease.',
          visualKey: 'fit-mid',
          weights: { oval: 3 },
        },
        {
          id: 'hip-room',
          label: 'Trousers need thigh & seat ease',
          detail: 'Straight cuts feel cleaner than slim-tapered.',
          visualKey: 'fit-curves',
          weights: { triangle: 3 },
        },
      ],
    },
  ],
};

const PROTOTYPE_RATIOS: Record<
  Gender,
  Record<string, { wth: number; utl: number }>
> = {
  women: {
    hourglass: { wth: 0.72, utl: 1.0 },
    pear: { wth: 0.75, utl: 0.87 },
    apple: { wth: 0.91, utl: 1.02 },
    rectangle: { wth: 0.84, utl: 0.99 },
    'inverted-triangle': { wth: 0.79, utl: 1.13 },
  },
  men: {
    trapezoid: { wth: 0.85, utl: 1.13 },
    'inverted-triangle': { wth: 0.84, utl: 1.26 },
    rectangle: { wth: 0.92, utl: 1.04 },
    triangle: { wth: 0.97, utl: 0.94 },
    oval: { wth: 1.03, utl: 1.02 },
  },
};

export function calculateShapeFromQuiz(
  gender: Gender,
  answers: Record<string, string>
): CalculationResult {
  const questions = QUIZ_QUESTIONS[gender];
  const totals: Record<string, number> = {};

  for (const q of questions) {
    const selectedId = answers[q.id];
    const opt = q.options.find((o) => o.id === selectedId);
    if (opt) {
      for (const [shape, weight] of Object.entries(opt.weights)) {
        totals[shape] = (totals[shape] ?? 0) + weight;
      }
    }
  }

  const validShapes =
    gender === 'women'
      ? (['hourglass', 'pear', 'apple', 'rectangle', 'inverted-triangle'] as BodyShapeId[])
      : (['trapezoid', 'inverted-triangle', 'rectangle', 'triangle', 'oval'] as BodyShapeId[]);

  let bestShape = validShapes[0];
  let bestScore = -1;
  let totalScore = 0;

  for (const shape of validShapes) {
    const s = totals[shape] ?? 0;
    totalScore += s;
    if (s > bestScore) {
      bestScore = s;
      bestShape = shape;
    }
  }

  const ratioShare = totalScore > 0 ? bestScore / totalScore : 0.4;
  const confidence = Math.round(clamp(74 + ratioShare * 36, 76, 97));
  const proto = PROTOTYPE_RATIOS[gender][bestShape] ?? { wth: 0.8, utl: 1.0 };

  return {
    gender,
    shapeId: bestShape,
    confidence,
    waistToHipRatio: proto.wth,
    upperToLowerRatio: proto.utl,
    upperLabel: gender === 'women' ? 'Est. Bust / Hip Ratio' : 'Est. Upper / Hip Ratio',
    method: 'quiz',
  };
}
