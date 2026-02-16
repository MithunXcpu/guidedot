"use client";

import { useState, useMemo } from "react";
import {
  sampleFlows,
  sampleEnablementDocs,
  docTypeBadge,
  type DemoFlow,
  type EnablementDoc,
} from "./data";

/* ──────────────────────────────────────────────
   Stats helpers
   ────────────────────────────────────────────── */

function useStats() {
  return useMemo(() => {
    const totalFlows = sampleFlows.length;
    const activeFlows = sampleFlows.filter((f) => f.status === "active").length;
    const totalSteps = sampleFlows.reduce((sum, f) => sum + f.steps, 0);
    const totalDocs = sampleEnablementDocs.length;
    return { totalFlows, activeFlows, totalSteps, totalDocs };
  }, []);
}

/* ──────────────────────────────────────────────
   Status badge color map
   ────────────────────────────────────────────── */

const statusBadge: Record<DemoFlow["status"], { label: string; cls: string }> =
  {
    active: { label: "Active", cls: "bg-success/20 text-success" },
    draft: { label: "Draft", cls: "bg-warning/20 text-warning" },
    archived: {
      label: "Archived",
      cls: "bg-text-tertiary/20 text-text-tertiary",
    },
  };

/* ──────────────────────────────────────────────
   How-It-Works step data
   ────────────────────────────────────────────── */

const howItWorks = [
  {
    step: 1,
    title: "Upload Enablement Docs",
    description:
      "Import talk tracks, battle cards, objection handling guides, and playbooks.",
    icon: (
      <svg
        className="w-7 h-7 text-sky-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
        />
      </svg>
    ),
  },
  {
    step: 2,
    title: "AI Generates Demo Flows",
    description:
      "GuideDot reads your content and creates step-by-step flows with positioned dots and talk tracks.",
    icon: (
      <svg
        className="w-7 h-7 text-sky-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z"
        />
      </svg>
    ),
  },
  {
    step: 3,
    title: "Dots Overlay Your Product",
    description:
      "Invisible pulsing dots appear on top of your live product. Only the SE can see them.",
    icon: (
      <svg
        className="w-7 h-7 text-sky-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M7.5 3.75H6A2.25 2.25 0 003.75 6v1.5M16.5 3.75H18A2.25 2.25 0 0120.25 6v1.5m0 9V18A2.25 2.25 0 0118 20.25h-1.5m-9 0H6A2.25 2.25 0 013.75 18v-1.5M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
  },
  {
    step: 4,
    title: "SEs Deliver Perfect Demos",
    description:
      "Every click, every talk track, every transition is guided. No missed steps, no rambling.",
    icon: (
      <svg
        className="w-7 h-7 text-sky-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.745 3.745 0 011.043 3.296A3.745 3.745 0 0121 12z"
        />
      </svg>
    ),
  },
];

/* ──────────────────────────────────────────────
   Page Component
   ────────────────────────────────────────────── */

export default function Home() {
  const stats = useStats();
  const [expandedFlow, setExpandedFlow] = useState<string | null>(null);
  const [activeDot, setActiveDot] = useState<string | null>(null);

  const previewFlow = sampleFlows[0];

  return (
    <div className="relative">
      {/* ── Hero ─────────────────────────────── */}
      <section className="relative px-6 pt-20 pb-28 overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-sky-900/30 blur-[120px] pointer-events-none" />

        <div className="relative mx-auto max-w-4xl text-center animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 mb-8">
            <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse-dot" />
            <span className="text-sm text-sky-400 font-medium">
              AI-Powered Demo Overlay for Sales Engineers
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-tight gradient-text pb-2">
            Never Miss a Click in a Live Demo
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed">
            Invisible AI-guided dots overlay your product during live demos. SEs
            always know exactly where to click and what to say.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="px-8 py-3.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-semibold transition-all duration-200 shadow-lg shadow-sky-600/25 hover:shadow-sky-500/40">
              Start Building Flows
            </button>
            <button className="px-8 py-3.5 rounded-xl border border-border-default hover:border-sky-500/50 text-text-secondary hover:text-text-primary font-semibold transition-all duration-200">
              Watch Demo
            </button>
          </div>
        </div>
      </section>

      {/* ── Stats Bar ────────────────────────── */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-5xl glass rounded-2xl p-1">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: "Total Flows",
                value: stats.totalFlows,
                accent: "text-sky-400",
              },
              {
                label: "Active Flows",
                value: stats.activeFlows,
                accent: "text-success",
              },
              {
                label: "Demo Steps Built",
                value: stats.totalSteps,
                accent: "text-sky-400",
              },
              {
                label: "Enablement Docs",
                value: stats.totalDocs,
                accent: "text-info",
              },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className={`flex flex-col items-center py-6 px-4 ${
                  i < 3
                    ? "border-r border-border-subtle max-lg:last:border-r-0 max-lg:nth-2:border-r-0"
                    : ""
                }`}
              >
                <span className={`text-3xl font-bold ${stat.accent}`}>
                  {stat.value}
                </span>
                <span className="text-sm text-text-tertiary mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Demo Flows ───────────────────────── */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-text-primary">
              Demo Flows
            </h2>
            <p className="mt-3 text-text-secondary">
              Pre-built guided flows for every persona and product
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sampleFlows.map((flow) => {
              const isExpanded = expandedFlow === flow.id;
              const badge = statusBadge[flow.status];

              return (
                <div
                  key={flow.id}
                  className="glass glass-hover card-shine rounded-2xl p-6 cursor-pointer transition-all duration-300"
                  onClick={() =>
                    setExpandedFlow(isExpanded ? null : flow.id)
                  }
                >
                  {/* Header row */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-text-primary truncate">
                        {flow.name}
                      </h3>
                      <p className="text-sm text-text-tertiary mt-0.5">
                        {flow.product}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 ml-3 px-2.5 py-0.5 rounded-full text-xs font-medium ${badge.cls}`}
                    >
                      {badge.label}
                    </span>
                  </div>

                  {/* Persona badge */}
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium bg-sky-500/15 text-sky-400 mb-3">
                    {flow.persona}
                  </span>

                  {/* Description */}
                  <p className="text-sm text-text-secondary leading-relaxed line-clamp-2 mb-4">
                    {flow.description}
                  </p>

                  {/* Meta row */}
                  <div className="flex items-center justify-between text-xs text-text-tertiary">
                    <span>{flow.steps} steps</span>
                    <span>
                      Edited{" "}
                      {new Date(flow.lastEdited).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>

                  {/* Expanded dots preview */}
                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-border-subtle animate-fade-in-up">
                      <p className="text-xs text-text-tertiary mb-2 font-medium uppercase tracking-wider">
                        Dot Preview
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {flow.dots.map((dot) => (
                          <div
                            key={dot.id}
                            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sky-500/10 border border-sky-500/20"
                          >
                            <span className="w-2 h-2 rounded-full bg-sky-500" />
                            <span className="text-xs text-sky-400">
                              {dot.order}. {dot.targetName}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Interactive Demo Preview ─────────── */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-text-primary">
              Interactive Preview
            </h2>
            <p className="mt-3 text-text-secondary">
              Click any dot to see its talk track &mdash; {previewFlow.name}
            </p>
          </div>

          <div className="glass rounded-2xl p-6">
            {/* Mock screen */}
            <div className="relative w-full aspect-video rounded-xl bg-bg-primary border border-border-default overflow-hidden">
              {/* Fake UI chrome */}
              <div className="absolute top-0 inset-x-0 h-8 bg-bg-elevated border-b border-border-subtle flex items-center px-4 gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-text-tertiary/30" />
                <span className="w-2.5 h-2.5 rounded-full bg-text-tertiary/30" />
                <span className="w-2.5 h-2.5 rounded-full bg-text-tertiary/30" />
                <span className="ml-4 text-xs text-text-tertiary font-mono">
                  app.yourproduct.com/dashboard
                </span>
              </div>

              {/* Fake sidebar */}
              <div className="absolute left-0 top-8 bottom-0 w-[12%] bg-bg-surface border-r border-border-subtle" />

              {/* Fake content blocks */}
              <div className="absolute left-[15%] top-12 right-4 bottom-4 flex flex-col gap-3 p-4">
                <div className="h-4 w-1/3 rounded bg-border-subtle" />
                <div className="flex gap-3 flex-1">
                  <div className="flex-1 rounded-lg bg-bg-elevated border border-border-subtle" />
                  <div className="flex-1 rounded-lg bg-bg-elevated border border-border-subtle" />
                </div>
                <div className="h-32 rounded-lg bg-bg-elevated border border-border-subtle" />
              </div>

              {/* Dots */}
              {previewFlow.dots.map((dot) => (
                <button
                  key={dot.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveDot(activeDot === dot.id ? null : dot.id);
                  }}
                  className="absolute z-10 group"
                  style={{
                    left: `${dot.x}%`,
                    top: `${dot.y}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  {/* Outer glow */}
                  <span className="absolute inset-0 -m-2 rounded-full bg-sky-500/20 animate-pulse-dot" />
                  {/* Dot */}
                  <span className="relative block w-4 h-4 rounded-full bg-sky-500 dot-glow border-2 border-sky-400 transition-transform group-hover:scale-125">
                    <span className="absolute inset-0 flex items-center justify-center text-[8px] font-bold text-white leading-none">
                      {dot.order}
                    </span>
                  </span>

                  {/* Tooltip */}
                  {activeDot === dot.id && (
                    <div
                      className="absolute z-20 w-72 glass rounded-xl p-4 text-left animate-fade-in-up"
                      style={{
                        top: "calc(100% + 12px)",
                        left: "50%",
                        transform: "translateX(-50%)",
                      }}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className="w-5 h-5 rounded-full bg-sky-500 flex items-center justify-center text-[10px] font-bold text-white">
                          {dot.order}
                        </span>
                        <span className="text-sm font-semibold text-text-primary">
                          {dot.targetName}
                        </span>
                      </div>
                      <p className="text-xs text-text-secondary leading-relaxed mb-3">
                        {dot.talkTrack}
                      </p>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-text-tertiary">
                          {dot.expectedOutcome}
                        </span>
                        <span className="text-sky-400 font-medium">
                          {dot.nextStep}
                        </span>
                      </div>
                    </div>
                  )}
                </button>
              ))}
            </div>

            {/* Legend */}
            <div className="mt-4 flex items-center justify-center gap-6 text-xs text-text-tertiary">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-500 animate-pulse-dot" />
                Guided Dot
              </span>
              <span>{previewFlow.dots.length} dots in this flow</span>
              <span>Click a dot for its talk track</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Enablement Hub ───────────────────── */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-text-primary">
              Enablement Hub
            </h2>
            <p className="mt-3 text-text-secondary">
              Upload docs, generate flows automatically
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sampleEnablementDocs.map((doc) => {
              const badge = docTypeBadge[doc.type];
              return (
                <div
                  key={doc.id}
                  className="glass glass-hover card-shine rounded-2xl p-6 transition-all duration-300"
                >
                  {/* Type badge */}
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium mb-4 ${badge.color}`}
                  >
                    {badge.label}
                  </span>

                  <h3 className="text-base font-semibold text-text-primary mb-2 truncate">
                    {doc.title}
                  </h3>

                  <div className="flex items-center gap-4 text-xs text-text-tertiary mb-4">
                    <span>
                      {new Date(doc.dateUploaded).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                    <span>{doc.size}</span>
                  </div>

                  <div className="flex items-center gap-2 pt-3 border-t border-border-subtle">
                    <svg
                      className="w-4 h-4 text-sky-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"
                      />
                    </svg>
                    <span className="text-sm text-sky-400 font-medium">
                      {doc.flowsGenerated} flows generated
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── How It Works ─────────────────────── */}
      <section className="px-6 pb-28">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-text-primary">
              How It Works
            </h2>
            <p className="mt-3 text-text-secondary">
              From enablement content to perfect demos in 4 steps
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {howItWorks.map((item) => (
              <div key={item.step} className="relative text-center group">
                {/* Connector line (not on last) */}
                {item.step < 4 && (
                  <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-px bg-border-default" />
                )}

                {/* Icon container */}
                <div className="mx-auto w-20 h-20 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center mb-5 group-hover:bg-sky-500/20 transition-colors">
                  {item.icon}
                </div>

                {/* Step number */}
                <span className="inline-block text-xs font-bold text-sky-400 bg-sky-500/10 px-2.5 py-0.5 rounded-full mb-3">
                  Step {item.step}
                </span>

                <h3 className="text-base font-semibold text-text-primary mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ───────────────────────── */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-3xl glass rounded-2xl p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-sky-900/20 blur-[80px] pointer-events-none" />
          <div className="relative">
            <h2 className="text-3xl font-bold text-text-primary mb-4">
              Ready to transform your demos?
            </h2>
            <p className="text-text-secondary mb-8 max-w-lg mx-auto">
              Stop winging it. Start guiding every click, every word, every
              transition with AI-powered precision.
            </p>
            <button className="px-8 py-3.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-semibold transition-all duration-200 shadow-lg shadow-sky-600/25 hover:shadow-sky-500/40">
              Get Started Free
            </button>
          </div>
        </div>
      </section>

      {/* Get in Touch */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="glass rounded-2xl p-8 max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-text-primary mb-2 text-center">Get in Touch</h2>
          <p className="text-text-secondary text-center mb-8">Have a question or want to work together?</p>
          <form action="https://formspree.io/f/xnjbjvng" method="POST" className="space-y-4">
            <input type="hidden" name="_subject" value="New message from GuideDot" />
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-text-secondary mb-1">Name</label>
              <input type="text" name="name" id="name" required className="w-full px-4 py-2.5 bg-bg-primary border border-border-default rounded-lg text-text-primary placeholder-text-tertiary focus:outline-none focus:border-sky-500 transition-colors" placeholder="Your name" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-text-secondary mb-1">Email</label>
              <input type="email" name="email" id="email" required className="w-full px-4 py-2.5 bg-bg-primary border border-border-default rounded-lg text-text-primary placeholder-text-tertiary focus:outline-none focus:border-sky-500 transition-colors" placeholder="you@example.com" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-text-secondary mb-1">Message</label>
              <textarea name="message" id="message" required rows={4} className="w-full px-4 py-2.5 bg-bg-primary border border-border-default rounded-lg text-text-primary placeholder-text-tertiary focus:outline-none focus:border-sky-500 transition-colors resize-none" placeholder="Your message..." />
            </div>
            <button type="submit" className="w-full px-6 py-3 bg-sky-500 hover:bg-sky-600 rounded-lg text-white font-semibold transition-colors">Send Message</button>
          </form>
        </div>
      </section>
    </div>
  );
}
