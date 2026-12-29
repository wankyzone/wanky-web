import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { POST } from "./route";
import { INTEREST_CATEGORY_LABELS } from "../../../lib/interest-categories";

const categories = Object.keys(INTEREST_CATEGORY_LABELS) as Array<keyof typeof INTEREST_CATEGORY_LABELS>;
const validSubmission = {
  product: "ers",
  interests: ["ers"],
  name: "Synthetic Founder Test",
  email: "synthetic@example.test",
  goal: "Ask a question",
};

function requestWith(body: Record<string, unknown>) {
  return new NextRequest("http://localhost:3000/api/interest", {
    method: "POST",
    headers: {
      origin: "http://localhost:3000",
      "content-type": "application/json",
    },
    body: JSON.stringify(body),
  });
}

describe("POST /api/interest", () => {
  beforeEach(() => {
    vi.stubEnv("WANKY_NEWSLETTER_SUPABASE_URL", "http://127.0.0.1:54321");
    vi.stubEnv("WANKY_NEWSLETTER_SUPABASE_SERVICE_ROLE_KEY", "synthetic-service-role-key");
    vi.stubEnv("RESEND_API_KEY", "");
    vi.stubEnv("WANKY_TRANSACTIONAL_FROM_EMAIL", "");
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it.each(categories)("persists %s as a supported single-interest submission", async (category) => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(new Response("[]", { status: 201 }));
    vi.stubGlobal("fetch", fetchMock);

    const response = await POST(requestWith({
      ...validSubmission,
      product: category,
      interests: [category],
    }));

    expect(response.status).toBe(200);
    const [, init] = fetchMock.mock.calls[0];
    expect(JSON.parse(String(init?.body))).toMatchObject({
      product: category,
      interests: [category],
      status: "new",
    });
  });

  it("persists ordered, deduplicated multi-interest values", async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(new Response("[]", { status: 201 }));
    vi.stubGlobal("fetch", fetchMock);

    const response = await POST(requestWith({
      ...validSubmission,
      interests: ["ers", "wanky-ai", "ers"],
    }));

    expect(response.status).toBe(200);
    const [, init] = fetchMock.mock.calls[0];
    expect(JSON.parse(String(init?.body))).toMatchObject({
      product: "ers",
      interests: ["ers", "wanky-ai"],
    });
  });

  it("persists a legitimate legacy request without an interests field", async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(new Response("[]", { status: 201 }));
    vi.stubGlobal("fetch", fetchMock);
    const legacySubmission = {
      product: validSubmission.product,
      name: validSubmission.name,
      email: validSubmission.email,
      goal: validSubmission.goal,
    };

    const response = await POST(requestWith(legacySubmission));

    expect(response.status).toBe(200);
    const [, init] = fetchMock.mock.calls[0];
    expect(JSON.parse(String(init?.body))).toMatchObject({
      product: "ers",
      interests: ["ers"],
    });
  });

  it.each([
    { interests: [] },
    { interests: null },
    { interests: "ers" },
    { interests: ["ers", null] },
    { interests: ["ers", "unsupported"] },
    { interests: ["ers", "wanky-ai"], product: "wanky-ai" },
  ])("rejects invalid selection data without persisting", async (selection) => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const response = await POST(requestWith({ ...validSubmission, ...selection }));

    expect(response.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("keeps the saved submission when notification delivery fails", async () => {
    vi.stubEnv("RESEND_API_KEY", "synthetic-resend-key");
    vi.stubEnv("WANKY_TRANSACTIONAL_FROM_EMAIL", "Synthetic <test@example.test>");
    const fetchMock = vi.fn<typeof fetch>()
      .mockResolvedValueOnce(new Response("[]", { status: 201 }))
      .mockResolvedValueOnce(new Response("notification unavailable", { status: 503 }));
    vi.stubGlobal("fetch", fetchMock);

    const response = await POST(requestWith(validSubmission));
    const result = await response.json();

    expect(response.status).toBe(200);
    expect(result).toMatchObject({ ok: true, notificationSent: false });
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(String(fetchMock.mock.calls[0][0])).toContain("/rest/v1/wanky_interest_submissions");
    expect(String(fetchMock.mock.calls[1][0])).toBe("https://api.resend.com/emails");
  });
});
