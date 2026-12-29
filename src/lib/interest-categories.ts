export const INTEREST_CATEGORY_LABELS = {
  ers: "ERS",
  "wanky-cloud": "Wanky Cloud",
  "wanky-ai": "Wanky AI",
  "wanky-protect": "Wanky Protect",
  "software-services": "Software & engineering",
  partnership: "Business partnership",
  investment: "Investment opportunities",
  careers: "Careers & opportunities",
  classroom: "Wanky Classroom",
  other: "Something else",
} as const;

export type InterestCategory = keyof typeof INTEREST_CATEGORY_LABELS;

const interestCategories = new Set<string>(Object.keys(INTEREST_CATEGORY_LABELS));

export function isInterestCategory(value: unknown): value is InterestCategory {
  return typeof value === "string" && interestCategories.has(value);
}

export function normalizeInterestSelection(
  body: Record<string, unknown>,
): { product: InterestCategory; interests: InterestCategory[] } | null {
  const hasInterests = Object.prototype.hasOwnProperty.call(body, "interests");
  if (hasInterests && !Array.isArray(body.interests)) return null;

  const rawInterests: unknown[] = hasInterests ? body.interests as unknown[] : [body.product];
  if (rawInterests.length === 0) return null;

  const normalizedInterests = rawInterests.map((interest) =>
    typeof interest === "string" ? interest.trim() : interest,
  );
  if (!normalizedInterests.every(isInterestCategory)) return null;

  const interests = [...new Set(normalizedInterests)] as InterestCategory[];
  const hasProduct = Object.prototype.hasOwnProperty.call(body, "product");
  if (hasProduct && typeof body.product !== "string") return null;

  const submittedProduct = typeof body.product === "string" ? body.product.trim() : "";
  const product = submittedProduct || interests[0];
  if (!isInterestCategory(product) || product !== interests[0]) return null;

  return { product, interests };
}

export function formatInterestLabels(
  interests: readonly string[] | null | undefined,
  product: string,
): string {
  const selected = interests?.length ? interests : [product];
  return selected
    .map((interest) => isInterestCategory(interest) ? INTEREST_CATEGORY_LABELS[interest] : interest)
    .join(", ");
}
