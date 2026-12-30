import React from 'react';
import { Gender } from '../data/bodyShapes';

export type MeasurementZone = 'shoulders' | 'bustOrChest' | 'waist' | 'hips';

interface MeasurementGuideSvgProps {
  gender: Gender;
  activeZone: MeasurementZone;
  onSelectZone?: (zone: MeasurementZone) => void;
}

const ZONE_CUES: Record<Gender, Record<MeasurementZone, { label: string; cue: string }>> = {
  women: {
    shoulders: {
      label: 'Shoulders (Optional)',
      cue: 'Wrap tape horizontally around outer shoulder edges.',
    },
    bustOrChest: {
      label: 'Fullest Bust',
      cue: 'Measure level across fullest bust, arms relaxed.',
    },
    waist: {
      label: 'Natural Waist',
      cue: 'Measure narrowest crease above your belly button.',
    },
    hips: {
      label: 'Fullest Hips',
      cue: 'Measure around widest hip point, feet together.',
    },
  },
  men: {
    shoulders: {
      label: 'Shoulders',
      cue: 'Wrap tape horizontally around broadest shoulder edges.',
    },
    bustOrChest: {
      label: 'Fullest Chest',
      cue: 'Run tape level across fullest chest under arms.',
    },
    waist: {
      label: 'Natural Waist',
      cue: 'Measure comfortably just above your hipbone.',
    },
    hips: {
      label: 'Fullest Hips',
      cue: 'Measure around widest seat point, feet together.',
    },
  },
};

export const MeasurementGuideSvg: React.FC<MeasurementGuideSvgProps> = ({
  gender,
  activeZone,
  onSelectZone,
}) => {
  const zones: {
    id: MeasurementZone;
    y: number;
    x1: number;
    x2: number;
    tag: string;
  }[] =
    gender === 'women'
      ? [
          { id: 'shoulders', y: 52, x1: 24, x2: 96, tag: 'SH' },
          { id: 'bustOrChest', y: 74, x1: 27, x2: 93, tag: 'BU' },
          { id: 'waist', y: 103, x1: 35, x2: 85, tag: 'WA' },
          { id: 'hips', y: 142, x1: 24, x2: 96, tag: 'HI' },
        ]
      : [
          { id: 'shoulders', y: 50, x1: 18, x2: 102, tag: 'SH' },
          { id: 'bustOrChest', y: 76, x1: 24, x2: 96, tag: 'CH' },
          { id: 'waist', y: 112, x1: 31, x2: 89, tag: 'WA' },
          { id: 'hips', y: 146, x1: 29, x2: 91, tag: 'HI' },
        ];

  const figurePath =
    gender === 'women'
      ? 'M 51 26 C 51 17, 69 17, 69 26 C 69 33, 65 38, 65 42 L 88 50 C 92 52, 92 61, 88 73 C 83 86, 78 93, 77 103 C 77 116, 89 128, 90 144 C 91 162, 85 186, 80 218 L 68 218 L 63 152 L 57 152 L 52 218 L 40 218 C 35 186, 29 162, 30 144 C 31 128, 43 116, 43 103 C 42 93, 37 86, 32 73 C 28 61, 28 52, 32 50 L 55 42 C 55 38, 51 33, 51 26 Z'
      : 'M 50 25 C 50 16, 70 16, 70 25 C 70 32, 66 37, 66 41 L 94 49 C 98 52, 96 64, 91 77 C 86 90, 82 99, 81 112 C 81 125, 83 136, 82 148 C 80 168, 77 190, 74 218 L 64 218 L 62 152 L 58 152 L 56 218 L 46 218 C 43 190, 40 168, 38 148 C 37 136, 39 125, 39 112 C 38 99, 34 90, 29 77 C 24 64, 22 52, 26 49 L 54 41 C 54 37, 50 32, 50 25 Z';

  const activeInfo = ZONE_CUES[gender][activeZone];

  return (
    <div className="flex flex-col items-center justify-between bg-[#F4F1EA]/70 border border-stone-200 rounded-xl p-4 sm:p-5 h-full">
      <div className="w-full flex items-center justify-between text-xs text-stone-600 mb-2">
        <span className="font-semibold text-[#18181B]">Interactive Tape Guide</span>
        <span className="text-stone-500">Tap or focus a field</span>
      </div>

      <svg
        viewBox="0 0 120 232"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-36 h-56 sm:w-40 sm:h-64 select-none"
        aria-label="Interactive body measurement guide"
      >
        <path
          d={figurePath}
          fill="#FAF9F6"
          stroke="#27272A"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        {zones.map((z) => {
          const isActive = z.id === activeZone;
          return (
            <g
              key={z.id}
              onClick={() => onSelectZone?.(z.id)}
              className="cursor-pointer"
            >
              {/* Soft elliptical measuring tape band */}
              <ellipse
                cx="60"
                cy={z.y}
                rx={(z.x2 - z.x1) / 2}
                ry={isActive ? 5.5 : 3.5}
                fill={isActive ? 'rgba(180, 83, 9, 0.14)' : 'transparent'}
                stroke={isActive ? '#B45309' : '#A8A29E'}
                strokeWidth={isActive ? '2' : '1'}
                strokeDasharray={isActive ? undefined : '3 3'}
              />
              {/* Left & right anchor ticks */}
              <circle
                cx={z.x1}
                cy={z.y}
                r={isActive ? 3 : 2}
                fill={isActive ? '#B45309' : '#A8A29E'}
              />
              <circle
                cx={z.x2}
                cy={z.y}
                r={isActive ? 3 : 2}
                fill={isActive ? '#B45309' : '#A8A29E'}
              />
            </g>
          );
        })}
      </svg>

      {/* 1-line measuring cue */}
      <div className="w-full mt-3 pt-3 border-t border-stone-200/80 text-center">
        <p className="text-xs font-semibold text-[#B45309]">{activeInfo.label}</p>
        <p className="text-xs text-stone-600 mt-1 leading-relaxed">{activeInfo.cue}</p>
      </div>
    </div>
  );
};
