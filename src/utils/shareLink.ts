import { Language } from './translations';

export const SHARED_APP_URL =
  'https://ais-pre-bbcf2lxugptyhk2fqbho75-991372210225.asia-southeast1.run.app';

export const CUSTOM_PUBLIC_URL_STORAGE_KEY = 'smart_garments_public_url_v1';

export function getSavedPublicUrl(): string {
  if (typeof window === 'undefined') return '';
  try {
    return (localStorage.getItem(CUSTOM_PUBLIC_URL_STORAGE_KEY) || '').trim();
  } catch {
    return '';
  }
}

export function saveCustomPublicUrl(url: string): string {
  if (typeof window === 'undefined') return '';
  const cleaned = url.trim().replace(/\/+$/, '');
  try {
    if (cleaned) {
      localStorage.setItem(CUSTOM_PUBLIC_URL_STORAGE_KEY, cleaned);
    } else {
      localStorage.removeItem(CUSTOM_PUBLIC_URL_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors
  }
  return cleaned;
}

/**
 * Always returns the best public/shared URL rather than the private `ais-dev-...`
 * developer preview URL so links sent via WhatsApp work for all team members.
 */
export function getShareableAppUrl(): string {
  const custom = getSavedPublicUrl();
  if (custom && /^https?:\/\//i.test(custom)) {
    return custom;
  }
  if (typeof window === 'undefined') {
    return SHARED_APP_URL;
  }
  const origin = window.location.origin || '';
  if (origin.includes('ais-pre-')) {
    return origin;
  }
  if (origin.includes('ais-dev-')) {
    return origin.replace('https://ais-dev-', 'https://ais-pre-');
  }
  if (origin && !origin.includes('localhost') && !origin.includes('127.0.0.1') && /^https?:\/\//i.test(origin)) {
    return origin;
  }
  return SHARED_APP_URL;
}

export function isRunningInDevPreview(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.location.origin.includes('ais-dev-') ||
    window.self !== window.top
  );
}

export function getWhatsAppShareUrl(lang: Language, overrideUrl?: string): string {
  const url = (overrideUrl || getShareableAppUrl()).trim();
  const message =
    lang === 'bn'
      ? `Smart Garments Academy — ফ্যাক্টরির ২৫ সেক্টর, ৩৭টি পদের নিয়ম-কারণ ও ইন্টারভিউ বই, বায়ার স্পেক, সাইজ ও মেশিন টাইমিং লিংক:\n${url}\n\nডেভেলপার: আসাদুল ইসলাম`
      : `Smart Garments Academy — 25 Factory Sectors, 37-Role Career & Interview Book, Buyer Specs & Machine Timing:\n${url}\n\nDeveloper: Asadul Islam`;
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}
