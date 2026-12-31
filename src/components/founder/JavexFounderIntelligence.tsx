"use client";

import { Sparkles } from "lucide-react";
import { useId } from "react";

function JavexPanelContent() {
  const suggestionsId = useId();

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-[var(--fd-border)] bg-[var(--fd-surface-muted)] p-4">
        <div className="flex items-center gap-2 text-[var(--fd-accent)]">
          <Sparkles aria-hidden="true" size={16} />
          <p className="text-xs font-semibold uppercase tracking-[0.14em]">
            Planned integration
          </p>
        </div>
        <p className="mt-3 text-sm leading-6 text-[var(--fd-muted)]">
          Javex is not connected to an AI service or business data. No answers are generated here.
        </p>
      </div>

      <section aria-labelledby={suggestionsId}>
        <h3
          id={suggestionsId}
          className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--fd-subtle)]"
        >
          Example questions
        </h3>
        <ul className="mt-3 space-y-2 text-sm leading-5 text-[var(--fd-muted)]">
          <li className="rounded-lg border border-[var(--fd-border)] px-3 py-2">
            What needs my attention today?
          </li>
          <li className="rounded-lg border border-[var(--fd-border)] px-3 py-2">
            Summarize verified product activity.
          </li>
          <li className="rounded-lg border border-[var(--fd-border)] px-3 py-2">
            Which reports need review?
          </li>
        </ul>
      </section>

      <label className="block text-sm font-medium text-[var(--fd-muted)]">
        Message Javex
        <textarea
          aria-label="Message Javex Founder Intelligence"
          disabled
          rows={3}
          placeholder="Conversation will be available after secure integration."
          className="mt-2 w-full resize-none rounded-xl border border-[var(--fd-border)] bg-[var(--fd-control)] px-3 py-3 text-sm text-[var(--fd-text)] placeholder:text-[var(--fd-subtle)] disabled:cursor-not-allowed disabled:opacity-70"
        />
      </label>
      <button
        type="button"
        disabled
        className="w-full rounded-xl bg-[var(--fd-accent)] px-4 py-3 text-sm font-semibold text-[var(--fd-page)] disabled:cursor-not-allowed disabled:opacity-50"
      >
        Send message — not available
      </button>
      <p className="text-xs leading-5 text-[var(--fd-subtle)]">
        AI integration is planned. This panel does not access company, customer, or financial data.
      </p>
    </div>
  );
}

export function JavexMobileDisclosure() {
  return (
    <details className="mb-6 rounded-2xl border border-[var(--fd-border)] bg-[var(--fd-surface)] xl:hidden">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-[var(--fd-text)] marker:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
        <span className="flex items-center gap-2">
          <Sparkles aria-hidden="true" className="text-[var(--fd-accent)]" size={17} />
          Javex Founder Intelligence
        </span>
        <span className="rounded-full border border-[var(--fd-border)] px-2 py-1 text-[10px] font-medium uppercase tracking-wide text-[var(--fd-subtle)]">
          Planned
        </span>
      </summary>
      <div className="border-t border-[var(--fd-border)] p-4 sm:p-5">
        <JavexPanelContent />
      </div>
    </details>
  );
}

export default function JavexFounderIntelligence({
  collapsed,
}: {
  collapsed: boolean;
}) {
  return (
    <aside
      id="javex-desktop-content"
      aria-label="Javex Founder Intelligence"
      hidden={collapsed}
      className={`sticky top-[88px] self-start rounded-2xl border border-[var(--fd-border)] bg-[var(--fd-surface)] ${
        collapsed ? "hidden" : "hidden w-[19rem] xl:block"
      }`}
    >
      <div className="flex min-h-14 items-center px-4">
        <h2 className="min-w-0 text-sm font-semibold text-[var(--fd-text)]">
          Javex Founder Intelligence
        </h2>
      </div>
      <div className="border-t border-[var(--fd-border)] p-4">
        <JavexPanelContent />
      </div>
    </aside>
  );
}
