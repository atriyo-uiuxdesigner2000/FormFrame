import {
  BodyShapeId,
  FaqItem,
  Gender,
  MEN_SHAPES,
  MenShapeId,
  WOMEN_SHAPES,
  WomenShapeId,
} from './bodyShapes';

export type RouteKind =
  | 'home'
  | 'women-shape'
  | 'women-dresses'
  | 'women-jeans'
  | 'women-tops'
  | 'men-shape'
  | 'men-outfits'
  | 'comparison'
  | 'about'
  | 'privacy'
  | 'terms'
  | 'contact';

export interface ComparisonRow {
  feature: string;
  leftValue: string;
  rightValue: string;
}

export interface ComparisonDetail {
  leftGender: Gender;
  leftShapeId: BodyShapeId;
  rightGender: Gender;
  rightShapeId: BodyShapeId;
  rows: ComparisonRow[];
  howToTell: string[];
  leftTakeaway: string;
  rightTakeaway: string;
}

export interface SeoRouteConfig {
  path: string;
  kind: RouteKind;
  title: string;
  description: string;
  h1: string;
  subtitle: string;
  gender?: Gender;
  shapeId?: BodyShapeId;
  focusCategoryKey?: string;
  faqs: FaqItem[];
  comparison?: ComparisonDetail;
}

const HOME_FAQS: FaqItem[] = [
  {
    question: 'How private is FormFrame?',
    answer:
      'FormFrame runs 100% locally in your browser with zero photo uploads or server storage. Measurements stay strictly in your browser localStorage.',
  },
  {
    question: 'Which measurements do I need for the calculator?',
    answer:
      'Women enter Bust, Waist, and Hips (plus optional Shoulders); Men enter Shoulders, Chest, Waist, and Hips in inches or centimeters.',
  },
  {
    question: 'What if my numbers sit between two body shapes?',
    answer:
      'Our ratio engine uses a nearest-match confidence score on your Waist-to-Hip and Upper-to-Lower ratios so you always get practical picks.',
  },
  {
    question: 'Can I save or print my outfit recommendations?',
    answer:
      'Yes. Click Download Outfit Cheat Sheet (PNG) below your results to save a crisp summary image on mobile or desktop.',
  },
];

function buildWomenShapeRoutes(): SeoRouteConfig[] {
  const shapes: WomenShapeId[] = [
    'hourglass',
    'pear',
    'apple',
    'rectangle',
    'inverted-triangle',
  ];

  const routes: SeoRouteConfig[] = [];

  for (const id of shapes) {
    const profile = WOMEN_SHAPES[id];

    routes.push({
      path: `/body-shape/${id}`,
      kind: 'women-shape',
      title: `${profile.name} Body Shape Guide & Outfits | FormFrame`,
      description: `Discover ${profile.name.toLowerCase()} body shape proportions, flattering dresses, jeans, tops, and a quick shopping checklist tailored to your silhouette.`,
      h1: `${profile.name} Body Shape Styling Guide`,
      subtitle: profile.tagline,
      gender: 'women',
      shapeId: id,
      faqs: profile.faqs,
    });

    routes.push({
      path: `/best-dresses-for-${id}-body-shape`,
      kind: 'women-dresses',
      title: `Best Dresses for ${profile.name} Body Shape | FormFrame`,
      description: `Explore flattering dress cuts, necklines, and fabrics for ${profile.name.toLowerCase()} proportions, plus practical fit tips for everyday and evening wear.`,
      h1: `Best Dresses for ${profile.name} Body Shape`,
      subtitle: `Curated dress silhouettes that celebrate ${profile.name.toLowerCase()} balance and proportion.`,
      gender: 'women',
      shapeId: id,
      focusCategoryKey: 'dresses',
      faqs: [
        {
          question: `What dress neckline flatters ${profile.name.toLowerCase()} shapes most?`,
          answer: profile.categories.find((c) => c.key === 'necklinesTops')?.picks[0]?.fitNote ??
            profile.coreStylingGoal,
        },
        ...profile.faqs.slice(1, 4),
      ],
    });

    routes.push({
      path: `/best-jeans-for-${id}-body-shape`,
      kind: 'women-jeans',
      title: `Best Jeans for ${profile.name} Body Shape | FormFrame`,
      description: `Find high-rise, straight, bootcut, and wide-leg denim tailored to ${profile.name.toLowerCase()} proportions without waist gapping or fit compromises.`,
      h1: `Best Jeans & Bottoms for ${profile.name} Body Shape`,
      subtitle: `Denim rises, leg openings, and trouser cuts tailored for ${profile.name.toLowerCase()} balance.`,
      gender: 'women',
      shapeId: id,
      focusCategoryKey: 'jeansBottoms',
      faqs: [
        {
          question: `Which jean rise works best for a ${profile.name.toLowerCase()} silhouette?`,
          answer: profile.categories.find((c) => c.key === 'jeansBottoms')?.picks[0]?.fitNote ??
            profile.coreStylingGoal,
        },
        ...profile.faqs.slice(0, 3),
      ],
    });

    routes.push({
      path: `/best-tops-for-${id}-body-shape`,
      kind: 'women-tops',
      title: `Best Tops for ${profile.name} Body Shape | FormFrame`,
      description: `Shop smarter with flattering necklines, sleeves, and knitwear tailored to ${profile.name.toLowerCase()} proportions and everyday wardrobe balance.`,
      h1: `Best Tops & Necklines for ${profile.name} Body Shape`,
      subtitle: `Necklines, sleeve cuts, and fabrics chosen to frame ${profile.name.toLowerCase()} proportions cleanly.`,
      gender: 'women',
      shapeId: id,
      focusCategoryKey: 'necklinesTops',
      faqs: [
        {
          question: `What necklines highlight ${profile.name.toLowerCase()} proportions best?`,
          answer: profile.categories.find((c) => c.key === 'necklinesTops')?.picks[0]?.fitNote ??
            profile.coreStylingGoal,
        },
        ...profile.faqs.slice(0, 3),
      ],
    });
  }

  return routes;
}

function buildMenShapeRoutes(): SeoRouteConfig[] {
  const shapes: MenShapeId[] = [
    'trapezoid',
    'inverted-triangle',
    'rectangle',
    'triangle',
    'oval',
  ];

  const routes: SeoRouteConfig[] = [];

  for (const id of shapes) {
    const profile = MEN_SHAPES[id];

    routes.push({
      path: `/mens-body-shape/${id}`,
      kind: 'men-shape',
      title: `Men's ${profile.name} Body Shape Guide | FormFrame`,
      description: `Complete men's ${profile.name.toLowerCase()} body shape styling blueprint: shirts, trousers, blazers, layering, and practical fit rules.`,
      h1: `Men's ${profile.name} Body Shape Guide`,
      subtitle: profile.tagline,
      gender: 'men',
      shapeId: id,
      faqs: profile.faqs,
    });

    routes.push({
      path: `/best-outfits-for-${id}-men`,
      kind: 'men-outfits',
      title: `Best Outfits for ${profile.name} Men | FormFrame`,
      description: `Everyday, office, and evening outfit formulas built for men with a ${profile.name.toLowerCase()} frame—shirts, chinos, and tailored blazers.`,
      h1: `Best Outfits for ${profile.name} Men`,
      subtitle: `Smart-casual, office, and tailored outfit combinations engineered for ${profile.name.toLowerCase()} proportions.`,
      gender: 'men',
      shapeId: id,
      faqs: profile.faqs,
    });
  }

  return routes;
}

const COMPARISON_ROUTES: SeoRouteConfig[] = [
  {
    path: '/hourglass-vs-pear-body-shape',
    kind: 'comparison',
    title: 'Hourglass vs Pear Body Shape: Key Differences | FormFrame',
    description:
      'Compare hourglass vs pear body shape measurements, shoulder-to-hip alignment, and tailored outfit differences in seconds.',
    h1: 'Hourglass vs. Pear Body Shape',
    subtitle: 'How to tell balanced shoulders and hips apart from a hip-dominant silhouette.',
    gender: 'women',
    faqs: [
      {
        question: 'What is the quickest measurement test between hourglass and pear?',
        answer:
          'Compare your bust and shoulders to your hips: hourglass measurements sit within 5% of each other, while pear hips are noticeably wider.',
      },
      {
        question: 'Do both shapes benefit from high-rise jeans?',
        answer:
          'Yes. Both silhouettes look sharp in high-rise waistbands that highlight natural waist definition.',
      },
      {
        question: 'How do top choices differ between hourglass and pear?',
        answer:
          'Hourglass shapes favor clean V-necks and wrap tops, while pear shapes use boat necks or structured sleeves to widen the shoulder line.',
      },
    ],
    comparison: {
      leftGender: 'women',
      leftShapeId: 'hourglass',
      rightGender: 'women',
      rightShapeId: 'pear',
      rows: [
        {
          feature: 'Shoulder & Bust vs. Hips',
          leftValue: 'Bust and hips sit within ~5% of each other',
          rightValue: 'Hips measure 5%+ wider than bust and shoulders',
        },
        {
          feature: 'Waist Definition',
          leftValue: 'Deep inward curve (WHR typically ≤ 0.75)',
          rightValue: 'Defined waist sloping smoothly into fuller hips',
        },
        {
          feature: 'Primary Styling Focus',
          leftValue: 'Maintain upper-lower symmetry and follow waist curve',
          rightValue: 'Add subtle shoulder width while keeping bottoms clean',
        },
        {
          feature: 'Top Necklines',
          leftValue: 'Wrap, sweetheart, V-neck, fitted rib knits',
          rightValue: 'Boat neck, square neck, puff sleeve, bright textures',
        },
      ],
      howToTell: [
        'Measure fullest bust and fullest hips horizontally—if they match within 1–2 inches (3–5 cm), you lean Hourglass.',
        'If your hips measure notably wider than your bust and jackets often fit roomy at the shoulders, you lean Pear.',
      ],
      leftTakeaway: 'Follow your waist curve with wrap dresses, belted coats, and contour-waist straight denim.',
      rightTakeaway: 'Use boat-neck tops and structured blazers to mirror your hip line paired with dark wide-leg trousers.',
    },
  },
  {
    path: '/apple-vs-pear-body-shape',
    kind: 'comparison',
    title: 'Apple vs Pear Body Shape: Fit & Ratio Guide | FormFrame',
    description:
      'Learn the exact ratio and fit differences between apple and pear body shapes, plus tailored jeans, dresses, and tops for each.',
    h1: 'Apple vs. Pear Body Shape',
    subtitle: 'Understanding upper-center fullness versus lower-hip prominence.',
    gender: 'women',
    faqs: [
      {
        question: 'What is the main ratio difference between apple and pear shapes?',
        answer:
          'Apple figures carry fuller volume around the bust and midsection with slimmer hips, while pear figures have narrower shoulders and wider hips.',
      },
      {
        question: 'Which dress cut works well for both apple and pear shapes?',
        answer:
          'Empire-waist and fluid A-line dresses flatter both shapes by skimming comfortably over the midsection and hips.',
      },
      {
        question: 'How should jeans differ between apple and pear silhouettes?',
        answer:
          'Apple silhouettes shine in slim-straight or mid-rise jeans that showcase legs, while pear silhouettes shine in wide-leg or bootcut denim.',
      },
    ],
    comparison: {
      leftGender: 'women',
      leftShapeId: 'apple',
      rightGender: 'women',
      rightShapeId: 'pear',
      rows: [
        {
          feature: 'Primary Weight Center',
          leftValue: 'Bust, ribcage, and central midsection',
          rightValue: 'Hips, seat, and upper thighs',
        },
        {
          feature: 'Waist-to-Hip Ratio',
          leftValue: 'Typically higher (0.85+) with gentle waist line',
          rightValue: 'Typically lower (0.72–0.80) with narrower upper waist',
        },
        {
          feature: 'Primary Styling Focus',
          leftValue: 'Lengthen torso vertically and highlight legs',
          rightValue: 'Broaden shoulders slightly and balance hip line',
        },
        {
          feature: 'Go-To Dresses',
          leftValue: 'Empire-waist midi, V-neck shift, faux-wrap',
          rightValue: 'A-line fit-and-flare, boat-neck midi, wrap dress',
        },
      ],
      howToTell: [
        'If your waist sits near your bust measurement and your legs stay noticeably trim, you align with Apple.',
        'If your waist slopes inward cleanly and your hips represent your widest point, you align with Pear.',
      ],
      leftTakeaway: 'Lean into open V-necks, fluid tunics, unbuttoned blazers, and clean straight-leg trousers.',
      rightTakeaway: 'Pair light, textured boat-neck tops with dark bootcut or wide-leg bottoms.',
    },
  },
  {
    path: '/rectangle-vs-hourglass-body-shape',
    kind: 'comparison',
    title: 'Rectangle vs Hourglass Body Shape Guide | FormFrame',
    description:
      'Compare rectangle vs hourglass waist-to-hip ratios, silhouette cues, and wardrobe tailoring strategies.',
    h1: 'Rectangle vs. Hourglass Body Shape',
    subtitle: 'Both share balanced shoulders and hips—waist indentation sets them apart.',
    gender: 'women',
    faqs: [
      {
        question: 'Can rectangle and hourglass shapes have identical bust and hip sizes?',
        answer:
          'Yes. Both typically have aligned bust and hip measurements; the distinction lies in how sharply the natural waist curves inward.',
      },
      {
        question: 'Where is the waist ratio cutoff between rectangle and hourglass?',
        answer:
          'Hourglass frames generally have a waist-to-hip ratio of 0.75 or lower, whereas rectangle frames sit around 0.80 or above.',
      },
      {
        question: 'How do outfit strategies differ between the two?',
        answer:
          'Hourglass outlines look effortless in bias and wrap cuts that trace existing curves, while rectangle outlines thrive with belts, pleats, and structured volume.',
      },
    ],
    comparison: {
      leftGender: 'women',
      leftShapeId: 'rectangle',
      rightGender: 'women',
      rightShapeId: 'hourglass',
      rows: [
        {
          feature: 'Shoulder-to-Hip Balance',
          leftValue: 'Balanced within ~5%',
          rightValue: 'Balanced within ~5%',
        },
        {
          feature: 'Waist Indentation',
          leftValue: 'Subtle straight transition (WHR ~0.80–0.88)',
          rightValue: 'Pronounced taper inward (WHR ~0.68–0.76)',
        },
        {
          feature: 'Primary Styling Focus',
          leftValue: 'Create dimension with belts, pleats, and texture',
          rightValue: 'Mirror natural curve with fluid, tailored lines',
        },
        {
          feature: 'Best Denim Cuts',
          leftValue: 'Paperbag pants, mom jeans, relaxed flares',
          rightValue: 'Contour high-rise straight and bootcut jeans',
        },
      ],
      howToTell: [
        'Divide your waist by your hips: 0.76 or lower points to Hourglass, while 0.80+ points toward Rectangle.',
        'If straight-cut trousers fit your waist and hips simultaneously without back gapping, Rectangle is likely.',
      ],
      leftTakeaway: 'Use paperbag trousers, peplum blouses, and belted trenches to sculpt playful waist contrast.',
      rightTakeaway: 'Choose fluid wrap dresses, darted shirts, and curve-contour denim that preserve effortless symmetry.',
    },
  },
  {
    path: '/inverted-triangle-vs-rectangle-body-shape',
    kind: 'comparison',
    title: 'Inverted Triangle vs Rectangle Body Shape | FormFrame',
    description:
      'Spot the difference between inverted triangle and rectangle proportions and discover tailored outfits for athletic frames.',
    h1: 'Inverted Triangle vs. Rectangle Body Shape',
    subtitle: 'Comparing athletic shoulder-dominant tapers with balanced straight proportions.',
    gender: 'women',
    faqs: [
      {
        question: 'How do I tell an inverted triangle from a rectangle frame?',
        answer:
          'Check shoulder or bust width against hips: inverted triangles measure 5%+ wider on top, while rectangles measure roughly even top and bottom.',
      },
      {
        question: 'Which necklines work best for inverted triangles versus rectangles?',
        answer:
          'Inverted triangles shine in V-necks that narrow the upper line, while rectangles enjoy boat necks, ruffles, and collars that build upper texture.',
      },
      {
        question: 'Do wide-leg trousers flatter both shapes?',
        answer:
          'Yes—wide-leg trousers balance broad shoulders on inverted triangles and add graceful volume on rectangles.',
      },
    ],
    comparison: {
      leftGender: 'women',
      leftShapeId: 'inverted-triangle',
      rightGender: 'women',
      rightShapeId: 'rectangle',
      rows: [
        {
          feature: 'Upper vs. Lower Ratio',
          leftValue: 'Shoulders/bust 5%+ wider than hips',
          rightValue: 'Shoulders, bust, and hips closely aligned',
        },
        {
          feature: 'Shoulder Profile',
          leftValue: 'Squared, athletic upper back and collarbone',
          rightValue: 'Even, straight vertical alignment to hips',
        },
        {
          feature: 'Primary Styling Focus',
          leftValue: 'Soften shoulders and add lower-half volume',
          rightValue: 'Build waist contrast and dimensional layering',
        },
        {
          feature: 'Top Choices',
          leftValue: 'Deep V-necks, raglan sleeves, dark matte tops',
          rightValue: 'Textured knits, tie-waist blouses, puff sleeves',
        },
      ],
      howToTell: [
        'Compare shoulder/bust circumference with hips—if your upper half exceeds hips by 2+ inches (5+ cm), Inverted Triangle fits best.',
        'If tops and bottoms usually match in width and size, you likely align with Rectangle.',
      ],
      leftTakeaway: 'Pair unpadded V-neck tops with pleated wide-leg trousers or A-line skirts for balanced symmetry.',
      rightTakeaway: 'Play with belted outerwear, pleated skirts, and textured tops to add sculpted waist shape.',
    },
  },
  {
    path: '/trapezoid-vs-inverted-triangle-men',
    kind: 'comparison',
    title: "Trapezoid vs Inverted Triangle Men's Shape | FormFrame",
    description:
      "Compare men's trapezoid and inverted triangle body shapes: shoulder-to-waist ratios, suit tailoring, and jean fits.",
    h1: "Trapezoid vs. Inverted Triangle (Men's Fit Guide)",
    subtitle: 'Two athletic male silhouettes—distinguished by how sharply the waist tapers.',
    gender: 'men',
    faqs: [
      {
        question: 'What separates a male trapezoid from an inverted triangle?',
        answer:
          'A trapezoid has a balanced 15–20% shoulder-to-waist taper, whereas an inverted triangle has a sharper 25%+ athletic drop requiring extra chest ease.',
      },
      {
        question: 'Which build has an easier time with off-the-rack suiting?',
        answer:
          'Trapezoid builds fit most modern tailored suits straight off the rack; inverted triangle builds often benefit from athletic-fit jackets or waist darting.',
      },
      {
        question: 'How do jean cuts differ between trapezoid and inverted triangle men?',
        answer:
          'Trapezoids look sharp in slim-straight denim, while inverted triangles look most balanced in relaxed-straight or athletic-taper cuts.',
      },
    ],
    comparison: {
      leftGender: 'men',
      leftShapeId: 'trapezoid',
      rightGender: 'men',
      rightShapeId: 'inverted-triangle',
      rows: [
        {
          feature: 'Shoulder-to-Waist Taper',
          leftValue: 'Moderate balanced taper (1.20–1.38 upper/waist)',
          rightValue: 'Sharp athletic V-taper (1.40+ upper/waist)',
        },
        {
          feature: 'Off-the-Rack Suiting',
          leftValue: 'Fits standard tailored drop 6 suits easily',
          rightValue: 'Needs athletic cut or jacket waist suppression',
        },
        {
          feature: 'Primary Styling Focus',
          leftValue: 'Maintain crisp natural lines without excess fabric',
          rightValue: 'Keep shoulders unpadded and add leg balance below',
        },
        {
          feature: 'Best Trouser Cuts',
          leftValue: 'Slim-straight chinos and tailored wool trousers',
          rightValue: 'Relaxed-straight jeans and pleated trousers',
        },
      ],
      howToTell: [
        'Divide your shoulder/chest average by your waist: under 1.38 indicates Trapezoid, while 1.40+ points to Inverted Triangle.',
        'If standard dress shirts fit both chest and waist cleanly, Trapezoid fits; if shirts billow at the waist when fitting shoulders, Inverted Triangle.',
      ],
      leftTakeaway: 'Stick with crisp tailored Oxfords, slim-straight chinos, and lightly structured two-button blazers.',
      rightTakeaway: 'Prioritize deconstructed unpadded blazers, V-neck/henley necklines, and relaxed-straight denim.',
    },
  },
];

const COMPLIANCE_ROUTES: SeoRouteConfig[] = [
  {
    path: '/about',
    kind: 'about',
    title: 'About FormFrame – Private Body Shape Calculator',
    description:
      'Learn how FormFrame calculates body shape proportions locally in your browser using positive, practical styling principles without photo uploads.',
    h1: 'About FormFrame',
    subtitle: 'Editorial proportion styling built for clarity, privacy, and everyday confidence.',
    faqs: HOME_FAQS,
  },
  {
    path: '/privacy-policy',
    kind: 'privacy',
    title: 'Privacy Policy | FormFrame',
    description:
      'FormFrame privacy commitment: zero photo uploads, local browser-only storage, and transparent Google AdSense cookie disclosures.',
    h1: 'Privacy Policy',
    subtitle: 'Zero photo uploads, zero account tracking, and full control over your browser data.',
    faqs: [],
  },
  {
    path: '/terms',
    kind: 'terms',
    title: 'Terms of Use | FormFrame',
    description:
      'Terms of use and general fashion styling disclaimer for FormFrame body shape calculators and wardrobe guides.',
    h1: 'Terms of Use',
    subtitle: 'Helpful editorial styling guidance and straightforward terms for using FormFrame.',
    faqs: [],
  },
  {
    path: '/contact',
    kind: 'contact',
    title: 'Contact FormFrame | Support & Feedback',
    description:
      'Reach the FormFrame editorial and engineering team via email for fit feedback, guide suggestions, or partnership questions.',
    h1: 'Contact FormFrame',
    subtitle: 'Questions about fit math, outfit guides, or accessibility? Send us a note anytime.',
    faqs: [],
  },
];

export const ALL_SEO_ROUTES: SeoRouteConfig[] = [
  {
    path: '/',
    kind: 'home',
    title: 'FormFrame – Body Shape Calculator & Outfit Guide',
    description:
      'Calculate your body shape privately in your browser with zero photo uploads. Get tailored proportion ratios, wardrobe picks, and a printable outfit cheat sheet.',
    h1: 'Discover Your Proportions & Signature Fits',
    subtitle:
      'Balance proportions with private measurement math or a 60-second visual quiz.',
    faqs: HOME_FAQS,
  },
  ...buildWomenShapeRoutes(),
  ...buildMenShapeRoutes(),
  ...COMPARISON_ROUTES,
  ...COMPLIANCE_ROUTES,
];

const ROUTE_MAP = new Map<string, SeoRouteConfig>(
  ALL_SEO_ROUTES.map((r) => [r.path, r])
);

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '').toLowerCase();
  return cleaned || '/';
}

export function matchRoute(pathname: string): SeoRouteConfig {
  const norm = normalizePathname(pathname);
  return ROUTE_MAP.get(norm) ?? ALL_SEO_ROUTES[0];
}
