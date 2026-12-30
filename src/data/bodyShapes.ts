export type Gender = 'women' | 'men';

export type WomenShapeId =
  | 'hourglass'
  | 'pear'
  | 'apple'
  | 'rectangle'
  | 'inverted-triangle';

export type MenShapeId =
  | 'trapezoid'
  | 'inverted-triangle'
  | 'rectangle'
  | 'triangle'
  | 'oval';

export type BodyShapeId = WomenShapeId | MenShapeId;

export type GarmentIconType =
  | 'top'
  | 'jeans'
  | 'dress'
  | 'jacket'
  | 'shirt'
  | 'trouser'
  | 'blazer'
  | 'layer';

export type OccasionTag = 'Everyday' | 'Work' | 'Evening';

export interface OutfitPick {
  name: string;
  fitNote: string;
  occasion: OccasionTag;
}

export interface OutfitCategory {
  key: string;
  label: string;
  iconType: GarmentIconType;
  picks: OutfitPick[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BodyShapeProfile {
  id: BodyShapeId;
  gender: Gender;
  name: string;
  tagline: string;
  proportionSummary: string;
  coreStylingGoal: string;
  visualCues: string[];
  categories: OutfitCategory[];
  quickShoppingChecklist: string[];
  fitsToSkip: string[];
  faqs: FaqItem[];
}

export const WOMEN_SHAPES: Record<WomenShapeId, BodyShapeProfile> = {
  hourglass: {
    id: 'hourglass',
    gender: 'women',
    name: 'Hourglass',
    tagline: 'Balanced bust and hip widths anchored by a clearly defined waist.',
    proportionSummary:
      'Your upper and lower body align evenly while your natural waist curves inward, creating natural symmetry.',
    coreStylingGoal:
      'Follow your natural waist curve and keep upper and lower visual weight balanced.',
    visualCues: [
      'Shoulders and hips align evenly',
      'Natural waist tapers noticeably inward',
      'Balanced fullness across bust and hips',
    ],
    categories: [
      {
        key: 'necklinesTops',
        label: 'Necklines & Tops',
        iconType: 'top',
        picks: [
          {
            name: 'Wrap & Surplice Tops',
            fitNote: 'Mirrors waist taper with an open neckline.',
            occasion: 'Everyday',
          },
          {
            name: 'Sweetheart & Scoop Necklines',
            fitNote: 'Softens shoulders and frames your collarbone cleanly.',
            occasion: 'Evening',
          },
          {
            name: 'Fitted Ribbed Knit Tops',
            fitNote: 'Follows torso contours without adding midsection bulk.',
            occasion: 'Everyday',
          },
          {
            name: 'Tailored Silk Button-Downs',
            fitNote: 'Waist darts preserve clean vertical proportion.',
            occasion: 'Work',
          },
        ],
      },
      {
        key: 'jeansBottoms',
        label: 'Jeans & Bottoms',
        iconType: 'jeans',
        picks: [
          {
            name: 'High-Rise Straight Jeans',
            fitNote: 'Anchors at narrowest waist without back gapping.',
            occasion: 'Everyday',
          },
          {
            name: 'Mid-to-High Bootcut Denim',
            fitNote: 'Balances hip curves with subtle leg elongation.',
            occasion: 'Everyday',
          },
          {
            name: 'Tailored High-Waist Trousers',
            fitNote: 'Flat front drapes smoothly over hip line.',
            occasion: 'Work',
          },
          {
            name: 'Contour-Waist Wide-Leg Pants',
            fitNote: 'Defines the waist while flowing cleanly down.',
            occasion: 'Work',
          },
        ],
      },
      {
        key: 'dresses',
        label: 'Dresses',
        iconType: 'dress',
        picks: [
          {
            name: 'Classic Wrap Midi Dress',
            fitNote: 'Self-tie belt adjusts precisely to natural waist.',
            occasion: 'Everyday',
          },
          {
            name: 'Fit-and-Flare Dress',
            fitNote: 'Structured bodice with fluid A-line hip movement.',
            occasion: 'Work',
          },
          {
            name: 'Bias-Cut Slip Dress',
            fitNote: 'Fluid silk drape skims curves without stiffness.',
            occasion: 'Evening',
          },
          {
            name: 'Belted Shirtdress',
            fitNote: 'Crisp tailoring paired with clean waist definition.',
            occasion: 'Work',
          },
        ],
      },
      {
        key: 'jacketsLayers',
        label: 'Jackets & Layers',
        iconType: 'jacket',
        picks: [
          {
            name: 'Single-Breasted Tailored Blazer',
            fitNote: 'Nipped waist maintains balanced shoulder-to-hip line.',
            occasion: 'Work',
          },
          {
            name: 'Cropped Moto or Denim Jacket',
            fitNote: 'Hits at waist bone to highlight symmetry.',
            occasion: 'Everyday',
          },
          {
            name: 'Belted Wool Wrap Coat',
            fitNote: 'Warmth with an unbroken belted waist point.',
            occasion: 'Evening',
          },
          {
            name: 'Fine-Gauge Cardigan',
            fitNote: 'Lightweight knit layers cleanly over fitted tops.',
            occasion: 'Everyday',
          },
        ],
      },
    ],
    quickShoppingChecklist: [
      'Seek contour waistbands to prevent back-waist gapping',
      'Pick fluid mid-weight fabrics like silk, modal, merino',
      'Look for princess seams or waist darts',
      'Hem cropped jackets near high hip or waist',
      'Pair V-necks or scoop necks with high-rise bottoms',
    ],
    fitsToSkip: [
      'Swap oversized boxy cuts for gently waisted silhouettes',
      'Trade rigid denim for blended recovery stretch denim',
      'Replace shapeless shifts with bias-cut or tailored midis',
      'Swap high-neck ruffles for clean open necklines',
    ],
    faqs: [
      {
        question: 'What waist-to-hip ratio defines an hourglass body shape?',
        answer:
          'An hourglass frame typically has a waist-to-hip ratio of 0.75 or lower, with bust and hip widths within 5%.',
      },
      {
        question: 'Can you have an hourglass shape at any size or height?',
        answer:
          'Yes. Body shape depends strictly on proportional ratios between bust, waist, and hips—not size or height.',
      },
      {
        question: 'Which jeans prevent waist gapping for hourglass proportions?',
        answer:
          'Curvy-fit high-rise straight or bootcut jeans with contoured waistbands fit fuller hips without lower-back gapping.',
      },
      {
        question: 'What jacket length flatters an hourglass frame best?',
        answer:
          'Jackets ending at the natural waist or high hipbone preserve waist definition cleanly.',
      },
    ],
  },
  pear: {
    id: 'pear',
    gender: 'women',
    name: 'Pear',
    tagline: 'Graceful narrow shoulders paired with fuller, defined hips and thighs.',
    proportionSummary:
      'Your hips measure wider than your bust and shoulders, creating a grounded lower silhouette with a clearly defined waist.',
    coreStylingGoal:
      'Draw visual focus upward toward your shoulders and collarbone while letting bottoms drape cleanly.',
    visualCues: [
      'Hips measure wider than bust and shoulders',
      'Waist slopes cleanly above the hip curve',
      'Shoulders appear slightly narrower and softly sloped',
    ],
    categories: [
      {
        key: 'necklinesTops',
        label: 'Necklines & Tops',
        iconType: 'top',
        picks: [
          {
            name: 'Boat & Off-Shoulder Tops',
            fitNote: 'Widens upper frame horizontally to balance hips.',
            occasion: 'Everyday',
          },
          {
            name: 'Square-Neck Puff-Sleeve Blouse',
            fitNote: 'Adds soft shoulder structure and draws eyes up.',
            occasion: 'Work',
          },
          {
            name: 'Bright or Textured Knits',
            fitNote: 'Light upper tones create effortless top-bottom balance.',
            occasion: 'Everyday',
          },
          {
            name: 'Draped Cowl-Neck Shell',
            fitNote: 'Brings soft volume to collarbone and chest.',
            occasion: 'Evening',
          },
        ],
      },
      {
        key: 'jeansBottoms',
        label: 'Jeans & Bottoms',
        iconType: 'jeans',
        picks: [
          {
            name: 'Dark-Wash Wide-Leg Jeans',
            fitNote: 'Straight hip-to-floor line creates balanced length.',
            occasion: 'Everyday',
          },
          {
            name: 'High-Rise Bootcut Trousers',
            fitNote: 'Subtle ankle flare offsets hip curve smoothly.',
            occasion: 'Work',
          },
          {
            name: 'A-Line Midi Skirt',
            fitNote: 'Anchors at waist and glides cleanly over hips.',
            occasion: 'Everyday',
          },
          {
            name: 'Flat-Front Tailored Trousers',
            fitNote: 'Clean side seams keep lower lines sleek.',
            occasion: 'Work',
          },
        ],
      },
      {
        key: 'dresses',
        label: 'Dresses',
        iconType: 'dress',
        picks: [
          {
            name: 'A-Line Fit-and-Flare Dress',
            fitNote: 'Defines narrow waist while skimming freely over hips.',
            occasion: 'Everyday',
          },
          {
            name: 'Wrap Dress with Flutter Sleeves',
            fitNote: 'Balances shoulder width with flowing skirt.',
            occasion: 'Work',
          },
          {
            name: 'Empire-Waist Maxi Dress',
            fitNote: 'Lifts waistline and elongates lower proportions.',
            occasion: 'Evening',
          },
          {
            name: 'Boat-Neck Shift Midi',
            fitNote: 'Broadens collarbone while gliding past the thigh.',
            occasion: 'Work',
          },
        ],
      },
      {
        key: 'jacketsLayers',
        label: 'Jackets & Layers',
        iconType: 'jacket',
        picks: [
          {
            name: 'Structured Shoulder Blazer',
            fitNote: 'Light shoulder tailoring aligns upper width with hips.',
            occasion: 'Work',
          },
          {
            name: 'Cropped Utility Jacket',
            fitNote: 'Stops above fullest hip to keep lines crisp.',
            occasion: 'Everyday',
          },
          {
            name: 'A-Line Trench Coat',
            fitNote: 'Cinched waist and flared hem echo natural curve.',
            occasion: 'Work',
          },
          {
            name: 'Open-Front Short Cardigan',
            fitNote: 'Adds upper texture without clinging at hip.',
            occasion: 'Everyday',
          },
        ],
      },
    ],
    quickShoppingChecklist: [
      'Choose boat, square, or Bardot necklines up top',
      'Wear lighter tones or texture on your upper half',
      'Pick dark matte bottoms with clean pocket-minimal hips',
      'End blazers above or below the fullest hip point',
      'Opt for high-rise bottoms to highlight your waist',
    ],
    fitsToSkip: [
      'Swap bulky hip cargo pockets for clean-front trousers',
      'Trade ultra-tapered hems for straight, bootcut, or wide legs',
      'Replace mid-hip boxy sweaters with tucked or cropped tops',
      'Swap narrow halter straps for structured shoulder seams',
    ],
    faqs: [
      {
        question: 'How do I know if I have a pear body shape?',
        answer:
          'A pear shape has hip measurements at least 5% wider than bust or shoulders, paired with a defined waist.',
      },
      {
        question: 'What dress silhouette flatters a pear body shape most?',
        answer:
          'A-line and fit-and-flare dresses define your waist and skim smoothly over hips while drawing focus to the neckline.',
      },
      {
        question: 'Which jeans are best for balancing wider hips?',
        answer:
          'High-rise bootcut, flare, and wide-leg jeans in darker washes create a continuous vertical line from hip to shoe.',
      },
      {
        question: 'Where should tops and jackets end on a pear figure?',
        answer:
          'Tucked tops or cropped jackets ending at the high hip highlight your waist cleanly.',
      },
    ],
  },
  apple: {
    id: 'apple',
    gender: 'women',
    name: 'Apple',
    tagline: 'Soft, balanced upper frame with fullness centered through the midsection and great legs.',
    proportionSummary:
      'Your shoulders and bust carry natural presence with a softly rounded waist, often paired with slender arms, hips, and legs.',
    coreStylingGoal:
      'Create clean vertical lines through the torso while spotlighting your collarbone and legs.',
    visualCues: [
      'Bust and midsection carry fuller central volume',
      'Waistline transitions softly without sharp indentation',
      'Hips and legs stay sleek and proportional',
    ],
    categories: [
      {
        key: 'necklinesTops',
        label: 'Necklines & Tops',
        iconType: 'top',
        picks: [
          {
            name: 'V-Neck Tunic Blouse',
            fitNote: 'Elongates upper torso and drapes cleanly past waist.',
            occasion: 'Everyday',
          },
          {
            name: 'Empire-Seam Flow Top',
            fitNote: 'Defines beneath bust and skims fluidly below.',
            occasion: 'Work',
          },
          {
            name: 'Open-Collar Silk Shirt',
            fitNote: 'Creates an effortless vertical line neck to hem.',
            occasion: 'Work',
          },
          {
            name: 'Asymmetric Draped Top',
            fitNote: 'Diagonal fabric movement lengthens the torso.',
            occasion: 'Evening',
          },
        ],
      },
      {
        key: 'jeansBottoms',
        label: 'Jeans & Bottoms',
        iconType: 'jeans',
        picks: [
          {
            name: 'Mid-Rise Straight-Leg Jeans',
            fitNote: 'Comfortable waist fit showcasing streamlined legs.',
            occasion: 'Everyday',
          },
          {
            name: 'Pull-On Stretch Ponte Pants',
            fitNote: 'Flat smooth waistband skips front zipper bulk.',
            occasion: 'Work',
          },
          {
            name: 'Relaxed Slim-Tapered Trousers',
            fitNote: 'Highlights trim ankles beneath flowy tops.',
            occasion: 'Work',
          },
          {
            name: 'Knee-Length Bias Skirt',
            fitNote: 'Brings lower movement and spotlights great legs.',
            occasion: 'Evening',
          },
        ],
      },
      {
        key: 'dresses',
        label: 'Dresses',
        iconType: 'dress',
        picks: [
          {
            name: 'Empire-Waist Midi Dress',
            fitNote: 'Anchors under ribcage and flows smoothly downward.',
            occasion: 'Everyday',
          },
          {
            name: 'A-Line Shift Dress',
            fitNote: 'Structured drape skims torso while showing legs.',
            occasion: 'Work',
          },
          {
            name: 'Faux-Wrap V-Neck Dress',
            fitNote: 'Diagonal front lines lengthen the torso cleanly.',
            occasion: 'Evening',
          },
          {
            name: 'Tunic Shirtdress',
            fitNote: 'Open collar and straight drape feel effortless.',
            occasion: 'Everyday',
          },
        ],
      },
      {
        key: 'jacketsLayers',
        label: 'Jackets & Layers',
        iconType: 'jacket',
        picks: [
          {
            name: 'Open-Front Longline Blazer',
            fitNote: 'Unbuttoned vertical lapels frame and lengthen torso.',
            occasion: 'Work',
          },
          {
            name: 'Waterfall Drape Cardigan',
            fitNote: 'Soft cascading fronts add gentle vertical motion.',
            occasion: 'Everyday',
          },
          {
            name: 'Single-Button Tailored Coat',
            fitNote: 'Open neckline avoids crowding chest and waist.',
            occasion: 'Evening',
          },
          {
            name: 'Structured Linen Duster',
            fitNote: 'Breezy long silhouette balances head-to-toe proportion.',
            occasion: 'Everyday',
          },
        ],
      },
    ],
    quickShoppingChecklist: [
      'Pick V-necks, scoop necks, or open collars',
      'Favor fluid fabrics like georgette, rayon, fine linen',
      'Wear open blazers and cardigans for vertical lines',
      'Highlight legs with straight jeans or knee-length hems',
      'Choose side-zip or flat elastic waistbands',
    ],
    fitsToSkip: [
      'Swap tight center belts for sleek vertical layering',
      'Trade high boxy crewnecks for open V-neck cuts',
      'Replace stiff pleated-front pants with flat-front trousers',
      'Swap heavy cropped knits for soft mid-hip tunics',
    ],
    faqs: [
      {
        question: 'What defines an apple body shape?',
        answer:
          'An apple shape carries fuller volume through bust and midsection, with a waist-to-hip ratio near 0.85+ and trim legs.',
      },
      {
        question: 'Which necklines elongate an apple silhouette?',
        answer:
          'V-necks, sweetheart cuts, and unbuttoned shirt collars draw focus vertically and open the collarbone area.',
      },
      {
        question: 'Are dresses or separates easier to style for apple shapes?',
        answer:
          'Both work smoothly: empire-waist dresses give one-piece ease, while V-neck tunics with slim pants highlight your legs.',
      },
      {
        question: 'How should jackets be worn on an apple frame?',
        answer:
          'Wearing single-breasted blazers or longline cardigans unbuttoned creates two clean vertical lines that lengthen the torso.',
      },
    ],
  },
  rectangle: {
    id: 'rectangle',
    gender: 'women',
    name: 'Rectangle',
    tagline: 'Clean, athletic alignment where shoulders, waist, and hips share a straight line.',
    proportionSummary:
      'Your bust, waist, and hip widths stay closely aligned, creating a balanced vertical frame suited to structured tailoring and texture.',
    coreStylingGoal:
      'Introduce gentle waist definition or playful volume at the bust and hips for dimensional shape.',
    visualCues: [
      'Bust and hips align within a narrow margin',
      'Waist shows a subtle, straight transition',
      'Long, balanced athletic proportions',
    ],
    categories: [
      {
        key: 'necklinesTops',
        label: 'Necklines & Tops',
        iconType: 'top',
        picks: [
          {
            name: 'Peplum & Tie-Waist Blouses',
            fitNote: 'Subtle waist flare creates soft hourglass dimension.',
            occasion: 'Work',
          },
          {
            name: 'Ruffle or Textured Scoop Tops',
            fitNote: 'Adds gentle texture and curve across chest.',
            occasion: 'Everyday',
          },
          {
            name: 'Halter & Halter-Mock Tops',
            fitNote: 'Spotlights toned shoulders and frames upper back.',
            occasion: 'Evening',
          },
          {
            name: 'Tucked Crisp Poplin Shirt',
            fitNote: 'French-tucked into high-rise bottoms defines waist cleanly.',
            occasion: 'Work',
          },
        ],
      },
      {
        key: 'jeansBottoms',
        label: 'Jeans & Bottoms',
        iconType: 'jeans',
        picks: [
          {
            name: 'Paperbag-Waist Tapered Pants',
            fitNote: 'Belted high waist cinches while pleats add contour.',
            occasion: 'Work',
          },
          {
            name: 'High-Rise Mom & Relaxed Jeans',
            fitNote: 'Curved hip seam adds casual shape effortlessly.',
            occasion: 'Everyday',
          },
          {
            name: 'Flared & Wide-Leg Denim',
            fitNote: 'Creates graceful movement from thigh to floor.',
            occasion: 'Everyday',
          },
          {
            name: 'Pleated Midi Skirt',
            fitNote: 'Accordion pleats bring dynamic volume and contrast.',
            occasion: 'Evening',
          },
        ],
      },
      {
        key: 'dresses',
        label: 'Dresses',
        iconType: 'dress',
        picks: [
          {
            name: 'Belted Fit-and-Flare Dress',
            fitNote: 'Cinched waist plus flared skirt builds curve.',
            occasion: 'Everyday',
          },
          {
            name: 'Wrap Midi Dress',
            fitNote: 'Diagonal wrap seams draw focus inward at waist.',
            occasion: 'Work',
          },
          {
            name: 'Cut-Out or Ruched Midi Dress',
            fitNote: 'Side ruching sculpts subtle waist indentation.',
            occasion: 'Evening',
          },
          {
            name: 'Tiered Sun Dress',
            fitNote: 'Breezy tiers add natural fullness and motion.',
            occasion: 'Everyday',
          },
        ],
      },
      {
        key: 'jacketsLayers',
        label: 'Jackets & Layers',
        iconType: 'jacket',
        picks: [
          {
            name: 'Belted Trench or Safari Jacket',
            fitNote: 'Tie-belt builds waist definition over crisp shoulders.',
            occasion: 'Work',
          },
          {
            name: 'Cropped Bouclé Jacket',
            fitNote: 'Textured weave adds dimension to straight torsos.',
            occasion: 'Work',
          },
          {
            name: 'Tailored Single-Button Blazer',
            fitNote: 'Sharp lapels taper inward at center button.',
            occasion: 'Evening',
          },
          {
            name: 'Boxy Cropped Denim Jacket',
            fitNote: 'Pairs cleanly with high-waisted flared skirts.',
            occasion: 'Everyday',
          },
        ],
      },
    ],
    quickShoppingChecklist: [
      'Use belts, wrap ties, and tucked tops for waist shape',
      'Try pleated skirts, paperbag pants, and textured weaves',
      'Choose tops with ruffles, puff sleeves, or asymmetry',
      'Pair fitted tops with wide-leg or flared bottoms',
      'Look for princess seams or ruching on dresses',
    ],
    fitsToSkip: [
      'Swap unshaped sack dresses for belted or ruched midis',
      'Trade ultra-low-rise jeans for mid-to-high-rise contoured cuts',
      'Replace untucked boxy tees with French-tucked structured tops',
      'Swap flat monochrome looks for layered fabric contrast',
    ],
    faqs: [
      {
        question: 'How do you identify a rectangle body shape?',
        answer:
          'A rectangle body shape has bust and hip widths within 5% of each other and a subtle waist indentation.',
      },
      {
        question: 'What is the easiest way to add waist definition to a rectangle frame?',
        answer:
          'Tucking tops into high-rise belted trousers or wearing wrap and fit-and-flare dresses builds instant waist contrast.',
      },
      {
        question: 'Which jeans add subtle curve to a rectangle body shape?',
        answer:
          'High-rise mom jeans, curved-yoke straight denim, and bootcut styles naturally add dimension around the hips.',
      },
      {
        question: 'Do oversized blazers work for rectangle proportions?',
        answer:
          'Yes—especially layered over a tucked fitted top or cinched with a slim belt for shape.',
      },
    ],
  },
  'inverted-triangle': {
    id: 'inverted-triangle',
    gender: 'women',
    name: 'Inverted Triangle',
    tagline: 'Strong, athletic shoulders and upper frame paired with sleek hips and narrow legs.',
    proportionSummary:
      'Your shoulders or bust measure wider than your hips, creating an athletic V-taper silhouette with streamlined lower proportions.',
    coreStylingGoal:
      'Soften the upper shoulder line while adding balanced volume and movement below the waist.',
    visualCues: [
      'Shoulders or bust sit wider than hips',
      'Athletic upper back and collarbone structure',
      'Slender hips, seat, and lower legs',
    ],
    categories: [
      {
        key: 'necklinesTops',
        label: 'Necklines & Tops',
        iconType: 'top',
        picks: [
          {
            name: 'Deep V-Neck & Scoop Tops',
            fitNote: 'Draws focus inward, softening upper shoulder breadth.',
            occasion: 'Everyday',
          },
          {
            name: 'Raglan & Dolman Sleeve Knits',
            fitNote: 'Sloped sleeve seams gently round athletic shoulders.',
            occasion: 'Everyday',
          },
          {
            name: 'Asymmetric One-Shoulder Top',
            fitNote: 'Diagonal neckline breaks up horizontal shoulder width.',
            occasion: 'Evening',
          },
          {
            name: 'Dark Matte Silk Camisole',
            fitNote: 'Streamlines upper torso under wide-leg trousers.',
            occasion: 'Work',
          },
        ],
      },
      {
        key: 'jeansBottoms',
        label: 'Jeans & Bottoms',
        iconType: 'jeans',
        picks: [
          {
            name: 'Wide-Leg Pleated Trousers',
            fitNote: 'Adds structured hip volume to mirror shoulder width.',
            occasion: 'Work',
          },
          {
            name: 'Relaxed Boyfriend & Baggy Jeans',
            fitNote: 'Builds visual weight below waist for balance.',
            occasion: 'Everyday',
          },
          {
            name: 'Light-Wash Flare Denim',
            fitNote: 'Brighter washes and flared hems ground proportions.',
            occasion: 'Everyday',
          },
          {
            name: 'Full A-Line & Pleated Skirts',
            fitNote: 'Creates graceful hip fullness balancing broad shoulders.',
            occasion: 'Evening',
          },
        ],
      },
      {
        key: 'dresses',
        label: 'Dresses',
        iconType: 'dress',
        picks: [
          {
            name: 'A-Line V-Neck Midi Dress',
            fitNote: 'Narrows neckline while flaring smoothly from waist.',
            occasion: 'Everyday',
          },
          {
            name: 'Fit-and-Flare Tank Dress',
            fitNote: 'Clean thicker straps paired with fuller pleated skirt.',
            occasion: 'Work',
          },
          {
            name: 'Tulip-Skirt Wrap Dress',
            fitNote: 'Adds hip dimension while keeping bodice sleek.',
            occasion: 'Evening',
          },
          {
            name: 'Drop-Waist Pleated Dress',
            fitNote: 'Lowers visual focus and adds lower movement.',
            occasion: 'Work',
          },
        ],
      },
      {
        key: 'jacketsLayers',
        label: 'Jackets & Layers',
        iconType: 'jacket',
        picks: [
          {
            name: 'Unstructured Soft-Shoulder Blazer',
            fitNote: 'Zero padding lets shoulder seams fall naturally.',
            occasion: 'Work',
          },
          {
            name: 'Collarless Swing Coat',
            fitNote: 'Flared hem echoes A-line volume without shoulder bulk.',
            occasion: 'Evening',
          },
          {
            name: 'Longline Open Cardigan',
            fitNote: 'Adds gentle vertical lines past the hip.',
            occasion: 'Everyday',
          },
          {
            name: 'Belted Soft Trench',
            fitNote: 'Highlights waist and flares cleanly over thighs.',
            occasion: 'Work',
          },
        ],
      },
    ],
    quickShoppingChecklist: [
      'Choose V-necks, scoop necks, and raglan sleeves',
      'Add lower volume with wide-leg pants and A-line skirts',
      'Wear lighter washes, prints, and pockets on bottoms',
      'Pick unstructured jackets without shoulder pads',
      'Keep tops simple when wearing statement bottoms',
    ],
    fitsToSkip: [
      'Swap stiff shoulder pads for smooth raglan sleeves',
      'Trade wide boat necks for center-drawing V-necks',
      'Replace ultra-skinny jeans with relaxed or wide-leg cuts',
      'Swap upper-chest ruffles for sleek drop necklaces',
    ],
    faqs: [
      {
        question: 'What measurements indicate an inverted triangle body shape?',
        answer:
          'An inverted triangle occurs when shoulders or bust measure at least 5% wider than hips, creating an athletic V-taper.',
      },
      {
        question: 'What jeans balance broad shoulders best?',
        answer:
          'Wide-leg, flare, and relaxed boyfriend jeans add volume below the waist so shoulders and hips look symmetrical.',
      },
      {
        question: 'Which necklines flatter an inverted triangle frame?',
        answer:
          'Deep V-necks, scoop necks, and asymmetric necklines pull focus inward and lengthen the torso.',
      },
      {
        question: 'Should inverted triangle figures avoid blazers?',
        answer:
          'Not at all—choose unpadded, soft-shouldered, or collarless blazers with slim lapels for clean drape.',
      },
    ],
  },
};

export const MEN_SHAPES: Record<MenShapeId, BodyShapeProfile> = {
  trapezoid: {
    id: 'trapezoid',
    gender: 'men',
    name: 'Trapezoid',
    tagline: 'Broad shoulders and chest tapering smoothly to a trim, proportional waist.',
    proportionSummary:
      'Your shoulders and chest exceed your waist in a balanced athletic ratio, giving tailored menswear an effortless fit.',
    coreStylingGoal:
      'Preserve clean tailored lines that honor your natural shoulder-to-waist taper.',
    visualCues: [
      'Shoulders sit clearly wider than waist and hips',
      'Balanced, well-proportioned chest and upper back',
      'Moderate taper from ribcage to hip',
    ],
    categories: [
      {
        key: 'shirtsNecklines',
        label: 'Shirts & Necklines',
        iconType: 'shirt',
        picks: [
          {
            name: 'Tailored Oxford Button-Down',
            fitNote: 'Follows natural shoulder line with clean side seams.',
            occasion: 'Work',
          },
          {
            name: 'Fine-Knit Polo Shirt',
            fitNote: 'Frames upper chest without excess waist fabric.',
            occasion: 'Everyday',
          },
          {
            name: 'Crewneck Merino Sweater',
            fitNote: 'Clean neckline frames broad collarbones effortlessly.',
            occasion: 'Everyday',
          },
          {
            name: 'Spread-Collar Dress Shirt',
            fitNote: 'Complements proportional shoulders cleanly under suiting.',
            occasion: 'Evening',
          },
        ],
      },
      {
        key: 'trousersJeans',
        label: 'Trousers & Jeans',
        iconType: 'trouser',
        picks: [
          {
            name: 'Slim-Straight Chino',
            fitNote: 'Balanced taper matches upper-body structure seamlessly.',
            occasion: 'Everyday',
          },
          {
            name: 'Tailored Wool Trousers',
            fitNote: 'Clean mid-rise drape sharpens belt-to-shoe lines.',
            occasion: 'Work',
          },
          {
            name: 'Dark Indigo Straight Denim',
            fitNote: 'Versatile cut anchoring casual and smart outfits.',
            occasion: 'Everyday',
          },
          {
            name: 'Single-Pleat Dress Pants',
            fitNote: 'Adds refined drape for evening formal tailoring.',
            occasion: 'Evening',
          },
        ],
      },
      {
        key: 'jacketsBlazers',
        label: 'Jackets & Blazers',
        iconType: 'blazer',
        picks: [
          {
            name: 'Two-Button Unstructured Blazer',
            fitNote: 'Natural shoulders mirror your athletic frame cleanly.',
            occasion: 'Work',
          },
          {
            name: 'Suede or Wool Bomber Jacket',
            fitNote: 'Ribbed hem highlights clean shoulder-to-waist taper.',
            occasion: 'Everyday',
          },
          {
            name: 'Single-Breasted Peak-Lapel Suit',
            fitNote: 'Subtle waist suppression elevates formal posture.',
            occasion: 'Evening',
          },
          {
            name: 'Cropped Harrington Jacket',
            fitNote: 'Crisp waist finish elongates leg proportions.',
            occasion: 'Everyday',
          },
        ],
      },
      {
        key: 'layering',
        label: 'Layering',
        iconType: 'layer',
        picks: [
          {
            name: 'Fine-Gauge V-Neck Knit',
            fitNote: 'Layers smoothly over collars without chest bulk.',
            occasion: 'Work',
          },
          {
            name: 'Lightweight Overshirt',
            fitNote: 'Adds crisp upper-body texture on weekends.',
            occasion: 'Everyday',
          },
          {
            name: 'Tailored Wool Overcoat',
            fitNote: 'Three-quarter length emphasizes clean vertical lines.',
            occasion: 'Evening',
          },
          {
            name: 'Quarter-Zip Cotton Pullover',
            fitNote: 'Adjustable collar frames chest and jawline.',
            occasion: 'Everyday',
          },
        ],
      },
    ],
    quickShoppingChecklist: [
      'Choose tailored or athletic-slim over boxy regular cuts',
      'Pick jackets with soft unpadded natural shoulders',
      'Keep trouser breaks crisp (no-break or quarter-break)',
      'Wear subtle checks, textured knits, and layered shirts',
      'Align shirt seams cleanly at your shoulder bone',
    ],
    fitsToSkip: [
      'Swap oversized boxy shirts for tailored tapered cuts',
      'Trade ultra-skinny jeans for slim-straight or athletic tapers',
      'Replace heavily padded shoulders with soft natural construction',
      'Swap extra-long tees for crisp mid-fly hems',
    ],
    faqs: [
      {
        question: 'What defines a trapezoid male body shape?',
        answer:
          'A trapezoid build has shoulders and chest roughly 15–25% wider than the waist, forming a balanced classic V-taper.',
      },
      {
        question: 'What trouser fit works best for trapezoid builds?',
        answer:
          'Slim-straight and tailored tapered trousers match the balanced upper frame without feeling too tight or loose.',
      },
      {
        question: 'Do trapezoid frames need shoulder padding in blazers?',
        answer:
          'Usually no—lightweight or unpadded natural shoulders follow your existing shoulder line cleanly.',
      },
      {
        question: 'Can trapezoid builds wear horizontal stripes?',
        answer:
          'Yes, both subtle horizontal knits and vertical tailoring sit cleanly on balanced trapezoid proportions.',
      },
    ],
  },
  'inverted-triangle': {
    id: 'inverted-triangle',
    gender: 'men',
    name: 'Inverted Triangle',
    tagline: 'Pronounced broad shoulders and muscular chest tapering sharply to a narrow waist.',
    proportionSummary:
      'Your upper torso carries broad athletic width across shoulders and lats, tapering sharply to a compact waist and slim hips.',
    coreStylingGoal:
      'Keep upper tailoring clean and unpadded while adding balanced structure to the lower half.',
    visualCues: [
      'Shoulders and chest sit markedly wider than waist',
      'Noticeable V-taper along lats and ribcage',
      'Slim hips and narrow waist relative to chest',
    ],
    categories: [
      {
        key: 'shirtsNecklines',
        label: 'Shirts & Necklines',
        iconType: 'shirt',
        picks: [
          {
            name: 'V-Neck & Open-Collar Polos',
            fitNote: 'Draws focus inward and softens broad shoulders.',
            occasion: 'Everyday',
          },
          {
            name: 'Athletic-Fit Stretch Dress Shirts',
            fitNote: 'Extra chest room with clean tapered waist.',
            occasion: 'Work',
          },
          {
            name: 'Henley Long-Sleeve Tee',
            fitNote: 'Vertical button placket breaks up broad chest.',
            occasion: 'Everyday',
          },
          {
            name: 'Unbuttoned Camp-Collar Shirt',
            fitNote: 'Relaxed collar sits comfortably across broad shoulders.',
            occasion: 'Evening',
          },
        ],
      },
      {
        key: 'trousersJeans',
        label: 'Trousers & Jeans',
        iconType: 'trouser',
        picks: [
          {
            name: 'Relaxed Straight-Leg Jeans',
            fitNote: 'Substantial leg volume balances broad upper frames.',
            occasion: 'Everyday',
          },
          {
            name: 'Pleated Tailored Trousers',
            fitNote: 'Adds clean thigh room matching upper-body presence.',
            occasion: 'Work',
          },
          {
            name: 'Athletic-Taper Chinos',
            fitNote: 'Roomy thighs tapering cleanly to balanced ankles.',
            occasion: 'Everyday',
          },
          {
            name: 'Textured Flannel Suit Pants',
            fitNote: 'Heavier drape weight grounds the lower silhouette.',
            occasion: 'Evening',
          },
        ],
      },
      {
        key: 'jacketsBlazers',
        label: 'Jackets & Blazers',
        iconType: 'blazer',
        picks: [
          {
            name: 'Unstructured Deconstructed Blazer',
            fitNote: 'Soft shoulders hug your frame without extra bulk.',
            occasion: 'Work',
          },
          {
            name: 'Relaxed Chore Jacket',
            fitNote: 'Lower hip pockets draw visual weight downward.',
            occasion: 'Everyday',
          },
          {
            name: 'Single-Breasted Slim-Lapel Suit',
            fitNote: 'Narrower lapels avoid exaggerating chest width.',
            occasion: 'Evening',
          },
          {
            name: 'Raglan-Sleeve Field Jacket',
            fitNote: 'Sloped sleeve seam smooths angular shoulders.',
            occasion: 'Everyday',
          },
        ],
      },
      {
        key: 'layering',
        label: 'Layering',
        iconType: 'layer',
        picks: [
          {
            name: 'Lightweight Cardigan',
            fitNote: 'Deep V-opening lengthens torso and streamlines chest.',
            occasion: 'Work',
          },
          {
            name: 'Raglan Sweatshirt',
            fitNote: 'Diagonal shoulder seaming softens broad deltoids.',
            occasion: 'Everyday',
          },
          {
            name: 'Single-Breasted Trench Coat',
            fitNote: 'Straight cut connects upper and lower frames.',
            occasion: 'Evening',
          },
          {
            name: 'Tonal Crewneck Base Layer',
            fitNote: 'Matte mid-tones on top balance lighter trousers.',
            occasion: 'Everyday',
          },
        ],
      },
    ],
    quickShoppingChecklist: [
      'Seek athletic-fit shirts with chest ease and waist darts',
      'Skip shoulder pads—choose unstructured blazers and raglan sleeves',
      'Pair broad tops with straight, relaxed, or pleated trousers',
      'Wear darker solids on top with lighter pants below',
      'Use V-necks and henleys to draw focus inward',
    ],
    fitsToSkip: [
      'Swap spray-on skinny jeans for relaxed-straight or athletic-taper pants',
      'Trade padded double-breasted jackets for soft single-breasted blazers',
      'Replace boxy sized-up shirts with tapered athletic cuts',
      'Swap chest flaps and epaulets for clean minimal surfaces',
    ],
    faqs: [
      {
        question: 'How is an inverted triangle build different from a trapezoid?',
        answer:
          'An inverted triangle has a sharper 25%+ chest-to-waist difference, creating a much steeper athletic V-taper.',
      },
      {
        question: 'Why should inverted triangle builds avoid skinny jeans?',
        answer:
          'Overly tight trousers exaggerate top-heaviness; straight-leg or athletic-taper pants restore head-to-toe proportion.',
      },
      {
        question: 'What dress shirts fit a broad chest and narrow waist?',
        answer:
          'Choose athletic-fit shirts with stretch fabric or have standard shirts tailored with back waist darts.',
      },
      {
        question: 'Which jacket details flatten broad shoulders cleanly?',
        answer:
          'Unstructured shoulders, slim notch lapels, and lower hip pockets distribute visual balance evenly.',
      },
    ],
  },
  rectangle: {
    id: 'rectangle',
    gender: 'men',
    name: 'Rectangle',
    tagline: 'Streamlined, even proportions where shoulders, waist, and hips align cleanly.',
    proportionSummary:
      'Your shoulder, chest, and waist widths stay closely aligned, forming a lean straight canvas suited to structured layering.',
    coreStylingGoal:
      'Build subtle upper-body structure at the shoulders while keeping the waist tailored and crisp.',
    visualCues: [
      'Shoulders, chest, and hips share similar width',
      'Straight torso profile with minimal taper',
      'Clean posture suited to structured layers',
    ],
    categories: [
      {
        key: 'shirtsNecklines',
        label: 'Shirts & Necklines',
        iconType: 'shirt',
        picks: [
          {
            name: 'Structured Poplin Dress Shirt',
            fitNote: 'Crisp collar and chest pockets add upper breadth.',
            occasion: 'Work',
          },
          {
            name: 'Horizontal-Textured Crewneck',
            fitNote: 'Waffle or cable knits broaden chest naturally.',
            occasion: 'Everyday',
          },
          {
            name: 'Piqué Polo with Collar',
            fitNote: 'Structured collar frames upper torso cleanly.',
            occasion: 'Everyday',
          },
          {
            name: 'Double-Pocket Utility Overshirt',
            fitNote: 'Chest flap pockets build dimension across torso.',
            occasion: 'Everyday',
          },
        ],
      },
      {
        key: 'trousersJeans',
        label: 'Trousers & Jeans',
        iconType: 'trouser',
        picks: [
          {
            name: 'Slim-Tapered Chinos',
            fitNote: 'Ankle taper accentuates clean upper-body structure.',
            occasion: 'Everyday',
          },
          {
            name: 'Flat-Front Dress Trousers',
            fitNote: 'Tailored fit preserves long uninterrupted leg lines.',
            occasion: 'Work',
          },
          {
            name: 'Dark Slim-Straight Denim',
            fitNote: 'Sleek lower line spotlights structured jackets.',
            occasion: 'Everyday',
          },
          {
            name: 'Drawstring Tailored Wool Pants',
            fitNote: 'Modern drape pairs smoothly with layered knits.',
            occasion: 'Evening',
          },
        ],
      },
      {
        key: 'jacketsBlazers',
        label: 'Jackets & Blazers',
        iconType: 'blazer',
        picks: [
          {
            name: 'Structured-Shoulder Blazer',
            fitNote: 'Light padding and waist taper craft subtle V-shape.',
            occasion: 'Work',
          },
          {
            name: 'Double-Breasted Peak-Lapel Suit',
            fitNote: 'Wide peak lapels broaden chest and anchor waist.',
            occasion: 'Evening',
          },
          {
            name: 'Trucker Denim or Corduroy Jacket',
            fitNote: 'Boxy shoulder yoke widens the upper frame.',
            occasion: 'Everyday',
          },
          {
            name: 'Peacoat or Structured Topcoat',
            fitNote: 'Crisp double-breasted lapels add architectural width.',
            occasion: 'Evening',
          },
        ],
      },
      {
        key: 'layering',
        label: 'Layering',
        iconType: 'layer',
        picks: [
          {
            name: 'Shawl-Collar Cardigan',
            fitNote: 'Rolled collar naturally broadens chest and shoulders.',
            occasion: 'Everyday',
          },
          {
            name: 'Layered Tee + Open Overshirt',
            fitNote: 'Adds chest depth while framing center torso.',
            occasion: 'Everyday',
          },
          {
            name: 'Quilted Gilet Over Knitwear',
            fitNote: 'Builds torso dimension without restricting arms.',
            occasion: 'Work',
          },
          {
            name: 'Turtleneck Under Blazer',
            fitNote: 'Creates sharp poise and clean shoulder contrast.',
            occasion: 'Evening',
          },
        ],
      },
    ],
    quickShoppingChecklist: [
      'Choose blazers with subtle shoulder structure and waist taper',
      'Layer overshirts, shawl cardigans, and textured knits',
      'Keep trousers slim-tapered for clean upper contrast',
      'Use horizontal stripes, chest pockets, and spread collars',
      'Button only the top jacket button for taper',
    ],
    fitsToSkip: [
      'Swap saggy thin tees for crisp mid-weight cotton',
      'Trade ultra-wide pants for slim-straight or tailored tapers',
      'Replace sleeveless tanks with structured polos or button-downs',
      'Swap monochrome slim looks for tonal top-bottom contrast',
    ],
    faqs: [
      {
        question: 'How do you identify a rectangle body shape for men?',
        answer:
          'A male rectangle frame has shoulder, chest, and waist widths within roughly 10–15% of each other.',
      },
      {
        question: 'How can rectangle builds create a stronger shoulder line?',
        answer:
          'Lightly padded blazers, shawl-collar sweaters, and structured overshirts instantly add width across the upper frame.',
      },
      {
        question: 'What trousers pair best with a rectangle build?',
        answer:
          'Slim-tapered chinos and dark straight jeans narrow subtly at the ankle to accentuate your chest and shoulders.',
      },
      {
        question: 'Are double-breasted suits flattering for rectangle proportions?',
        answer:
          'Yes—wider peak lapels add chest presence and waist definition without adding unwanted bulk.',
      },
    ],
  },
  triangle: {
    id: 'triangle',
    gender: 'men',
    name: 'Triangle',
    tagline: 'Grounded lower silhouette with fuller waist and hips relative to the shoulders.',
    proportionSummary:
      'Your waist and hips measure slightly wider than your chest or shoulders, placing visual weight lower on the frame.',
    coreStylingGoal:
      'Build gentle structure across your shoulders and streamline the torso with clean vertical lines.',
    visualCues: [
      'Waist and hips sit wider than shoulders',
      'Softly sloped shoulder line',
      'Natural weight centers around lower torso',
    ],
    categories: [
      {
        key: 'shirtsNecklines',
        label: 'Shirts & Necklines',
        iconType: 'shirt',
        picks: [
          {
            name: 'Point-Collar Oxford Shirt',
            fitNote: 'Vertical collar points lengthen neck and draw focus up.',
            occasion: 'Work',
          },
          {
            name: 'Structured Piqué Polo',
            fitNote: 'Holds chest shape cleanly without midsection cling.',
            occasion: 'Everyday',
          },
          {
            name: 'Vertical-Stripe Button-Down',
            fitNote: 'Fine pinstripes create crisp vertical torso elongation.',
            occasion: 'Work',
          },
          {
            name: 'Dark Matte Crewneck Tee',
            fitNote: 'Mid-weight cotton drapes linearly over midsection.',
            occasion: 'Everyday',
          },
        ],
      },
      {
        key: 'trousersJeans',
        label: 'Trousers & Jeans',
        iconType: 'trouser',
        picks: [
          {
            name: 'Mid-Rise Straight-Leg Trousers',
            fitNote: 'Drops straight from hip without hugging or flaring.',
            occasion: 'Work',
          },
          {
            name: 'Classic Straight Dark Denim',
            fitNote: 'Uniform leg width aligns smoothly with jackets.',
            occasion: 'Everyday',
          },
          {
            name: 'Relaxed Tailored Chinos',
            fitNote: 'Comfortable waist fit without front fabric bunching.',
            occasion: 'Everyday',
          },
          {
            name: 'Pleated High-Drape Wool Pants',
            fitNote: 'Extra thigh room keeps trouser creases sharp.',
            occasion: 'Evening',
          },
        ],
      },
      {
        key: 'jacketsBlazers',
        label: 'Jackets & Blazers',
        iconType: 'blazer',
        picks: [
          {
            name: 'Structured Single-Breasted Blazer',
            fitNote: 'Light shoulder padding squares off upper frame.',
            occasion: 'Work',
          },
          {
            name: 'Boxy Canvas Chore Coat',
            fitNote: 'Crisp upper structure balances lower proportions.',
            occasion: 'Everyday',
          },
          {
            name: 'Tailored Wool Topcoat',
            fitNote: 'Clean vertical drape creates an unbroken long line.',
            occasion: 'Evening',
          },
          {
            name: 'Structured Collar Bomber',
            fitNote: 'Adds shoulder definition while resting cleanly at hip.',
            occasion: 'Everyday',
          },
        ],
      },
      {
        key: 'layering',
        label: 'Layering',
        iconType: 'layer',
        picks: [
          {
            name: 'Unbuttoned Overshirt Over Tee',
            fitNote: 'Creates two clean vertical columns down torso.',
            occasion: 'Everyday',
          },
          {
            name: 'V-Neck Merino Sweater',
            fitNote: 'Opens upper chest smoothly over crisp collars.',
            occasion: 'Work',
          },
          {
            name: 'Dark Tonal Suiting Layer',
            fitNote: 'Matching jacket and trouser tones elongate frame.',
            occasion: 'Evening',
          },
          {
            name: 'Light-Shouldered Zip Cardigan',
            fitNote: 'Structured knit adds chest presence without cling.',
            occasion: 'Everyday',
          },
        ],
      },
    ],
    quickShoppingChecklist: [
      'Choose blazers with structured shoulders to widen upper line',
      'Wear straight-leg trousers instead of tight tapers',
      'Use open overshirts and blazers for vertical columns',
      'Pair darker bottoms with lighter or textured tops',
      'Pick crisp woven fabrics that drape straight',
    ],
    fitsToSkip: [
      'Swap tight skinny jeans for balanced straight-leg cuts',
      'Trade clingy jersey polos for structured piqué or wovens',
      'Replace loud belts with tonal belts for unbroken length',
      'Swap short tight bombers for coats ending below hip',
    ],
    faqs: [
      {
        question: 'What defines a triangle body shape in men?',
        answer:
          'A triangle shape occurs when waist and hips measure wider than chest or shoulders, placing visual emphasis lower.',
      },
      {
        question: 'How do structured blazers help a triangle frame?',
        answer:
          'Lightly padded shoulders and crisp lapels visually widen your upper torso so shoulders and hips align evenly.',
      },
      {
        question: 'Which trouser cut is most flattering for a triangle build?',
        answer:
          'Classic straight-leg trousers in mid-weight fabrics fall evenly from hip to shoe without tapering too tightly.',
      },
      {
        question: 'What patterns work best for triangle proportions?',
        answer:
          'Vertical stripes, subtle herringbone, and textured weaves on shirts or jackets elongate the torso cleanly.',
      },
    ],
  },
  oval: {
    id: 'oval',
    gender: 'men',
    name: 'Oval',
    tagline: 'Rounded central torso with balanced shoulders and streamlined legs.',
    proportionSummary:
      'Your midsection carries natural fullness through the waist while shoulders curve softly and legs remain comparatively trim.',
    coreStylingGoal:
      'Create clean vertical elongation through the torso using structured layers and dark tonal columns.',
    visualCues: [
      'Waist carries the fullest central measurement',
      'Shoulders curve gently into upper arms',
      'Legs and ankles stay proportional and trim',
    ],
    categories: [
      {
        key: 'shirtsNecklines',
        label: 'Shirts & Necklines',
        iconType: 'shirt',
        picks: [
          {
            name: 'Spread-Collar Poplin Shirt',
            fitNote: 'Crisp collar anchors neckline and keeps torso neat.',
            occasion: 'Work',
          },
          {
            name: 'V-Neck Lightweight Knit',
            fitNote: 'Draws focus vertically toward face and collarbone.',
            occasion: 'Everyday',
          },
          {
            name: 'Vertical-Stripe Oxford',
            fitNote: 'Fine vertical stripes create effortless torso length.',
            occasion: 'Work',
          },
          {
            name: 'Relaxed Camp-Collar Linen Shirt',
            fitNote: 'Breathable drape skims smoothly without clinging.',
            occasion: 'Everyday',
          },
        ],
      },
      {
        key: 'trousersJeans',
        label: 'Trousers & Jeans',
        iconType: 'trouser',
        picks: [
          {
            name: 'Flat-Front Straight Trousers',
            fitNote: 'Clean front skips unnecessary pocket bulk at waist.',
            occasion: 'Work',
          },
          {
            name: 'Mid-Rise Straight Dark Denim',
            fitNote: 'Tailored seat and straight leg balance upper volume.',
            occasion: 'Everyday',
          },
          {
            name: 'Side-Tab Tailored Wool Pants',
            fitNote: 'Side tabs eliminate bulky front belt buckles.',
            occasion: 'Evening',
          },
          {
            name: 'Stretch Twill Chinos',
            fitNote: 'Soft recovery fabric moves cleanly all day.',
            occasion: 'Everyday',
          },
        ],
      },
      {
        key: 'jacketsBlazers',
        label: 'Jackets & Blazers',
        iconType: 'blazer',
        picks: [
          {
            name: 'Single-Breasted Two-Button Blazer',
            fitNote: 'Deep V-lapels create a long tailored vertical line.',
            occasion: 'Work',
          },
          {
            name: 'Structured Wool Overcoat',
            fitNote: 'Long silhouette delivers instant polish and height.',
            occasion: 'Evening',
          },
          {
            name: 'Unbuttoned Field Jacket',
            fitNote: 'Adds shoulder structure while framing torso vertically.',
            occasion: 'Everyday',
          },
          {
            name: 'Dark Suede Trucker Jacket',
            fitNote: 'Crisp collar and yoke sharpen the shoulder line.',
            occasion: 'Everyday',
          },
        ],
      },
      {
        key: 'layering',
        label: 'Layering',
        iconType: 'layer',
        picks: [
          {
            name: 'Monochrome Knit + Blazer',
            fitNote: 'Continuous dark color column lengthens entire frame.',
            occasion: 'Evening',
          },
          {
            name: 'Open Flannel Overshirt',
            fitNote: 'Vertical front edges frame matte tees cleanly.',
            occasion: 'Everyday',
          },
          {
            name: 'Fine-Gauge Cardigan',
            fitNote: 'Drapes effortlessly over tucked shirts without stiffness.',
            occasion: 'Work',
          },
          {
            name: 'Longline Tailored Mac Coat',
            fitNote: 'Clean single-breasted lines balance shoulder to hem.',
            occasion: 'Work',
          },
        ],
      },
    ],
    quickShoppingChecklist: [
      'Wear tonal or monochrome pairings to elongate height',
      'Pick single-breasted blazers with structured shoulders',
      'Choose side-tab or flat-front trousers at natural waist',
      'Favor crisp vertical stripes, V-necks, and structured collars',
      'Pick mid-weight breathable fabrics that drape cleanly',
    ],
    fitsToSkip: [
      'Swap double-breasted jackets for clean single-breasted cuts',
      'Trade high-contrast belts for tonal belts or side tabs',
      'Replace shiny clingy knits with matte cottons and poplins',
      'Swap wide cuffed hems for neat no-break straight trousers',
    ],
    faqs: [
      {
        question: 'What defines an oval male body shape?',
        answer:
          'An oval frame has a waist measurement roughly equal to or slightly larger than chest and shoulders, with proportional legs.',
      },
      {
        question: 'Should trousers sit at the waist or below the waist for oval builds?',
        answer:
          'Wearing trousers cleanly at your natural waist creates longer legs and a smoother shirt drape.',
      },
      {
        question: 'What jacket style is most flattering for an oval silhouette?',
        answer:
          'A single-breasted two-button blazer with subtle shoulder structure and clean notch lapels lengthens the torso.',
      },
      {
        question: 'Which shirt patterns work best on an oval frame?',
        answer:
          'Subtle vertical pinstripes, micro-checks, and matte dark solids guide the eye vertically rather than horizontally.',
      },
    ],
  },
};

export function getShapeProfile(gender: Gender, shapeId: BodyShapeId): BodyShapeProfile {
  if (gender === 'women') {
    return WOMEN_SHAPES[shapeId as WomenShapeId] ?? WOMEN_SHAPES.hourglass;
  }
  return MEN_SHAPES[shapeId as MenShapeId] ?? MEN_SHAPES.trapezoid;
}

export function getShapesForGender(gender: Gender): BodyShapeProfile[] {
  return gender === 'women' ? Object.values(WOMEN_SHAPES) : Object.values(MEN_SHAPES);
}
