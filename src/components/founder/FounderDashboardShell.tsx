"use client";

import {
  Banknote,
  BriefcaseBusiness,
  CheckSquare,
  Inbox,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Moon,
  Package,
  Server,
  Settings,
  ShieldCheck,
  Sun,
  Users,
  X,
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { useSyncExternalStore, useState } from "react";
import { WankyMark } from "@/components/WankyMark";

type ThemePreference = "system" | "light" | "dark";

const themeKey = "wanky-founder-theme-v1";
const themeEvent = "wanky-founder-theme-change";
const hashEvent = "hashchange";

function getThemePreference(): ThemePreference {
  const value = window.localStorage.getItem(themeKey);
  return value === "light" || value === "dark" ? value : "system";
}

function subscribeTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(themeEvent, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(themeEvent, callback);
  };
}

function getLocationHash() {
  return window.location.hash;
}

function subscribeLocationHash(callback: () => void) {
  window.addEventListener(hashEvent, callback);
  return () => window.removeEventListener(hashEvent, callback);
}

type NavigationItem = {
  label: string;
  href?: string;
  planned?: boolean;
  icon: typeof LayoutDashboard;
};

const navigation: { name: string; items: NavigationItem[] }[] = [
  {
    name: "Workspace",
    items: [
      { label: "Overview", href: "/founder", icon: LayoutDashboard },
      { label: "Products", href: "/founder#products", icon: Package },
      { label: "Projects", planned: true, icon: BriefcaseBusiness },
      { label: "Action centre", href: "/founder#action-centre", icon: CheckSquare },
    ],
  },
  {
    name: "Business",
    items: [
      { label: "Finance", href: "/founder#revenue", icon: Banknote },
      { label: "Customers", href: "/founder#customers", icon: Users },
      { label: "Enquiries", href: "/founder#enquiries", icon: Inbox },
      { label: "Newsletter", href: "/founder/newsletter", icon: Mail },
    ],
  },
  {
    name: "Operations",
    items: [
      { label: "Infrastructure", planned: true, icon: Server },
      { label: "Security", planned: true, icon: ShieldCheck },
      { label: "Settings", planned: true, icon: Settings },
    ],
  },
];

function pageTitle(pathname: string) {
  return pathname === "/founder/newsletter" ? "Newsletter operations" : "Executive overview";
}

export default function FounderDashboardShell({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileNavigationOpen, setMobileNavigationOpen] = useState(false);
  const [logoutError, setLogoutError] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemePreference,
    () => "system",
  );
  const hash = useSyncExternalStore(subscribeLocationHash, getLocationHash, () => "");
  const title = pageTitle(pathname);

  function chooseTheme(value: string) {
    if (value !== "system" && value !== "light" && value !== "dark") return;
    window.localStorage.setItem(themeKey, value);
    window.dispatchEvent(new Event(themeEvent));
  }

  async function signOut() {
    setLoggingOut(true);
    setLogoutError("");
    try {
      const response = await fetch("/api/founder/logout", { method: "POST" });
      if (!response.ok) throw new Error("Unable to sign out. Please try again.");
      router.replace("/founder/login");
    } catch (error) {
      setLogoutError(error instanceof Error ? error.message : "Unable to sign out.");
      setLoggingOut(false);
    }
  }

  function renderNavigation() {
    return navigation.map((group) => (
      <section key={group.name} aria-label={group.name}>
        <h2 className="px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--fd-subtle)]">
          {group.name}
        </h2>
        <ul className="mt-2 space-y-1">
          {group.items.map(({ label, href, planned, icon: Icon }) => {
            const active =
              (label === "Overview" && pathname === "/founder" && hash !== "#enquiries") ||
              (label === "Enquiries" && pathname === "/founder" && hash === "#enquiries") ||
              (label === "Newsletter" && pathname === "/founder/newsletter");

            return (
              <li key={label}>
                {href ? (
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileNavigationOpen(false)}
                    className={`flex min-h-10 items-center gap-3 rounded-lg px-3 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      active
                        ? "bg-pink-400/15 font-semibold text-[var(--fd-accent)]"
                        : "text-[var(--fd-muted)] hover:bg-[var(--fd-surface-muted)] hover:text-[var(--fd-text)]"
                    }`}
                  >
                    <Icon aria-hidden="true" size={17} />
                    <span>{label}</span>
                  </Link>
                ) : (
                  <div
                    aria-disabled="true"
                    className="flex min-h-10 items-center gap-3 rounded-lg px-3 text-sm text-[var(--fd-subtle)]"
                  >
                    <Icon aria-hidden="true" size={17} />
                    <span className="flex-1">{label}</span>
                    {planned && (
                      <span className="rounded-full border border-[var(--fd-border)] px-2 py-0.5 text-[9px] uppercase tracking-wide">
                        Planned
                      </span>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    ));
  }

  return (
    <div data-founder-dashboard data-theme={theme}>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-[var(--fd-border)] bg-[var(--fd-surface)] px-4 py-5 lg:flex">
        <Link href="/founder" className="flex items-center gap-3 rounded-lg px-2 py-2">
          <WankyMark size={38} />
          <span>
            <span className="block text-sm font-bold text-[var(--fd-text)]">Wanky</span>
            <span className="block text-[10px] uppercase tracking-[0.18em] text-[var(--fd-muted)]">
              Technologies
            </span>
          </span>
        </Link>
        <p className="mb-6 mt-6 px-3 text-xs text-[var(--fd-subtle)]">Founder control centre</p>
        <nav aria-label="Founder dashboard" className="flex-1 space-y-6 overflow-y-auto">
          {renderNavigation()}
        </nav>
        <div className="mt-4 border-t border-[var(--fd-border)] px-3 pt-4 text-xs text-[var(--fd-subtle)]">
          Private workspace
        </div>
      </aside>

      <main className="min-h-screen min-w-0 lg:pl-64">
        <header className="sticky top-0 z-20 border-b border-[var(--fd-border)] bg-[var(--fd-surface)]/95 backdrop-blur">
          <div className="flex min-h-[72px] items-center justify-between gap-3 px-4 sm:px-7">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                aria-controls="founder-mobile-navigation"
                aria-expanded={mobileNavigationOpen}
                aria-label={mobileNavigationOpen ? "Close navigation" : "Open navigation"}
                onClick={() => setMobileNavigationOpen((open) => !open)}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--fd-border)] text-[var(--fd-text)] focus-visible:outline focus-visible:outline-2 lg:hidden"
              >
                {mobileNavigationOpen ? (
                  <X aria-hidden="true" size={19} />
                ) : (
                  <Menu aria-hidden="true" size={19} />
                )}
              </button>
              <div className="min-w-0">
                <p className="truncate text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--fd-subtle)]">
                  Wanky Technologies
                </p>
                <h1 className="truncate text-base font-semibold text-[var(--fd-text)] sm:text-lg">
                  {title}
                </h1>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <Sun aria-hidden="true" className="hidden text-[var(--fd-muted)] sm:block" size={16} />
              <label className="sr-only" htmlFor="founder-theme">
                Appearance preference
              </label>
              <select
                id="founder-theme"
                aria-label="Appearance preference"
                value={theme}
                onChange={(event) => chooseTheme(event.target.value)}
                className="h-10 rounded-lg border border-[var(--fd-border)] bg-[var(--fd-control)] px-2 text-xs text-[var(--fd-text)] sm:px-3 sm:text-sm"
              >
                <option value="system">System</option>
                <option value="light">Light</option>
                <option value="dark">Dark</option>
              </select>
              <Moon aria-hidden="true" className="hidden text-[var(--fd-muted)] sm:block" size={16} />
              <button
                type="button"
                aria-label={loggingOut ? "Signing out of Founder Dashboard" : "Sign out of Founder Dashboard"}
                onClick={() => void signOut()}
                disabled={loggingOut}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-[var(--fd-border)] px-3 text-xs font-medium text-[var(--fd-text)] hover:bg-[var(--fd-surface-muted)] disabled:opacity-60 sm:text-sm"
              >
                <LogOut aria-hidden="true" size={16} />
                <span className="hidden sm:inline">{loggingOut ? "Signing out…" : "Sign out"}</span>
              </button>
            </div>
          </div>
          {mobileNavigationOpen && (
            <nav
              id="founder-mobile-navigation"
              aria-label="Founder dashboard"
              className="space-y-5 border-t border-[var(--fd-border)] bg-[var(--fd-surface)] px-4 py-5 lg:hidden"
            >
              {renderNavigation()}
            </nav>
          )}
        </header>
        {logoutError && (
          <p
            role="alert"
            className="mx-4 mt-4 rounded-lg border p-3 text-sm sm:mx-7"
            style={{
              backgroundColor: "var(--fd-danger-surface)",
              borderColor: "var(--fd-danger-border)",
              color: "var(--fd-danger)",
            }}
          >
            {logoutError}
          </p>
        )}
        <div className="mx-auto max-w-[1600px] px-4 py-6 sm:px-7 sm:py-8">{children}</div>
      </main>
    </div>
  );
}
