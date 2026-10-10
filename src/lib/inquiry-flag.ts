/**
 * Client-side "an inquiry was just confirmed saved" flag, used so /thank-you never claims success
 * on a direct visit. It is only ever set AFTER the API confirmed persistence (see ContactForm).
 * Every storage access is guarded: private mode / blocked storage must never throw or fake success.
 */

export const INQUIRY_FLAG_KEY = "inquiry-confirmed-at";
export const INQUIRY_FLAG_MAX_AGE_MS = 30 * 60 * 1000;

export interface FlagStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

function defaultStorage(): FlagStorage | null {
  try {
    return typeof window === "undefined" ? null : window.sessionStorage;
  } catch {
    return null;
  }
}

/** Returns true only if the flag was actually written (and can be read back). */
export function markInquiryConfirmed(storage: FlagStorage | null = defaultStorage(), now: number = Date.now()): boolean {
  if (!storage) return false;
  try {
    const value = String(now);
    storage.setItem(INQUIRY_FLAG_KEY, value);
    return storage.getItem(INQUIRY_FLAG_KEY) === value;
  } catch {
    return false;
  }
}

/** True only if a valid, recent flag exists. Missing, malformed, future or stale values are all false. */
export function wasInquiryConfirmed(storage: FlagStorage | null = defaultStorage(), now: number = Date.now()): boolean {
  if (!storage) return false;
  try {
    const raw = storage.getItem(INQUIRY_FLAG_KEY);
    if (!raw || !/^\d{10,16}$/.test(raw)) return false;
    const age = now - Number(raw);
    return age >= 0 && age <= INQUIRY_FLAG_MAX_AGE_MS;
  } catch {
    return false;
  }
}
