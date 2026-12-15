"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Cloud,
  GraduationCap,
  Package,
} from "lucide-react";

const stories = [
  {
    name: "ERS",
    category: "Logistics · In development",
    title: "Making everyday errands easier to coordinate.",
    problem:
      "Getting an errand done can involve a requester, a runner, communication and a clear handoff—all working together.",
    direction:
      "ERS is being developed as a logistics marketplace for coordinating errands between requesters and runners. Its product design brings the errand lifecycle into one place, while release validation continues.",
    href: "/platform",
    icon: Package,
    accent: "bg-[var(--wanky-pink)]",
  },
  {
    name: "Wanky Classroom",
    category: "Learning · Early-stage concept",
    title: "Giving learning activities a clearer structure.",
    problem:
      "Subjects, lessons, assignments and assessments each play a part in learning, but can be difficult to organize as a whole.",
    direction:
      "The early-stage concept is to bring these activities into a coherent digital classroom. The direction is still being shaped around educator and institutional needs.",
    href: "/classroom",
    icon: GraduationCap,
    accent: "bg-[var(--wanky-sky-blue)]",
  },
  {
    name: "Wanky Cloud",
    category: "Infrastructure · Under development",
    title: "Starting infrastructure work from real workloads.",
    problem:
      "Software products need dependable foundations for deployment, data and ongoing operations as they evolve.",
    direction:
      "Wanky Cloud is a planned managed-infrastructure offering. We are exploring its scope through practical needs from Wanky products, beginning with ERS.",
    href: "/systems",
    icon: Cloud,
    accent: "bg-[var(--wanky-mint)]",
  },
];

export default function StartupStoriesCarousel() {
  const [activeStory, setActiveStory] = useState(0);
  const story = stories[activeStory];
  const Icon = story.icon;

  function showPreviousStory() {
    setActiveStory((current) => (current - 1 + stories.length) % stories.length);
  }

  function showNextStory() {
    setActiveStory((current) => (current + 1) % stories.length);
  }

  return (
    <section
      aria-labelledby="product-stories-heading"
      className="overflow-hidden border-y border-zinc-200 bg-[#f7f7f6]"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 sm:py-28">
        <div className="flex flex-col justify-between gap-7 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
              Product stories
            </p>
            <h2
              id="product-stories-heading"
              className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl"
            >
              The work behind the products.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-zinc-600 sm:text-base">
              Real development journeys from our own ecosystem—what each
              product is trying to solve and where the work stands.
            </p>
          </div>

          <div
            className="flex items-center gap-2"
            role="group"
            aria-label="Story controls"
          >
            <button
              type="button"
              onClick={showPreviousStory}
              aria-label="Show previous product story"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-300 text-zinc-800 transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-800"
            >
              <ArrowLeft aria-hidden="true" size={17} />
            </button>
            <button
              type="button"
              onClick={showNextStory}
              aria-label="Show next product story"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-300 text-zinc-800 transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-800"
            >
              <ArrowRight aria-hidden="true" size={17} />
            </button>
          </div>
        </div>

        <article
          aria-live="polite"
          aria-atomic="true"
          className="mt-10 grid overflow-hidden rounded-[1.5rem] border border-zinc-200 bg-white lg:grid-cols-[0.8fr_1.2fr]"
        >
          <div className="flex min-h-[270px] flex-col justify-between bg-[var(--wanky-near-black)] p-7 text-white sm:p-10">
            <div className="flex items-start justify-between gap-4">
              <div className={`rounded-2xl p-4 ${story.accent}`}>
                <Icon aria-hidden="true" size={25} strokeWidth={1.7} />
              </div>
              <span className="font-mono text-xs text-zinc-400">
                {String(activeStory + 1).padStart(2, "0")} /{" "}
                {String(stories.length).padStart(2, "0")}
              </span>
            </div>
            <div className="mt-12">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
                {story.category}
              </p>
              <h3 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                {story.name}
              </h3>
            </div>
          </div>

          <div className="p-7 sm:p-10">
            <h4 className="max-w-xl text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
              {story.title}
            </h4>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                  The problem
                </p>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  {story.problem}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                  The direction
                </p>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  {story.direction}
                </p>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-100 pt-5">
              <Link
                href={story.href}
                className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-zinc-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-800"
              >
                Read the product overview
                <ArrowRight aria-hidden="true" size={15} />
              </Link>
              <div
                className="flex items-center gap-1"
                role="group"
                aria-label="Choose a story"
              >
                {stories.map((item, index) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setActiveStory(index)}
                    aria-label={`Show ${item.name} story`}
                    aria-pressed={activeStory === index}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-zinc-800"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-2.5 rounded-full transition-all ${
                        activeStory === index
                          ? "w-7 bg-zinc-900"
                          : "w-2.5 bg-zinc-300 hover:bg-zinc-500"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
