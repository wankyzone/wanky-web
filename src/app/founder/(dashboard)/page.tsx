"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { formatInterestLabels } from "@/lib/interest-categories";

type Inquiry = {
  id: string;
  product: string;
  interests?: string[];
  name: string;
  email: string;
  organization: string | null;
  role: string | null;
  goal: string;
  details: string | null;
  timeline: string | null;
  budget: string | null;
  updates_consent: boolean;
  source_path: string;
  status: string;
  created_at: string;
  updated_at: string;
};

const statuses = ["new", "reviewing", "contacted", "qualified", "closed", "spam"];
const portfolio = [
  "ERS",
  "Wanky Cloud",
  "Wanky Protect",
  "Wanky Account",
  "Wanky AI",
  "Wanky Classroom",
  "Wanky Web",
];
const pretty = (status: string) => status.charAt(0).toUpperCase() + status.slice(1);

function ExecutiveFilters() {
  const [period, setPeriod] = useState("All time");
  const [product, setProduct] = useState("All products");
  const [currency, setCurrency] = useState("All currencies");

  return (
    <section
      aria-label="Executive reporting filters"
      className="rounded-2xl border border-[var(--fd-border)] bg-[var(--fd-surface)] p-4 sm:p-5"
    >
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="text-xs font-medium text-[var(--fd-muted)]">
          Reporting period
          <select
            value={period}
            onChange={(event) => setPeriod(event.target.value)}
            className="mt-2 block h-11 w-full rounded-xl border border-[var(--fd-border)] bg-[var(--fd-control)] px-3 text-sm text-[var(--fd-text)]"
          >
            {["All time", "Last 7 days", "Last 30 days", "This quarter", "Year to date"].map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <label className="text-xs font-medium text-[var(--fd-muted)]">
          Product
          <select
            value={product}
            onChange={(event) => setProduct(event.target.value)}
            className="mt-2 block h-11 w-full rounded-xl border border-[var(--fd-border)] bg-[var(--fd-control)] px-3 text-sm text-[var(--fd-text)]"
          >
            {["All products", ...portfolio].map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <label className="text-xs font-medium text-[var(--fd-muted)]">
          Currency
          <select
            value={currency}
            onChange={(event) => setCurrency(event.target.value)}
            className="mt-2 block h-11 w-full rounded-xl border border-[var(--fd-border)] bg-[var(--fd-control)] px-3 text-sm text-[var(--fd-text)]"
          >
            {["All currencies", "NGN", "USD"].map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
      </div>
      <p className="mt-3 text-xs leading-5 text-[var(--fd-subtle)]">
        Filter controls are a visual foundation only; no reporting source is connected.
      </p>
    </section>
  );
}

function UnavailableMetric({
  id,
  title,
  value,
  description,
}: {
  id?: string;
  title: string;
  value: string;
  description: string;
}) {
  return (
    <article id={id} className="scroll-mt-24 rounded-2xl border border-[var(--fd-border)] bg-[var(--fd-surface)] p-5">
      <p className="text-sm text-[var(--fd-muted)]">{title}</p>
      <p className="mt-4 font-mono text-xl font-semibold tabular-nums text-[var(--fd-text)]">{value}</p>
      <p className="mt-2 text-xs leading-5 text-[var(--fd-subtle)]">{description}</p>
    </article>
  );
}

function ProductDirectory() {
  return (
    <section
      id="products"
      aria-labelledby="product-directory-title"
      className="scroll-mt-24 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--fd-accent)]">
            Portfolio
          </p>
          <h2 id="product-directory-title" className="mt-2 text-lg font-semibold">
            Product administration directory
          </h2>
        </div>
        <p className="text-xs text-zinc-500">Secure access is not connected</p>
      </div>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {portfolio.map((product) => (
          <li
            key={product}
            className="rounded-xl border border-white/10 bg-white/[0.04] p-4"
          >
            <h3 className="font-medium">{product}</h3>
            <p className="mt-2 text-xs leading-5 text-zinc-400">
              Administration access and product status are not connected.
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function FounderDashboardPage() {
  const router = useRouter();
  const [rows, setRows] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Inquiry | null>(null);
  const [saving, setSaving] = useState("");
  const detailsDialogRef = useRef<HTMLDialogElement>(null);
  const detailsTitleRef = useRef<HTMLHeadingElement>(null);
  const detailsOpenerRef = useRef<HTMLElement | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/founder/interests", { cache: "no-store" });
      if (response.status === 401) {
        router.replace("/founder/login");
        return;
      }
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to load inquiries.");
      setRows(data.inquiries || []);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Unable to load inquiries.");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 0);
    return () => window.clearTimeout(timer);
  }, [load]);

  const selectedId = selected?.id;
  useEffect(() => {
    const dialog = detailsDialogRef.current;
    if (!dialog) return;

    if (selectedId !== undefined) {
      if (!dialog.open) {
        dialog.showModal();
        detailsTitleRef.current?.focus();
      }

      return () => {
        if (dialog.open) dialog.close();
      };
    }

    if (dialog.open) dialog.close();
    detailsOpenerRef.current?.focus();
    detailsOpenerRef.current = null;
  }, [selectedId]);

  const visible = useMemo(
    () =>
      rows.filter(
        (row) =>
          (filter === "all" || row.status === filter) &&
          (!search ||
            [row.name, row.email, row.organization || "", row.product, (row.interests || []).join(" "), row.goal]
              .join(" ")
              .toLowerCase()
              .includes(search.toLowerCase())),
      ),
    [rows, filter, search],
  );
  const counts = useMemo(
    () => ({
      total: rows.length,
      new: rows.filter((row) => row.status === "new").length,
      reviewing: rows.filter((row) => row.status === "reviewing").length,
      qualified: rows.filter((row) => row.status === "qualified").length,
    }),
    [rows],
  );

  async function changeStatus(row: Inquiry, status: string) {
    setSaving(row.id);
    setError("");
    try {
      const response = await fetch("/api/founder/interests", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: row.id, status }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to update inquiry.");
      setRows((current) => current.map((item) => (item.id === row.id ? data.inquiry : item)));
      setSelected(data.inquiry);
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : "Unable to update inquiry.");
    } finally {
      setSaving("");
    }
  }

  const actionCount = loading ? "…" : error ? "Unavailable" : counts.new;
  const actionDescription = loading
    ? "Loading recent interest submissions."
    : error
      ? "The verified enquiry source is not currently available."
      : "New submissions in the recent inbox (maximum 200 records).";

  return (
    <div className="space-y-7">
      <ExecutiveFilters />
      <section aria-labelledby="executive-summary-title">
        <div className="mb-4">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--fd-accent)]">
            Wanky Technologies
          </p>
          <h2 id="executive-summary-title" className="mt-2 text-xl font-semibold">
            Executive intelligence
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-[var(--fd-muted)]">
            Verified business reporting will appear here when approved data sources are connected.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 2xl:grid-cols-3">
          <UnavailableMetric
            id="revenue"
            title="Company revenue"
            value="Unavailable"
            description="No verified company revenue source is connected. ERS wallet deposits, escrow funds and runner liabilities are not Wanky revenue."
          />
          <UnavailableMetric
            title="Recurring revenue"
            value="Unavailable"
            description="No verified recurring-revenue source is connected."
          />
          <UnavailableMetric
            id="customers"
            title="Customers"
            value="Unavailable"
            description="No verified company-wide customer source is connected. Enquiries are not counted as customers."
          />
          <UnavailableMetric
            title="Payment outcomes"
            value="Unavailable"
            description="No verified payment event source is connected."
          />
          <UnavailableMetric
            title="Product performance"
            value="Not connected"
            description="Product activity and performance data are not connected."
          />
          <UnavailableMetric
            title="Operational health"
            value="Not connected"
            description="No verified operational health feeds are connected."
          />
        </div>
      </section>

      <div className="grid gap-4 xl:grid-cols-2">
        <section
          id="action-centre"
          aria-labelledby="action-centre-title"
          className="scroll-mt-24 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--fd-accent)]">
            Follow-up
          </p>
          <h2 id="action-centre-title" className="mt-2 text-lg font-semibold">
            Founder action centre
          </h2>
          <div className="mt-4 flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-4">
            <div>
              <p className="font-medium">New interest submissions</p>
              <p className="mt-1 text-xs text-zinc-400">{actionDescription}</p>
            </div>
            <span className="font-mono text-2xl font-semibold tabular-nums" aria-label={`${actionCount} new submissions`}>
              {actionCount}
            </span>
          </div>
        </section>
        <section aria-labelledby="recent-activity-title" className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--fd-accent)]">
            Activity
          </p>
          <h2 id="recent-activity-title" className="mt-2 text-lg font-semibold">
            Recent activity
          </h2>
          <p className="mt-4 rounded-xl border border-dashed border-white/15 p-4 text-sm leading-6 text-zinc-400">
            No verified activity feed is connected. This area will show recorded operational events when an approved source is available.
          </p>
        </section>
      </div>

      <ProductDirectory />

      <section
        id="enquiries"
        aria-labelledby="interest-inbox-title"
        className="scroll-mt-24 rounded-2xl border border-white/10 bg-white/[0.03]"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 p-5">
          <div>
            <h2 id="interest-inbox-title" className="text-lg font-semibold">
              Interest inbox
            </h2>
            <p className="mt-1 text-sm text-zinc-400">Up to 200 recent submissions</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <input
              aria-label="Search inquiries"
              placeholder="Search name, email, product…"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="min-w-0 rounded-xl border border-white/15 bg-black px-4 py-2 text-sm sm:w-64"
            />
            <select
              aria-label="Filter by status"
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              className="rounded-xl border border-white/15 bg-black px-3 py-2 text-sm"
            >
              <option value="all">All statuses</option>
              {statuses.map((status) => (
                <option key={status} value={status}>{pretty(status)}</option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => void load()}
              disabled={loading}
              className="rounded-xl border border-white/15 px-3 py-2 text-sm disabled:opacity-60"
            >
              Refresh
            </button>
          </div>
        </div>
        {error && <p role="alert" className="m-5 rounded-xl bg-red-950/60 p-3 text-sm text-red-200">{error}</p>}
        {loading ? (
          <p className="p-8 text-sm text-zinc-400">Loading inquiries…</p>
        ) : visible.length === 0 ? (
          <p className="p-8 text-sm text-zinc-400">No inquiries match this view yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left text-sm">
              <thead className="text-xs uppercase tracking-wide text-zinc-500">
                <tr>
                  {["Contact", "Product", "Goal", "Received", "Status", ""].map((heading) => (
                    <th key={heading} className="px-5 py-4 font-medium">{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visible.map((row) => (
                  <tr key={row.id} className="border-t border-white/10 hover:bg-white/[0.035]">
                    <td className="px-5 py-4">
                      <button type="button" onClick={(event) => {
                        detailsOpenerRef.current = event.currentTarget;
                        setSelected(row);
                      }} className="text-left font-semibold hover:text-[var(--fd-accent)]">
                        {row.name}
                      </button>
                      <p className="mt-1 text-xs text-zinc-400">{row.email}</p>
                    </td>
                    <td className="px-5 py-4">
                      {formatInterestLabels(row.interests, row.product)}
                    </td>
                    <td className="max-w-56 px-5 py-4 text-zinc-300">{row.goal}</td>
                    <td className="whitespace-nowrap px-5 py-4 font-mono text-zinc-400">{new Date(row.created_at).toLocaleDateString()}</td>
                    <td className="px-5 py-4">
                      <select
                        aria-label={`Status for ${row.name}`}
                        disabled={saving === row.id}
                        value={row.status}
                        onChange={(event) => void changeStatus(row, event.target.value)}
                        className="rounded-lg border border-white/15 bg-black px-2 py-2 text-xs"
                      >
                        {statuses.map((status) => <option key={status} value={status}>{pretty(status)}</option>)}
                      </select>
                    </td>
                    <td className="px-5 py-4">
                      <button type="button" onClick={(event) => {
                        detailsOpenerRef.current = event.currentTarget;
                        setSelected(row);
                      }} className="text-[var(--fd-accent)]">
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="border-t border-white/10 px-5 py-3 text-xs text-zinc-500">
          Newsletter subscriptions and the ERS waitlist remain separate.
        </p>
      </section>

      <dialog
        ref={detailsDialogRef}
        aria-labelledby="inquiry-title"
        aria-describedby="inquiry-description"
        onCancel={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setSelected(null);
        }}
        className="fixed inset-0 z-50 m-0 flex h-dvh w-screen max-w-none items-end justify-center border-0 bg-transparent p-0 backdrop:bg-black/70 sm:items-center sm:p-6"
      >
        {selected && (
          <section
            className="max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-white/10 bg-[#121215] p-6 text-white sm:rounded-3xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[var(--fd-accent)]">
                  {formatInterestLabels(selected.interests, selected.product)}
                </p>
                <h2 id="inquiry-title" ref={detailsTitleRef} tabIndex={-1} className="mt-2 text-2xl font-semibold">
                  {selected.name}
                </h2>
                <p id="inquiry-description" className="mt-2 text-sm text-zinc-400">
                  Submitted inquiry details. You can review the information and update its status.
                </p>
                <a className="mt-2 inline-block text-[var(--fd-accent)] underline" href={`mailto:${selected.email}?subject=${encodeURIComponent("Re: Wanky inquiry")}`}>
                  {selected.email}
                </a>
              </div>
              <button type="button" onClick={() => setSelected(null)} aria-label="Close inquiry details" className="rounded-lg border border-white/15 px-3 py-2">
                Close
              </button>
            </div>
            <dl className="mt-7 grid gap-4 sm:grid-cols-2">
              {[
                ["Selected interests", formatInterestLabels(selected.interests, selected.product)],
                ["Organization", selected.organization],
                ["Role", selected.role],
                ["Goal", selected.goal],
                ["Timeline", selected.timeline],
                ["Budget", selected.budget],
                ["Source", selected.source_path],
                ["Product updates consent", selected.updates_consent ? "Yes" : "No"],
                ["Received", new Date(selected.created_at).toLocaleString()],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-xs text-zinc-500">{label}</dt>
                  <dd className={`mt-1 break-words text-sm ${label === "Received" ? "font-mono tabular-nums" : ""}`}>{value || "Not provided"}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6">
              <h3 className="text-sm font-semibold">Details</h3>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-zinc-300">
                {selected.details || "No additional details provided."}
              </p>
            </div>
            <div className="mt-7">
              <label className="text-sm font-semibold">
                Update status
                <select
                  value={selected.status}
                  onChange={(event) => void changeStatus(selected, event.target.value)}
                  disabled={saving === selected.id}
                  className="mt-2 block w-full rounded-xl border border-white/15 bg-black px-3 py-3"
                >
                  {statuses.map((status) => <option key={status} value={status}>{pretty(status)}</option>)}
                </select>
              </label>
            </div>
          </section>
        )}
      </dialog>
    </div>
  );
}
