"use client";

import { useState, useMemo } from "react";
import { sampleFlows, type DemoFlow } from "../data";

/* ──────────────────────────────────────────────
   Status badge config
   ────────────────────────────────────────────── */

const statusBadge: Record<DemoFlow["status"], { label: string; cls: string; dotCls: string }> = {
  active: { label: "Active", cls: "bg-success/20 text-success", dotCls: "bg-success" },
  draft: { label: "Draft", cls: "bg-warning/20 text-warning", dotCls: "bg-warning" },
  archived: { label: "Archived", cls: "bg-text-tertiary/20 text-text-tertiary", dotCls: "bg-text-tertiary" },
};

/* ──────────────────────────────────────────────
   Filter tab type
   ────────────────────────────────────────────── */

type FilterTab = "all" | "active" | "draft" | "archived";

const filterTabs: { key: FilterTab; label: string }[] = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "draft", label: "Draft" },
  { key: "archived", label: "Archived" },
];

/* ──────────────────────────────────────────────
   Page Component
   ────────────────────────────────────────────── */

export default function FlowsPage() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>("all");
  const [searchQuery, setSearchQuery] = useState("");

  /* Stats */
  const stats = useMemo(() => {
    const totalFlows = sampleFlows.length;
    const activeFlows = sampleFlows.filter((f) => f.status === "active").length;
    const totalSteps = sampleFlows.reduce((sum, f) => sum + f.steps, 0);
    return { totalFlows, activeFlows, totalSteps };
  }, []);

  /* Filtered flows */
  const filteredFlows = useMemo(() => {
    let flows = sampleFlows;

    if (activeFilter !== "all") {
      flows = flows.filter((f) => f.status === activeFilter);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      flows = flows.filter(
        (f) =>
          f.name.toLowerCase().includes(q) ||
          f.product.toLowerCase().includes(q) ||
          f.persona.toLowerCase().includes(q) ||
          f.description.toLowerCase().includes(q)
      );
    }

    return flows;
  }, [activeFilter, searchQuery]);

  /* Tab counts */
  const tabCounts = useMemo(() => {
    return {
      all: sampleFlows.length,
      active: sampleFlows.filter((f) => f.status === "active").length,
      draft: sampleFlows.filter((f) => f.status === "draft").length,
      archived: sampleFlows.filter((f) => f.status === "archived").length,
    };
  }, []);

  return (
    <div className="relative min-h-screen">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-sky-900/20 blur-[120px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 py-12">
        {/* ── Header ──────────────────────────── */}
        <div className="mb-10">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-2">
            <div>
              <h1 className="text-4xl font-bold text-text-primary tracking-tight">
                My Flows
              </h1>
              <p className="mt-2 text-text-secondary text-lg">
                Manage and preview all your guided demo flows in one place.
              </p>
            </div>
            <button className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-semibold text-sm transition-all duration-200 shadow-lg shadow-sky-600/25 hover:shadow-sky-500/40">
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4.5v15m7.5-7.5h-15"
                />
              </svg>
              New Flow
            </button>
          </div>
        </div>

        {/* ── Stats Bar ───────────────────────── */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          {[
            {
              label: "Total Flows",
              value: stats.totalFlows,
              accent: "text-sky-400",
              icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25a2.25 2.25 0 01-2.25-2.25v-2.25z" />
                </svg>
              ),
            },
            {
              label: "Active Flows",
              value: stats.activeFlows,
              accent: "text-success",
              icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5.636 5.636a9 9 0 1012.728 0M12 3v9" />
                </svg>
              ),
            },
            {
              label: "Total Steps",
              value: stats.totalSteps,
              accent: "text-sky-400",
              icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              ),
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="glass rounded-xl p-5 flex items-center gap-4"
            >
              <div className="w-10 h-10 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400">
                {stat.icon}
              </div>
              <div>
                <span className={`text-2xl font-bold ${stat.accent}`}>
                  {stat.value}
                </span>
                <p className="text-xs text-text-tertiary mt-0.5">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Search + Filter Tabs ────────────── */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <svg
              className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search flows by name, product, or persona..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-bg-surface border border-border-default text-text-primary text-sm placeholder-text-tertiary focus:outline-none focus:border-sky-500 transition-colors"
            />
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-bg-surface border border-border-default">
            {filterTabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveFilter(tab.key)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeFilter === tab.key
                    ? "bg-sky-600 text-white shadow-md shadow-sky-600/20"
                    : "text-text-secondary hover:text-text-primary hover:bg-white/5"
                }`}
              >
                {tab.label}
                <span
                  className={`ml-1.5 text-xs ${
                    activeFilter === tab.key
                      ? "text-sky-200"
                      : "text-text-tertiary"
                  }`}
                >
                  {tabCounts[tab.key]}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* ── Flow Cards Grid ─────────────────── */}
        {filteredFlows.length === 0 ? (
          <div className="glass rounded-2xl p-16 text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-sky-500/10 border border-sky-500/20 flex items-center justify-center">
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
                  d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">
              No flows found
            </h3>
            <p className="text-sm text-text-secondary">
              Try adjusting your search or filter to find what you are looking for.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredFlows.map((flow, index) => (
              <FlowCard key={flow.id} flow={flow} index={index} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────
   Flow Card Component
   ────────────────────────────────────────────── */

function FlowCard({ flow, index }: { flow: DemoFlow; index: number }) {
  const badge = statusBadge[flow.status];

  return (
    <div
      className="glass glass-hover card-shine rounded-2xl p-6 flex flex-col transition-all duration-300 animate-fade-in-up"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Header row */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-text-primary truncate">
            {flow.name}
          </h3>
          <p className="text-sm text-text-tertiary mt-0.5">{flow.product}</p>
        </div>
        <span
          className={`shrink-0 ml-3 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${badge.cls}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${badge.dotCls}`} />
          {badge.label}
        </span>
      </div>

      {/* Persona badge */}
      <span className="inline-block self-start px-2.5 py-0.5 rounded-full text-xs font-medium bg-sky-500/15 text-sky-400 mb-3">
        {flow.persona}
      </span>

      {/* Description */}
      <p className="text-sm text-text-secondary leading-relaxed line-clamp-2 mb-5">
        {flow.description}
      </p>

      {/* Steps indicator */}
      <div className="flex items-center gap-2 mb-5">
        <div className="flex items-center gap-1">
          {Array.from({ length: Math.min(flow.steps, 8) }).map((_, i) => (
            <span
              key={i}
              className={`w-2 h-2 rounded-full ${
                i < flow.steps
                  ? "bg-sky-500/60"
                  : "bg-border-default"
              }`}
            />
          ))}
          {flow.steps > 8 && (
            <span className="text-xs text-text-tertiary ml-1">
              +{flow.steps - 8}
            </span>
          )}
        </div>
        <span className="text-xs text-text-tertiary">
          {flow.steps} {flow.steps === 1 ? "step" : "steps"}
        </span>
      </div>

      {/* Spacer to push footer down */}
      <div className="flex-1" />

      {/* Footer: date + actions */}
      <div className="pt-4 border-t border-border-subtle">
        <div className="flex items-center justify-between">
          <span className="text-xs text-text-tertiary">
            Edited{" "}
            {new Date(flow.lastEdited).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
          <div className="flex items-center gap-2">
            <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-text-secondary border border-border-default hover:border-sky-500/50 hover:text-sky-400 transition-all duration-200">
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              Preview
            </button>
            <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-sky-600/20 text-sky-400 hover:bg-sky-600/30 transition-all duration-200">
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487z"
                />
              </svg>
              Edit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
