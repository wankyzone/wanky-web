import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { createFounderSession, founderCookieName } from "../../../../lib/founder-auth";
import { GET, PATCH } from "./route";

const statuses = ["new", "reviewing", "contacted", "qualified", "closed", "spam"];

function patchRequest(status: string) {
  const session = createFounderSession();
  return new NextRequest("http://localhost:3000/api/founder/interests", {
    method: "PATCH",
    headers: {
      origin: "http://localhost:3000",
      "content-type": "application/json",
      cookie: `${founderCookieName}=${session}`,
    },
    body: JSON.stringify({ id: "synthetic-inquiry-id", status }),
  });
}

describe("Founder interests API authorization and status validation", () => {
  beforeEach(() => {
    vi.stubEnv("ADMIN_SESSION_SECRET", "synthetic-founder-session-secret");
    vi.stubEnv("WANKY_NEWSLETTER_SUPABASE_URL", "http://127.0.0.1:54321");
    vi.stubEnv("WANKY_NEWSLETTER_SUPABASE_SERVICE_ROLE_KEY", "synthetic-service-role-key");
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("rejects unauthenticated Founder API reads without a database request", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const response = await GET(new NextRequest("http://localhost:3000/api/founder/interests"));

    expect(response.status).toBe(401);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rejects an unsupported status before persistence", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const response = await PATCH(patchRequest("pending"));

    expect(response.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it.each(statuses)("continues to accept the %s status", async (status) => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(new Response(
      JSON.stringify([{ id: "synthetic-inquiry-id", status }]),
      { status: 200 },
    ));
    vi.stubGlobal("fetch", fetchMock);

    const response = await PATCH(patchRequest(status));

    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ inquiry: { status } });
    expect(fetchMock).toHaveBeenCalledOnce();
  });
});
