import React from 'react';

interface IconProps {
  className?: string;
}

/** Crisp vector recreation of the top-left cyan starfish + navy sweeping wave mark */
export function HeaderStarfishLogo({ className = 'w-14 h-12' }: IconProps) {
  return (
    <svg
      viewBox="0 0 88 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Back starfish rays in vibrant ocean cyan */}
      <path
        d="M46.5 4.5C47.8 2 50.8 2 51.8 4.8L56.2 21.5L73.5 16.5C76.2 15.8 77.5 18.8 75.3 20.6L61.4 31.8L66.8 46.8C67.6 49.4 64.9 51.5 62.5 50.1L48 41.2L31.2 54.8C28.8 56.6 25.8 54.5 26.8 51.6L33.5 34.4L20.5 24.5C18.5 22.9 19.8 19.7 22.5 20.2L40.2 22.8L46.5 4.5Z"
        fill="url(#starGrad)"
        stroke="#0A5C82"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Highlight inner creases */}
      <path
        d="M49 9L48.5 28M69 19.5L51 30M26 23.2L44 30M31.5 50L45 34"
        stroke="#B8EEFF"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Sweeping cyan wave ribbon */}
      <path
        d="M6 39C18 22 40 20 55 34C64 42.5 72 47 83 41C73 53 59 52 46 42C33 32 19 32 6 39Z"
        fill="#14A8DE"
      />
      {/* Deep navy crest swoosh */}
      <path
        d="M5 40.5C18 23.5 38 22 52.5 35.5C61.5 44 71 48 82.5 41.5C72.5 49.5 61 48.5 49.5 38.5C36 27 20 28 5 40.5Z"
        fill="#073D59"
      />
      <defs>
        <linearGradient id="starGrad" x1="25" y1="5" x2="72" y2="54" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4ED3FA" />
          <stop offset="0.5" stopColor="#16A4DA" />
          <stop offset="1" stopColor="#0979AB" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function WhatsAppIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3.5 20.5l1.4-4.9A8.5 8.5 0 1 1 8.5 19.2L3.5 20.5z" />
      <path d="M9.3 8.9c.2-.4.4-.4.7-.4h.6c.2 0 .4.1.5.4l.7 1.7c.1.2.1.5-.1.7l-.5.6c-.1.1-.1.3 0 .5a6.4 6.4 0 0 0 2.6 2.3c.2.1.4.1.5-.1l.6-.7c.2-.2.4-.2.7-.1l1.6.8c.2.1.4.3.3.6-.1.5-.5 1.3-1.2 1.5-.7.2-1.8.2-3.4-.6a8.8 8.8 0 0 1-3.8-3.4c-.8-1.4-.7-2.6-.2-3.5z" />
    </svg>
  );
}

export function GroupPeopleIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg
      viewBox="0 0 28 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="14" cy="7" r="3" />
      <path d="M9 19v-1.2a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4V19" />
      <circle cx="6.5" cy="9" r="2.3" />
      <path d="M2.5 18.5v-1a3.2 3.2 0 0 1 3.2-3.2h.8" />
      <circle cx="21.5" cy="9" r="2.3" />
      <path d="M25.5 18.5v-1a3.2 3.2 0 0 0-3.2-3.2h-.8" />
    </svg>
  );
}

export function FamilyIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg
      viewBox="0 0 28 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="7" cy="6.5" r="2.5" />
      <path d="M4 19v-5.5a3 3 0 0 1 6 0V19" />
      <circle cx="21" cy="6.5" r="2.5" />
      <path d="M18 19v-5.5a3 3 0 0 1 6 0V19" />
      <circle cx="14" cy="10.5" r="2" />
      <path d="M11.8 19v-3a2.2 2.2 0 0 1 4.4 0v3" />
    </svg>
  );
}

export function MapPinIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 21s-6.5-6.1-6.5-11.2a6.5 6.5 0 1 1 13 0C18.5 14.9 12 21 12 21z" />
      <circle cx="12" cy="9.8" r="2.5" />
    </svg>
  );
}

export function SunOutlineIcon({ className = 'w-7 h-7' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" />
    </svg>
  );
}

export function BusIcon({ className = 'w-7 h-7' }: IconProps) {
  return (
    <svg
      viewBox="0 0 28 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="4" y="3" width="20" height="15" rx="3" />
      <path d="M4 11.5h20" />
      <path d="M7.5 18v2.2M20.5 18v2.2" />
      <circle cx="8.5" cy="14.8" r="1" fill="currentColor" />
      <circle cx="19.5" cy="14.8" r="1" fill="currentColor" />
      <path d="M9.5 6.5h9" />
    </svg>
  );
}

export function CalendarIcon({ className = 'w-7 h-7' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.2" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4" />
      <path d="M8 13h2M14 13h2M8 16.5h2M14 16.5h2" />
    </svg>
  );
}

export function WaveIcon({ className = 'w-10 h-7' }: IconProps) {
  return (
    <svg
      viewBox="0 0 42 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 16c6-2 9-9 17-10 5-.6 8 1.4 8 4 0 2-1.8 3.2-3.4 2.5-1.3-.6-1.2-2.2 0-2.8" />
      <path d="M3 16c5.5 3.6 13.2 4.5 21.5 2.5 5.4-1.3 10-3.2 14.5-1.8" />
    </svg>
  );
}

export function GraduationCapIcon({ className = 'w-7 h-7' }: IconProps) {
  return (
    <svg
      viewBox="0 0 28 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 9.5L14 4l11 5.5-11 5.5L3 9.5z" />
      <path d="M7 11.7v5c0 1.8 3.1 3.3 7 3.3s7-1.5 7-3.3v-5" />
      <path d="M25 9.5v6" />
    </svg>
  );
}

export function AudienceGroupIcon({ className = 'w-7 h-7' }: IconProps) {
  return (
    <svg
      viewBox="0 0 28 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <circle cx="14" cy="6.8" r="2.7" />
      <path d="M10.2 12.2c0-1.5 1.3-2.5 2.8-2.5h2c1.5 0 2.8 1 2.8 2.5v6.3h-7.6v-6.3z" />
      <circle cx="6.7" cy="9" r="2.2" />
      <path d="M3.5 14c0-1.2 1-2.1 2.2-2.1h2.4v6.6H3.5V14z" />
      <circle cx="21.3" cy="9" r="2.2" />
      <path d="M19.9 11.9h2.4c1.2 0 2.2.9 2.2 2.1v4.5h-4.6v-6.6z" />
    </svg>
  );
}

export function FriendsIcon({ className = 'w-7 h-7' }: IconProps) {
  return (
    <svg
      viewBox="0 0 28 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="9.5" cy="7.5" r="2.5" />
      <path d="M5.5 19v-4a3.5 3.5 0 0 1 7 0v4" />
      <circle cx="18.5" cy="7.5" r="2.5" />
      <path d="M15.5 19v-4a3.5 3.5 0 0 1 7 0v4" />
      <path d="M12.5 13.5l1.5 1.5 1.5-1.5" />
    </svg>
  );
}

export function InstagramIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
