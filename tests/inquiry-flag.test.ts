import { describe, expect, it } from "vitest";
import {
  INQUIRY_FLAG_KEY,
  INQUIRY_FLAG_MAX_AGE_MS,
  markInquiryConfirmed,
  wasInquiryConfirmed,
  type FlagStorage,
} from "@/lib/inquiry-flag";

function memoryStorage(): FlagStorage & { data: Map<string, string> } {
  const data = new Map<string, string>();
  return {
    data,
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => void data.set(key, value),
  };
}

const NOW = 1_800_000_000_000;

describe("inquiry confirmation flag", () => {
  it("is not set on a direct visit", () => {
    expect(wasInquiryConfirmed(memoryStorage(), NOW)).toBe(false);
  });

  it("is set and then recognised after a confirmed submission", () => {
    const storage = memoryStorage();
    expect(markInquiryConfirmed(storage, NOW)).toBe(true);
    expect(wasInquiryConfirmed(storage, NOW + 1000)).toBe(true);
  });

  it("expires, and rejects malformed or future values", () => {
    const storage = memoryStorage();
    markInquiryConfirmed(storage, NOW);
    expect(wasInquiryConfirmed(storage, NOW + INQUIRY_FLAG_MAX_AGE_MS + 1)).toBe(false);
    storage.data.set(INQUIRY_FLAG_KEY, "yes");
    expect(wasInquiryConfirmed(storage, NOW)).toBe(false);
    storage.data.set(INQUIRY_FLAG_KEY, String(NOW + 60_000));
    expect(wasInquiryConfirmed(storage, NOW)).toBe(false);
  });

  it("reports failure instead of throwing when storage is unavailable or blocked", () => {
    const blocked: FlagStorage = {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("blocked");
      },
    };
    expect(markInquiryConfirmed(null, NOW)).toBe(false);
    expect(markInquiryConfirmed(blocked, NOW)).toBe(false);
    expect(wasInquiryConfirmed(null, NOW)).toBe(false);
    expect(wasInquiryConfirmed(blocked, NOW)).toBe(false);
  });

  it("does not claim success when the written value cannot be read back", () => {
    const lossy: FlagStorage = { getItem: () => null, setItem: () => undefined };
    expect(markInquiryConfirmed(lossy, NOW)).toBe(false);
  });
});
