import React from 'react';
import { GarmentIconType } from '../data/bodyShapes';

interface GarmentIconSvgProps {
  type: GarmentIconType;
  className?: string;
}

export const GarmentIconSvg: React.FC<GarmentIconSvgProps> = ({
  type,
  className = 'w-6 h-6 text-[#B45309]',
}) => {
  switch (type) {
    case 'top':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M8 4L10 7.5C11 8.5 13 8.5 14 7.5L16 4L20.5 6.5L19 11L16.5 10V20H7.5V10L5 11L3.5 6.5L8 4Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'jeans':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M7 4H17L18.5 20H13.5L12 10.5L10.5 20H5.5L7 4Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M6.8 7.5H17.2" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );
    case 'dress':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M9 4L10.5 7C11.5 7.8 12.5 7.8 13.5 7L15 4L17 5.5L15.5 10L19 20H5L8.5 10L7 5.5L9 4Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M8.5 10H15.5" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );
    case 'jacket':
    case 'blazer':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M8.5 4L12 9L15.5 4L20 6.5L19 15H17V20H7V15H5L4 6.5L8.5 4Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M12 9V20" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );
    case 'shirt':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M9 4L12 6.5L15 4L20 6.5L18.5 11.5L16.5 10.5V20H7.5V10.5L5.5 11.5L4 6.5L9 4Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M12 6.5V20" stroke="currentColor" strokeWidth="1.2" strokeDasharray="1.5 1.5" />
        </svg>
      );
    case 'trouser':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M7.5 4H16.5L17.5 20H13L12 10L11 20H6.5L7.5 4Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M9.5 4V8M14.5 4V8" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );
    case 'layer':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M7 5L12 8L17 5L20 7.5V19H4V7.5L7 5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M12 8V19" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );
  }
};
