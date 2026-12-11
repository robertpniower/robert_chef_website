'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useLocale } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';
import { ChevronDown } from 'lucide-react';

// Custom SVG flag components for guaranteed cross-platform rendering
const FlagUK = () => (
  <svg className="w-5 h-3.5 rounded-2xs object-cover shrink-0 shadow-2xs" viewBox="0 0 60 30" aria-hidden="true">
    <clipPath id="s"><path d="M0,0 v30 h60 v-30 z"/></clipPath>
    <clipPath id="t"><path d="M0,0 L60,30 M60,0 L0,30"/></clipPath>
    <g clipPath="url(#s)">
      <path d="M0,0 v30 h60 v-30 z" fill="#012169"/>
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" clipPath="url(#t)"/>
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="4" clipPath="url(#t)"/>
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10"/>
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6"/>
    </g>
  </svg>
);

const FlagES = () => (
  <svg className="w-5 h-3.5 rounded-2xs object-cover shrink-0 shadow-2xs" viewBox="0 0 750 500" aria-hidden="true">
    <rect width="750" height="500" fill="#c60b1e"/>
    <rect y="125" width="750" height="250" fill="#ffc400"/>
  </svg>
);

const FlagCA = () => (
  <svg className="w-5 h-3.5 rounded-2xs object-cover shrink-0 shadow-2xs" viewBox="0 0 900 600" aria-hidden="true">
    <rect width="900" height="600" fill="#F4D03F"/>
    <rect y="66.6" width="900" height="66.6" fill="#D32F2F"/>
    <rect y="200" width="900" height="66.6" fill="#D32F2F"/>
    <rect y="333.3" width="900" height="66.6" fill="#D32F2F"/>
    <rect y="466.6" width="900" height="66.6" fill="#D32F2F"/>
  </svg>
);

const LANGUAGES = [
  { code: 'en', label: 'English', short: 'EN', Flag: FlagUK },
  { code: 'es', label: 'Español', short: 'ES', Flag: FlagES },
  { code: 'ca', label: 'Català', short: 'CA', Flag: FlagCA },
] as const;

export default function LanguageSwitcher() {
  const currentLocale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedLang = LANGUAGES.find((l) => l.code === currentLocale) || LANGUAGES[0];
  const SelectedFlag = selectedLang.Flag;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLanguageChange = (newLocale: string) => {
    setIsOpen(false);
    if (newLocale === currentLocale) return;

    const segments = pathname.split('/');
    segments[1] = newLocale;
    const newPath = segments.join('/');

    router.push(newPath);
  };

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-stone-200 bg-white/80 hover:bg-stone-100 text-stone-700 hover:text-stone-900 transition-all shadow-xs focus:outline-hidden cursor-pointer"
        aria-label={`Select language (Current: ${selectedLang.label})`}
      >
        <SelectedFlag />
        <ChevronDown size={12} className={`text-stone-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-36 rounded-xl bg-white shadow-lg border border-stone-100 py-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
          {LANGUAGES.map((lang) => {
            const ItemFlag = lang.Flag;
            return (
              <button
                key={lang.code}
                onClick={() => handleLanguageChange(lang.code)}
                className={`w-full flex items-center justify-between px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  currentLocale === lang.code
                    ? 'bg-stone-100 text-stone-900 font-semibold'
                    : 'text-stone-600 hover:bg-stone-50 hover:text-stone-900'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <ItemFlag />
                  <span>{lang.label}</span>
                </div>
                <span className="text-[10px] uppercase text-stone-400 font-mono">{lang.short}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
