import { describe, expect, it } from "vitest";
import {
  formatInterestLabels,
  INTEREST_CATEGORY_LABELS,
  normalizeInterestSelection,
} from "./interest-categories";

const categories = Object.keys(INTEREST_CATEGORY_LABELS) as Array<keyof typeof INTEREST_CATEGORY_LABELS>;

describe("interest category contract", () => {
  it.each(categories)("accepts %s as a single interest", (category) => {
    expect(normalizeInterestSelection({ product: category, interests: [category] })).toEqual({
      product: category,
      interests: [category],
    });
  });

  it("deduplicates multiple interests without changing order", () => {
    expect(normalizeInterestSelection({
      product: "ers",
      interests: ["ers", "wanky-ai", "ers", "classroom"],
    })).toEqual({
      product: "ers",
      interests: ["ers", "wanky-ai", "classroom"],
    });
  });

  it("supports a legacy request with no interests property", () => {
    expect(normalizeInterestSelection({ product: "partnership" })).toEqual({
      product: "partnership",
      interests: ["partnership"],
    });
  });

  it.each([null, "ers", {}, []])("rejects malformed or empty interests %j", (interests) => {
    expect(normalizeInterestSelection({ product: "ers", interests })).toBeNull();
  });

  it.each([
    ["ers", null],
    ["ers", "unsupported"],
  ])("rejects null or unsupported interest values", (product, invalidInterest) => {
    expect(normalizeInterestSelection({ product, interests: [product, invalidInterest] })).toBeNull();
  });

  it("rejects a primary product that differs from the first normalized interest", () => {
    expect(normalizeInterestSelection({
      product: "wanky-ai",
      interests: ["ers", "wanky-ai"],
    })).toBeNull();
  });

  it("renders all category labels and retains the legacy product fallback", () => {
    expect(formatInterestLabels(categories, "other")).toBe(
      "ERS, Wanky Cloud, Wanky AI, Wanky Protect, Software & engineering, Business partnership, Investment opportunities, Careers & opportunities, Wanky Classroom, Something else",
    );
    expect(formatInterestLabels(null, "classroom")).toBe("Wanky Classroom");
    expect(formatInterestLabels([], "unsupported-legacy-value")).toBe("unsupported-legacy-value");
  });
});
