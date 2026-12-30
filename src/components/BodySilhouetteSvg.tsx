import React from 'react';
import { BodyShapeId, Gender } from '../data/bodyShapes';

interface BodySilhouetteSvgProps {
  gender: Gender;
  shapeId: BodyShapeId;
  className?: string;
}

const WOMEN_PATHS: Record<string, { path: string; guides: number[] }> = {
  hourglass: {
    // [shoulderY, bustY, waistY, hipY] proportions
    path: 'M 42 26 C 42 18, 58 18, 58 26 C 58 32, 54 36, 54 40 L 72 47 C 76 49, 76 56, 73 66 C 68 78, 63 85, 62 96 C 62 108, 72 118, 73 135 C 74 152, 69 175, 65 205 L 55 205 L 52 142 L 48 142 L 45 205 L 35 205 C 31 175, 26 152, 27 135 C 28 118, 38 108, 38 96 C 37 85, 32 78, 27 66 C 24 56, 24 49, 28 47 L 46 40 C 46 36, 42 32, 42 26 Z',
    guides: [48, 68, 96, 134],
  },
  pear: {
    path: 'M 42 26 C 42 18, 58 18, 58 26 C 58 32, 54 36, 54 40 L 66 47 C 69 49, 69 56, 66 66 C 63 78, 60 85, 60 95 C 61 108, 76 122, 77 140 C 78 158, 71 178, 66 205 L 55 205 L 52 144 L 48 144 L 45 205 L 34 205 C 29 178, 22 158, 23 140 C 24 122, 39 108, 40 95 C 40 85, 37 78, 34 66 C 31 56, 31 49, 34 47 L 46 40 C 46 36, 42 32, 42 26 Z',
    guides: [48, 68, 95, 138],
  },
  apple: {
    path: 'M 42 26 C 42 18, 58 18, 58 26 C 58 32, 54 36, 54 40 L 71 47 C 75 50, 75 59, 73 70 C 72 82, 72 95, 70 107 C 68 119, 68 130, 66 142 C 64 158, 62 178, 60 205 L 53 205 L 51 144 L 49 144 L 47 205 L 40 205 C 38 178, 36 158, 34 142 C 32 130, 32 119, 30 107 C 28 95, 28 82, 27 70 C 25 59, 25 50, 29 47 L 46 40 C 46 36, 42 32, 42 26 Z',
    guides: [48, 70, 98, 134],
  },
  rectangle: {
    path: 'M 42 26 C 42 18, 58 18, 58 26 C 58 32, 54 36, 54 40 L 69 47 C 72 49, 72 58, 69 68 C 67 80, 66 88, 66 98 C 66 110, 69 122, 69 136 C 69 154, 66 176, 63 205 L 54 205 L 52 143 L 48 143 L 46 205 L 37 205 C 34 176, 31 154, 31 136 C 31 122, 34 110, 34 98 C 34 88, 33 80, 31 68 C 28 58, 28 49, 31 47 L 46 40 C 46 36, 42 32, 42 26 Z',
    guides: [48, 68, 98, 134],
  },
  'inverted-triangle': {
    path: 'M 42 26 C 42 18, 58 18, 58 26 C 58 32, 54 36, 54 40 L 78 46 C 81 49, 79 58, 75 68 C 70 80, 66 88, 64 98 C 62 110, 65 122, 64 136 C 63 154, 61 176, 59 205 L 52 205 L 51 142 L 49 142 L 48 205 L 41 205 C 39 176, 37 154, 36 136 C 35 122, 38 110, 36 98 C 34 88, 30 80, 25 68 C 21 58, 19 49, 22 46 L 46 40 C 46 36, 42 32, 42 26 Z',
    guides: [47, 68, 98, 134],
  },
};

const MEN_PATHS: Record<string, { path: string; guides: number[] }> = {
  trapezoid: {
    path: 'M 41 24 C 41 16, 59 16, 59 24 C 59 31, 55 35, 55 39 L 78 46 C 81 49, 80 60, 76 72 C 72 84, 68 92, 67 104 C 67 116, 69 128, 68 140 C 67 158, 64 178, 62 206 L 54 206 L 52 142 L 48 142 L 46 206 L 38 206 C 36 178, 33 158, 32 140 C 31 128, 33 116, 33 104 C 32 92, 28 84, 24 72 C 20 60, 19 49, 22 46 L 45 39 C 45 35, 41 31, 41 24 Z',
    guides: [47, 70, 104, 136],
  },
  'inverted-triangle': {
    path: 'M 41 24 C 41 16, 59 16, 59 24 C 59 31, 55 35, 55 39 L 83 45 C 86 49, 83 60, 78 73 C 73 86, 67 95, 64 106 C 63 117, 64 128, 63 140 C 62 158, 60 178, 58 206 L 52 206 L 51 142 L 49 142 L 48 206 L 42 206 C 40 178, 38 158, 37 140 C 36 128, 37 117, 36 106 C 33 95, 27 86, 22 73 C 17 60, 14 49, 17 45 L 45 39 C 45 35, 41 31, 41 24 Z',
    guides: [46, 70, 106, 136],
  },
  rectangle: {
    path: 'M 41 24 C 41 16, 59 16, 59 24 C 59 31, 55 35, 55 39 L 73 46 C 75 49, 75 60, 73 72 C 71 84, 70 94, 70 105 C 70 116, 71 128, 70 140 C 68 158, 66 178, 64 206 L 54 206 L 52 142 L 48 142 L 46 206 L 36 206 C 34 178, 32 158, 30 140 C 29 128, 30 116, 30 105 C 30 94, 29 84, 27 72 C 25 60, 25 49, 27 46 L 45 39 C 45 35, 41 31, 41 24 Z',
    guides: [47, 70, 105, 136],
  },
  triangle: {
    path: 'M 41 24 C 41 16, 59 16, 59 24 C 59 31, 55 35, 55 39 L 69 47 C 71 50, 71 60, 70 72 C 70 84, 72 95, 74 107 C 76 120, 77 130, 75 142 C 72 160, 67 180, 64 206 L 54 206 L 52 144 L 48 144 L 46 206 L 36 206 C 33 180, 28 160, 25 142 C 23 130, 24 120, 26 107 C 28 95, 30 84, 30 72 C 29 60, 29 50, 31 47 L 45 39 C 45 35, 41 31, 41 24 Z',
    guides: [48, 71, 107, 138],
  },
  oval: {
    path: 'M 41 24 C 41 16, 59 16, 59 24 C 59 31, 55 35, 55 39 L 72 47 C 76 51, 77 62, 77 74 C 78 88, 79 98, 77 110 C 75 122, 72 132, 69 142 C 66 158, 63 178, 60 206 L 53 206 L 51 144 L 49 144 L 47 206 L 40 206 C 37 178, 34 158, 31 142 C 28 132, 25 122, 23 110 C 21 98, 22 88, 23 74 C 23 62, 24 51, 28 47 L 45 39 C 45 35, 41 31, 41 24 Z',
    guides: [48, 72, 106, 136],
  },
};

export const BodySilhouetteSvg: React.FC<BodySilhouetteSvgProps> = ({
  gender,
  shapeId,
  className = 'w-28 h-48',
}) => {
  const data =
    gender === 'women'
      ? WOMEN_PATHS[shapeId] ?? WOMEN_PATHS.hourglass
      : MEN_PATHS[shapeId] ?? MEN_PATHS.trapezoid;

  return (
    <svg
      viewBox="0 0 100 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label={`${gender} ${shapeId} body silhouette`}
    >
      {/* Subtle vertical axis */}
      <line
        x1="50"
        y1="14"
        x2="50"
        y2="210"
        stroke="#D6D3D1"
        strokeWidth="1"
        strokeDasharray="2 3"
      />
      {/* Silhouette fill */}
      <path
        d={data.path}
        fill="#EFECE6"
        stroke="#18181B"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Proportion emphasis lines */}
      {data.guides.map((y, idx) => (
        <line
          key={y}
          x1="18"
          y1={y}
          x2="82"
          y2={y}
          stroke={idx === 2 ? '#B45309' : '#A8A29E'}
          strokeWidth={idx === 2 ? '1.4' : '0.9'}
          strokeDasharray={idx === 2 ? undefined : '2 2'}
          opacity={idx === 2 ? 0.9 : 0.65}
        />
      ))}
    </svg>
  );
};

interface QuizVisualSvgProps {
  visualKey: string;
}

export const QuizVisualSvg: React.FC<QuizVisualSvgProps> = ({ visualKey }) => {
  // Clean geometric proportion icons representing silhouettes & fit cues
  const renderGraphic = () => {
    switch (visualKey) {
      case 'women-balanced':
        return (
          <path
            d="M14 8 H38 L33 22 L38 36 H14 L19 22 Z"
            fill="#F4F1EA"
            stroke="#18181B"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        );
      case 'women-pear':
        return (
          <path
            d="M18 8 H34 L32 20 L40 36 H12 L20 20 Z"
            fill="#F4F1EA"
            stroke="#18181B"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        );
      case 'women-inverted':
      case 'men-inverted':
        return (
          <path
            d="M10 8 H42 L34 22 L32 36 H20 L18 22 Z"
            fill="#F4F1EA"
            stroke="#18181B"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        );
      case 'women-apple':
      case 'waist-rounded':
        return (
          <ellipse
            cx="26"
            cy="22"
            rx="13"
            ry="15"
            fill="#F4F1EA"
            stroke="#18181B"
            strokeWidth="1.6"
          />
        );
      case 'men-trapezoid':
        return (
          <path
            d="M12 8 H40 L35 22 L34 36 H18 L17 22 Z"
            fill="#F4F1EA"
            stroke="#18181B"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        );
      case 'men-rectangle':
      case 'waist-straight':
        return (
          <rect
            x="15"
            y="8"
            width="22"
            height="28"
            rx="2"
            fill="#F4F1EA"
            stroke="#18181B"
            strokeWidth="1.6"
          />
        );
      case 'men-triangle':
      case 'men-lower':
        return (
          <path
            d="M18 8 H34 L37 22 L40 36 H12 L15 22 Z"
            fill="#F4F1EA"
            stroke="#18181B"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        );
      case 'waist-cinched':
        return (
          <>
            <path
              d="M15 8 H37 L30 22 L37 36 H15 L22 22 Z"
              fill="#F4F1EA"
              stroke="#18181B"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <line x1="12" y1="22" x2="40" y2="22" stroke="#B45309" strokeWidth="1.8" />
          </>
        );
      case 'waist-gentle':
        return (
          <>
            <path
              d="M15 8 H37 L33 22 L37 36 H15 L19 22 Z"
              fill="#F4F1EA"
              stroke="#18181B"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <line x1="14" y1="22" x2="38" y2="22" stroke="#B45309" strokeWidth="1.4" strokeDasharray="2 2" />
          </>
        );
      case 'shoulder-broad':
        return (
          <>
            <path d="M10 18 L18 12 H34 L42 18" stroke="#18181B" strokeWidth="2" strokeLinecap="round" />
            <line x1="9" y1="18" x2="43" y2="18" stroke="#B45309" strokeWidth="1.8" />
            <path d="M15 18 V35 H37 V18" stroke="#A8A29E" strokeWidth="1.3" fill="none" />
          </>
        );
      case 'shoulder-even':
        return (
          <>
            <path d="M13 18 L19 13 H33 L39 18" stroke="#18181B" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="12" y1="18" x2="40" y2="18" stroke="#B45309" strokeWidth="1.5" />
            <path d="M16 18 V35 H36 V18" stroke="#A8A29E" strokeWidth="1.3" fill="none" />
          </>
        );
      case 'shoulder-narrow':
        return (
          <>
            <path d="M16 21 L21 13 H31 L36 21" stroke="#18181B" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="15" y1="21" x2="37" y2="21" stroke="#B45309" strokeWidth="1.5" />
            <path d="M16 21 L13 35 H39 L36 21" stroke="#A8A29E" strokeWidth="1.3" fill="none" />
          </>
        );
      default:
        return (
          <>
            <rect
              x="14"
              y="10"
              width="24"
              height="24"
              rx="4"
              fill="#F4F1EA"
              stroke="#18181B"
              strokeWidth="1.5"
            />
            <line x1="14" y1="22" x2="38" y2="22" stroke="#B45309" strokeWidth="1.6" />
          </>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 52 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-11 h-9 shrink-0"
      aria-hidden="true"
    >
      {renderGraphic()}
    </svg>
  );
};
