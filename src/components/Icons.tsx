import React from 'react';

interface IconProps {
  size?: number;
}

export const HexLogoIcon: React.FC<IconProps> = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M12 2.5L20.2 7.25V16.75L12 21.5L3.8 16.75V7.25L12 2.5Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M12 7.5L16 9.8V14.2L12 16.5L8 14.2V9.8L12 7.5Z"
      fill="currentColor"
    />
  </svg>
);

export const ForgeIcon: React.FC<IconProps> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M4 9H20V12C20 14.5 17.5 16 15 16H9C6.5 16 4 14.5 4 12V9Z"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    <path d="M8 16L6.5 20H17.5L16 16" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
    <path d="M9 5H15" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
  </svg>
);

export const OddsIcon: React.FC<IconProps> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="3.5" y="3.5" width="17" height="17" rx="3" stroke="currentColor" strokeWidth="1.9" />
    <circle cx="8.5" cy="8.5" r="1.4" fill="currentColor" />
    <circle cx="15.5" cy="8.5" r="1.4" fill="currentColor" />
    <circle cx="12" cy="12" r="1.4" fill="currentColor" />
    <circle cx="8.5" cy="15.5" r="1.4" fill="currentColor" />
    <circle cx="15.5" cy="15.5" r="1.4" fill="currentColor" />
  </svg>
);

export const EconomyIcon: React.FC<IconProps> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <ellipse cx="12" cy="6.5" rx="7" ry="3" stroke="currentColor" strokeWidth="1.9" />
    <path d="M5 6.5V12C5 13.66 8.13 15 12 15C15.87 15 19 13.66 19 12V6.5" stroke="currentColor" strokeWidth="1.9" />
    <path d="M5 12V17.5C5 19.16 8.13 20.5 12 20.5C15.87 20.5 19 19.16 19 17.5V12" stroke="currentColor" strokeWidth="1.9" />
  </svg>
);

export const BoardIcon: React.FC<IconProps> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M7.5 4L11 6V10L7.5 12L4 10V6L7.5 4Z" stroke="currentColor" strokeWidth="1.8" />
    <path d="M16.5 4L20 6V10L16.5 12L13 10V6L16.5 4Z" stroke="currentColor" strokeWidth="1.8" />
    <path d="M12 12L15.5 14V18L12 20L8.5 18V14L12 12Z" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);

export const SunIcon: React.FC<IconProps> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.9" />
    <path
      d="M12 2.5V5M12 19V21.5M4.9 4.9L6.7 6.7M17.3 17.3L19.1 19.1M2.5 12H5M19 12H21.5M4.9 19.1L6.7 17.3M17.3 6.7L19.1 4.9"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
  </svg>
);

export const MoonIcon: React.FC<IconProps> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M20 14.5A8 8 0 0 1 9.5 4A8 8 0 1 0 20 14.5Z"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
  </svg>
);

export const MenuIcon: React.FC<IconProps> = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4 7H20M4 12H20M4 17H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const CollapseIcon: React.FC<IconProps> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="3.5" y="4.5" width="17" height="15" rx="2" stroke="currentColor" strokeWidth="1.8" />
    <path d="M9 4.5V19.5" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);

export const MetaDeckIcon: React.FC<IconProps> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M7 4.5H17V10.5C17 13.26 14.76 15.5 12 15.5C9.24 15.5 7 13.26 7 10.5V4.5Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path d="M7 6.5H4.5V9.5C4.5 10.9 5.6 12 7 12" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M17 6.5H19.5V9.5C19.5 10.9 18.4 12 17 12" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M12 15.5V19.5M8.5 19.5H15.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const AugmentIcon: React.FC<IconProps> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M12 3L19 7V17L12 21L5 17V7L12 3Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path d="M12 8V16M8.5 12H15.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const HistoryIcon: React.FC<IconProps> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4.5 19.5H19.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M7 15.5V11M12 15.5V6.5M17 15.5V9" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
  </svg>
);

export const MiniModeIcon: React.FC<IconProps> = ({ size = 17 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="3.5" y="4.5" width="17" height="15" rx="2" stroke="currentColor" strokeWidth="1.8" />
    <rect x="12" y="11" width="6" height="6" rx="1" fill="currentColor" />
  </svg>
);

export const OverlayIcon: React.FC<IconProps> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
    <path d="M12 3.5V6.5M12 17.5V20.5M3.5 12H6.5M17.5 12H20.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
  </svg>
);
