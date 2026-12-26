import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Wanky Technologies, a Nigerian technology company building software and digital platforms for global markets.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main className="bg-white text-zinc-950">
      <section className="border-b border-zinc-100">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500">About Wanky Technologies</p>
          <h1 className="mt-5 max-w-5xl text-5xl font-semibold leading-[0.98] tracking-[-0.05em] sm:text-7xl">
            Nigerian engineering. <span className="text-zinc-400">Global standards.</span>
          </h1>
          <p className="mt-8 max-w-3xl text-lg leading-8 text-zinc-600">
            Wanky Technologies Ltd is a Nigerian technology company creating software, digital platforms and practical technology capabilities for global markets.
            We are services-first, building trust through clear thinking, careful implementation and honest communication.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:py-28 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500">Who we are</p>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">A company shaped by useful work.</h2>
        </div>
        <div className="space-y-6 text-base leading-8 text-zinc-600">
          <p>
            Wanky began in Uyo, Nigeria, with an engineering-led belief that useful technology should be understandable, dependable and responsive to the people who rely on it.
            Our location informs our perspective; it does not limit the standards or markets we work toward.
          </p>
          <p>
            Our mission is to turn clearly defined problems into dependable software and technology capabilities. We focus on understanding real workflows,
            choosing practical solutions and communicating readiness accurately.
          </p>
          <p>
            Our long-term vision is a connected ecosystem of useful products and services. That ecosystem remains a direction, not a claim that every
            initiative is integrated or available today. The commercial foundation is the work we can discuss and deliver now.
          </p>
        </div>
      </section>

      <section className="bg-zinc-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--wanky-mint)]">How we operate</p>
          <div className="mt-8 grid gap-px overflow-hidden rounded-[2rem] border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Understand", "Start with the people, problem and constraints."],
              ["Focus", "Finish meaningful work before expanding scope."],
              ["Be honest", "Distinguish delivery capability from future direction."],
              ["Improve", "Use evidence, feedback and verification."],
            ].map(([title, copy]) => (
              <div key={title} className="bg-zinc-950 p-7 sm:p-8">
                <h2 className="text-lg font-semibold">{title}</h2>
                <p className="mt-3 text-sm leading-7 text-zinc-400">{copy}</p>
              </div>
            ))}
          </div>
          <Link href="/principles" className="mt-9 inline-flex items-center gap-2 text-sm font-semibold text-white">
            Read our engineering principles <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 sm:py-28">
        <div className="rounded-[2rem] border border-zinc-200 bg-[#f7f7f6] p-8 sm:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500">Products and the company</p>
          <h2 className="mt-5 max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">A product ecosystem, presented honestly.</h2>
          <p className="mt-6 max-w-3xl leading-8 text-zinc-600">
            ERS, Wanky Cloud, Wanky AI, Wanky Classroom and Wanky Protect express areas of product exploration and engineering direction.
            Some are in development and others remain planned concepts. We describe each by its current status rather than presenting future capability as operational.
          </p>
          <Link href="/platform" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold">
            Explore the product ecosystem <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </main>
  );
}
