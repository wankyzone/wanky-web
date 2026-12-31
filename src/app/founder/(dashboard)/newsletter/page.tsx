"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Audience = {
  enabled: boolean;
  confirmedRecipients: number | null;
  message: string;
};
type Draft = {
  id: string;
  subject: string;
  body: string;
  status: string;
  updated_at: string;
};

export default function FounderNewsletterPage() {
  const router = useRouter();
  const [audience, setAudience] = useState<Audience | null>(null);
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [id, setId] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [audienceResponse, draftsResponse] = await Promise.all([
        fetch("/api/founder/newsletter", { cache: "no-store" }),
        fetch("/api/founder/newsletter/campaigns", { cache: "no-store" }),
      ]);
      if (audienceResponse.status === 401 || draftsResponse.status === 401) {
        router.replace("/founder/login");
        return;
      }
      const audienceData = await audienceResponse.json();
      const draftsData = await draftsResponse.json();
      if (!audienceResponse.ok) throw new Error(audienceData.error || "Could not load audience.");
      if (!draftsResponse.ok) {
        throw new Error(draftsData.error || "Could not load drafts. Apply the newsletter draft migration first.");
      }
      setAudience(audienceData);
      setDrafts(draftsData.drafts || []);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Unable to load newsletter operations.");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 0);
    return () => window.clearTimeout(timer);
  }, [load]);

  function selectDraft(draft?: Draft) {
    setId(draft?.id || "");
    setSubject(draft?.subject || "");
    setBody(draft?.body || "");
    setNotice("");
    setError("");
  }

  async function save() {
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch("/api/founder/newsletter/campaigns", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: id || undefined, subject, body }),
      });
      if (response.status === 401) {
        router.replace("/founder/login");
        return;
      }
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Draft save failed.");
      const draft = data.draft as Draft;
      setId(draft.id);
      setDrafts((current) => [draft, ...current.filter((item) => item.id !== draft.id)]);
      setNotice("Draft saved successfully. Campaign broadcasting remains disabled.");
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Draft save failed.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section aria-labelledby="newsletter-operations-title" className="space-y-5">
      <div>
        <h2 id="newsletter-operations-title" className="text-xl font-semibold">
          Newsletter operations
        </h2>
        <p className="mt-1 text-sm text-[var(--fd-muted)]">
          Manage saved campaign drafts. Sending remains disabled.
        </p>
      </div>
      {error && <p role="alert" className="rounded-xl bg-red-950/60 p-3 text-sm text-red-200">{error}</p>}
      <div className="grid gap-4 md:grid-cols-[0.8fr_1.2fr]">
        <article className="rounded-2xl border border-[var(--fd-border)] bg-[var(--fd-surface)] p-5">
          <p className="text-sm text-[var(--fd-muted)]">Eligible newsletter audience</p>
          <p className="mt-3 font-mono text-4xl font-semibold tabular-nums">
            {loading ? "…" : audience?.confirmedRecipients ?? "—"}
          </p>
          <p className="mt-3 text-sm leading-6 text-[var(--fd-muted)]">
            {audience?.message || "Confirmed subscribers only."}
          </p>
          <p className="mt-5 text-xs leading-5 text-[var(--fd-subtle)]">
            Interest-form leads and ERS waitlist contacts are not included.
          </p>
          <div className="mt-6 border-t border-[var(--fd-border)] pt-5">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Saved drafts</h3>
              <button type="button" onClick={() => selectDraft()} className="text-sm text-[var(--fd-accent)]">
                New draft
              </button>
            </div>
            {drafts.length === 0 ? (
              <p className="mt-3 text-sm text-[var(--fd-subtle)]">No saved drafts yet.</p>
            ) : (
              <ul className="mt-3 space-y-2">
                {drafts.map((draft) => (
                  <li key={draft.id}>
                    <button
                      type="button"
                      onClick={() => selectDraft(draft)}
                      className={`w-full rounded-xl border p-3 text-left ${
                        id === draft.id
                          ? "border-pink-400/50 bg-pink-400/10"
                          : "border-[var(--fd-border)]"
                      }`}
                    >
                      <span className="block truncate text-sm">{draft.subject}</span>
                      <span className="mt-1 block text-xs text-[var(--fd-subtle)]">
                        {draft.status} · {new Date(draft.updated_at).toLocaleDateString()}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </article>

        <article className="rounded-2xl border border-[var(--fd-border)] bg-[var(--fd-surface)] p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold">Campaign composer</h3>
              <p className="mt-1 text-sm text-[var(--fd-muted)]">Save and preview before delivery.</p>
            </div>
            <span className="rounded-full border border-amber-400/30 px-3 py-1 text-xs text-[var(--fd-warning)]">
              Preview only
            </span>
          </div>
          <label className="mt-6 block text-sm font-medium">
            Email subject
            <input
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
              maxLength={160}
              placeholder="e.g. Wanky Weekly — what we're building"
              className="mt-2 w-full rounded-xl border border-[var(--fd-border)] bg-[var(--fd-control)] px-4 py-3 text-[var(--fd-text)]"
            />
          </label>
          <label className="mt-4 block text-sm font-medium">
            Message
            <textarea
              value={body}
              onChange={(event) => setBody(event.target.value)}
              maxLength={12000}
              rows={9}
              placeholder="Write your campaign message…"
              className="mt-2 w-full resize-y rounded-xl border border-[var(--fd-border)] bg-[var(--fd-control)] px-4 py-3 text-sm leading-6 text-[var(--fd-text)]"
            />
          </label>
          <p className="mt-2 text-xs text-[var(--fd-subtle)]">{body.length}/12,000 characters</p>
          <div className="mt-6 rounded-xl border border-[var(--fd-border)] bg-[var(--fd-page)] p-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--fd-accent)]">
              Email preview
            </p>
            <h4 className="mt-3 break-words text-xl font-semibold">
              {subject.trim() || "Your campaign subject"}
            </h4>
            <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-6 text-[var(--fd-muted)]">
              {body.trim() || "Your message preview will appear here as you write."}
            </p>
            <p className="mt-6 border-t border-[var(--fd-border)] pt-4 text-xs text-[var(--fd-subtle)]">
              Wanky Technologies · You are receiving this because you confirmed your newsletter subscription.
            </p>
          </div>
          {notice && <p role="status" className="mt-4 rounded-xl border border-emerald-500/20 p-3 text-sm text-[var(--fd-success)]">{notice}</p>}
          <button
            type="button"
            onClick={() => void save()}
            disabled={saving || !subject.trim() || !body.trim()}
            className="mt-5 w-full rounded-xl bg-pink-400 px-4 py-3 text-sm font-semibold text-zinc-950 disabled:opacity-40"
          >
            {saving ? "Saving…" : id ? "Save changes" : "Save campaign draft"}
          </button>
          <button
            type="button"
            disabled
            className="mt-3 w-full cursor-not-allowed rounded-xl border border-[var(--fd-border)] px-4 py-3 text-sm text-[var(--fd-subtle)]"
          >
            Send campaign — not enabled yet
          </button>
          <p className="mt-3 text-xs leading-5 text-[var(--fd-subtle)]">
            Broadcast delivery stays disabled until per-recipient unsubscribe links, idempotent sending, and delivery result tracking are verified.
          </p>
        </article>
      </div>
    </section>
  );
}
