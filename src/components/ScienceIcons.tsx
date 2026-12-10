import React from 'react';
import { ScienceIconId } from '../types/game';

interface ScienceIconProps {
  id: ScienceIconId;
  className?: string;
}

export const ScienceIcon: React.FC<ScienceIconProps> = ({ id, className = 'w-6 h-6' }) => {
  switch (id) {
    case 'beaker':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          <path d="M12 7h16v3l-2 2v16a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V12l-2-2V7Z" fill="#E0F7FA" stroke="#312059" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M14 20h12v8a3 3 0 0 1-3 3h-6a3 3 0 0 1-3-3v-8Z" fill="#22D3EE" />
          <circle cx="18" cy="24" r="1.8" fill="#FFF" />
          <circle cx="22.5" cy="26.5" r="1.3" fill="#FFF" />
          <circle cx="21" cy="14.5" r="1.6" fill="#F472B6" />
          <path d="M11 7h18" stroke="#312059" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'flask':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          <path d="M16 7h8v7l8 13a4 4 0 0 1-3.4 6H11.4A4 4 0 0 1 8 27l8-13V7Z" fill="#FCE7F3" stroke="#312059" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M12.3 22h15.4l3.5 5.6a3 3 0 0 1-2.5 4.4H11.3a3 3 0 0 1-2.5-4.4L12.3 22Z" fill="#F472B6" />
          <circle cx="17" cy="27" r="1.8" fill="#FEF08A" />
          <circle cx="23" cy="25" r="1.4" fill="#FFF" />
          <path d="M14.5 7h11" stroke="#312059" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'card':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          <rect x="8" y="9" width="18" height="24" rx="3.5" transform="rotate(-8 17 21)" fill="#DDD6FE" stroke="#312059" strokeWidth="2" />
          <rect x="13" y="8" width="19" height="25" rx="3.5" fill="#FDF4FF" stroke="#312059" strokeWidth="2.2" />
          <path d="M22.5 14l1.5 3.1 3.4.5-2.5 2.4.6 3.4-3-1.6-3 1.6.6-3.4-2.5-2.4 3.4-.5 1.5-3.1Z" fill="#F472B6" stroke="#312059" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M17 28h11" stroke="#7C3AED" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'atom':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          <ellipse cx="20" cy="20" rx="14" ry="5.5" transform="rotate(30 20 20)" stroke="#7C3AED" strokeWidth="2.2" />
          <ellipse cx="20" cy="20" rx="14" ry="5.5" transform="rotate(-30 20 20)" stroke="#06B6D4" strokeWidth="2.2" />
          <ellipse cx="20" cy="20" rx="14" ry="5.5" transform="rotate(90 20 20)" stroke="#EC4899" strokeWidth="2.2" />
          <circle cx="20" cy="20" r="4" fill="#FACC15" stroke="#312059" strokeWidth="2" />
        </svg>
      );
    case 'microscope':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          <rect x="10" y="31" width="20" height="4" rx="2" fill="#A78BFA" stroke="#312059" strokeWidth="2" />
          <path d="M24 27a8 8 0 0 0 0-15" stroke="#312059" strokeWidth="2.6" strokeLinecap="round" />
          <rect x="15" y="7" width="6" height="14" rx="2" transform="rotate(25 18 14)" fill="#67E8F9" stroke="#312059" strokeWidth="2" />
          <path d="M12 24h10" stroke="#EC4899" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case 'rocket':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          <path d="M20 5c6 5 8 12 7 20H13c-1-8 1-15 7-20Z" fill="#FFF" stroke="#312059" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M13 21l-5 4 2 4 4-2" fill="#F472B6" stroke="#312059" strokeWidth="2" strokeLinejoin="round" />
          <path d="M27 21l5 4-2 4-4-2" fill="#F472B6" stroke="#312059" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="20" cy="15" r="3.2" fill="#38BDF8" stroke="#312059" strokeWidth="1.8" />
          <path d="M16 26l4 7 4-7" fill="#FACC15" stroke="#312059" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    case 'magnet':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          <path d="M11 10v11a9 9 0 0 0 18 0V10h-5v11a4 4 0 0 1-8 0V10h-5Z" fill="#F472B6" stroke="#312059" strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="11" y="9" width="5" height="5" fill="#E0F2FE" stroke="#312059" strokeWidth="1.8" />
          <rect x="24" y="9" width="5" height="5" fill="#E0F2FE" stroke="#312059" strokeWidth="1.8" />
        </svg>
      );
    case 'dna':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          <path d="M13 7c0 6 14 7 14 13s-14 7-14 13" stroke="#7C3AED" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M27 7c0 6-14 7-14 13s14 7 14 13" stroke="#06B6D4" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M15 11h10M15 29h10M16 20h8" stroke="#F472B6" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'planet':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          <circle cx="20" cy="20" r="9" fill="#C084FC" stroke="#312059" strokeWidth="2.2" />
          <ellipse cx="20" cy="20" rx="16" ry="5" transform="rotate(-20 20 20)" stroke="#FACC15" strokeWidth="2.6" />
          <circle cx="17" cy="17" r="2" fill="#E9D5FF" />
        </svg>
      );
    case 'prism':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          <path d="M20 8L9 29h22L20 8Z" fill="#E0F2FE" stroke="#312059" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M5 19l9-1" stroke="#FACC15" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M26 18l9-3M27 21l8 0M28 24l7 3" stroke="#EC4899" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'volcano':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          <path d="M7 32l8-15h10l8 15H7Z" fill="#C4B5FD" stroke="#312059" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M16 17c1-4 7-4 8 0" fill="#FB7185" />
          <circle cx="17" cy="10" r="2" fill="#FACC15" />
          <circle cx="23" cy="9" r="2.2" fill="#F472B6" />
        </svg>
      );
    case 'battery':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          <rect x="11" y="10" width="18" height="23" rx="3.5" fill="#FEF08A" stroke="#312059" strokeWidth="2.2" />
          <rect x="16" y="6" width="8" height="4" rx="1.5" fill="#38BDF8" stroke="#312059" strokeWidth="2" />
          <path d="M21 15l-4 7h4l-1 6 5-7h-4l0-6Z" fill="#EC4899" stroke="#312059" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case 'telescope':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          <path d="M20 22l-6 11M20 22l6 11M20 22v11" stroke="#312059" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="9" y="13" width="22" height="7" rx="3" transform="rotate(-22 20 16.5)" fill="#67E8F9" stroke="#312059" strokeWidth="2.2" />
          <circle cx="32" cy="9" r="2.5" fill="#FACC15" />
        </svg>
      );
    case 'fossil':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          <circle cx="20" cy="20" r="11" fill="#FDE68A" stroke="#312059" strokeWidth="2.2" />
          <path d="M20 20c0-2 2-3 3.5-2s2 3.5 0 5.5c-2.5 2.5-6.5 2-8.5-1s-1-7.5 3-9.5" stroke="#312059" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'lightning':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          <path d="M22 6L11 22h8l-2 12 12-16h-8l1-12Z" fill="#FDE047" stroke="#312059" strokeWidth="2.2" strokeLinejoin="round" />
        </svg>
      );
    case 'crystal':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          <path d="M20 6l9 9-9 18-9-18 9-9Z" fill="#A5F3FC" stroke="#312059" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M20 6v27M11 15h18" stroke="#312059" strokeWidth="1.6" />
        </svg>
      );
    case 'petri':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          <circle cx="20" cy="20" r="12" fill="#E0F2FE" stroke="#312059" strokeWidth="2.2" />
          <circle cx="16" cy="17" r="3" fill="#F472B6" />
          <circle cx="24" cy="22" r="2.5" fill="#A78BFA" />
          <circle cx="19" cy="25" r="1.8" fill="#22D3EE" />
        </svg>
      );
    case 'gear':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          <circle cx="20" cy="20" r="8.5" fill="#DDD6FE" stroke="#312059" strokeWidth="2.2" />
          <circle cx="20" cy="20" r="3.5" fill="#FFF" stroke="#312059" strokeWidth="2" />
          <path d="M20 7v4M20 29v4M7 20h4M29 20h4M11 11l3 3M26 26l3 3M29 11l-3 3M14 26l-3 3" stroke="#312059" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case 'jail':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          <rect x="7" y="8" width="26" height="24" rx="4" fill="#E0E7FF" stroke="#312059" strokeWidth="2.2" />
          <path d="M13.5 8v24M20 8v24M26.5 8v24" stroke="#4F46E5" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="15" y="18" width="10" height="8" rx="2" fill="#FACC15" stroke="#312059" strokeWidth="1.8" />
          <path d="M17.5 18v-2.5a2.5 2.5 0 0 1 5 0V18" stroke="#312059" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="20" cy="22" r="1.2" fill="#312059" />
        </svg>
      );
    case 'siren':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          <path d="M13 28v-8a7 7 0 0 1 14 0v8H13Z" fill="#FB7185" stroke="#312059" strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="10" y="28" width="20" height="5" rx="2" fill="#C4B5FD" stroke="#312059" strokeWidth="2" />
          <path d="M20 6v4M9 12l3 2M31 12l-3 2" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="18" cy="18" r="2" fill="#FEF08A" />
        </svg>
      );
    case 'trophy':
    default:
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          <path d="M12 9h16v8a8 8 0 0 1-16 0V9Z" fill="#FACC15" stroke="#312059" strokeWidth="2.2" />
          <path d="M12 11H8a3 3 0 0 0 0 6h4M28 11h4a3 3 0 0 1 0 6h-4" stroke="#312059" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M20 25v6M14 31h12" stroke="#312059" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M20 12l1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.2-2.4 1.2.5-2.6-1.9-1.8 2.6-.4L20 12Z" fill="#FFF" />
        </svg>
      );
  }
};
