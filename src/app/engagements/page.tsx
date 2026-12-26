import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Blocks, BriefcaseBusiness, MessageSquareText } from "lucide-react";

export const metadata: Metadata = {
  title: "Engagements",
  description:
    "Explore how Wanky Technologies engages on discovery, product development and infrastructure planning.",
  alternates: { canonical: "/engagements" },
};

const engagements = [
  {
    number: "01",
    title: "Product discovery",
    description: "Clarify the problem, users, constraints and smallest useful scope before committing to development.",
    points: ["Problem and workflow review", "Requirements and priority alignment", "Technical and delivery considerations"],
    icon: MessageSquareText,
  },
  {
    number: "02",
    title: "Product development",
    description: "Define and implement a scoped application, platform or integration with clear technical ownership.",
    points: ["Requirements and architecture", "Scoped delivery milestones", "Release and handover planning"],
    icon: Blocks,
  },
  {
    number: "03",
    title: "Infrastructure planning",
    description: "Assess deployment, migration and operational needs before selecting an appropriate approach.",
    points: ["Current architecture review", "Infrastructure requirements", "Cost, risk and trade-off discussion"],
    icon: BriefcaseBusiness,
  },
];

export default function EngagementsPage() {
  return (
    <main className="bg-white text-zinc-950">
      <section className="border-b border-zinc-100">
        <div className="mx-auto max-w-6xl px-6 py-24 text-center sm:py-32">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500">Engagements</p>
          <h1 className="mx-auto mt-6 max-w-4xl text-5xl font-semibold leading-tight tracking-[-0.05em] sm:text-7xl">
            Clear scope. <span className="text-zinc-400">Thoughtful execution.</span>
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-zinc-600">
            Project terms depend on the problem, constraints and expected outcome. We agree on scope and commercial terms before work begins.
          </p>
          <Link href="/contact?product=software-services&goal=Discuss%20a%20project%20or%20service" className="mt-10 inline-flex items-center gap-3 rounded-full bg-zinc-950 px-7 py-4 text-sm font-semibold text-white hover:bg-zinc-700">
            Discuss a project <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">Start with the problem, not a package.</h2>
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {engagements.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.number} className="rounded-[2rem] border border-zinc-200 p-7 sm:p-8">
                <div className="flex items-center justify-between">
                  <div className="rounded-2xl bg-zinc-50 p-3"><Icon size={22} /></div>
                  <span className="font-mono text-xs text-zinc-400">{item.number}</span>
                </div>
                <h3 className="mt-7 text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 leading-7 text-zinc-600">{item.description}</p>
                <ul className="mt-7 space-y-3 border-t border-zinc-100 pt-6">
                  {item.points.map((point) => <li key={point} className="text-sm text-zinc-600">• {point}</li>)}
                </ul>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
