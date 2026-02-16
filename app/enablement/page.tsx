"use client";

import { useState, useMemo } from "react";
import { sampleEnablementDocs, docTypeBadge, type EnablementDoc } from "../data";

/* ──────────────────────────────────────────────
   Filter tabs
   ────────────────────────────────────────────── */

const filterTabs: { label: string; value: EnablementDoc["type"] | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Talk Tracks", value: "talk-track" },
  { label: "Objection Handling", value: "objection-handling" },
  { label: "Battle Cards", value: "battle-card" },
  { label: "Release Notes", value: "release-notes" },
  { label: "Playbooks", value: "playbook" },
];

/* ──────────────────────────────────────────────
   Page Component
   ────────────────────────────────────────────── */

export default function EnablementPage() {
  const [activeFilter, setActiveFilter] = useState<EnablementDoc["type"] | "all">("all");

  const filteredDocs = useMemo(() => {
    if (activeFilter === "all") return sampleEnablementDocs;
    return sampleEnablementDocs.filter((doc) => doc.type === activeFilter);
  }, [activeFilter]);

  const stats = useMemo(() => {
    const totalDocs = sampleEnablementDocs.length;
    const totalFlows = sampleEnablementDocs.reduce((sum, doc) => sum + doc.flowsGenerated, 0);
    const uniqueTypes = new Set(sampleEnablementDocs.map((doc) => doc.type)).size;
    return { totalDocs, totalFlows, uniqueTypes };
  }, []);

  return (
    <div className="relative min-h-screen">
      {/* ── Background glow ──────────────────── */}
      <div className="absolute top-32 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-sky-900/20 blur-[120px] pointer-events-none" />

      {/* ── Header ───────────────────────────── */}
      <section className="relative px-6 pt-16 pb-10">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <div className="animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 mb-5">
                <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse-dot" />
                <span className="text-sm text-sky-400 font-medium">
                  Enablement Hub
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-text-primary gradient-text pb-1">
                Enablement Hub
              </h1>
              <p className="mt-3 text-lg text-text-secondary max-w-xl">
                Upload talk tracks, battle cards, and playbooks. GuideDot turns your enablement content into guided demo flows automatically.
              </p>
            </div>

            {/* Upload button */}
            <div className="animate-fade-in-up shrink-0">
              <button className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-semibold transition-all duration-200 shadow-lg shadow-sky-600/25 hover:shadow-sky-500/40">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
                  />
                </svg>
                Upload Document
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Bar ────────────────────────── */}
      <section className="px-6 pb-10">
        <div className="mx-auto max-w-7xl">
          <div className="glass rounded-2xl p-1">
            <div className="grid grid-cols-3">
              {[
                {
                  label: "Total Documents",
                  value: stats.totalDocs,
                  accent: "text-sky-400",
                  icon: (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                    </svg>
                  ),
                },
                {
                  label: "Flows Generated",
                  value: stats.totalFlows,
                  accent: "text-success",
                  icon: (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                    </svg>
                  ),
                },
                {
                  label: "Document Types",
                  value: stats.uniqueTypes,
                  accent: "text-info",
                  icon: (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" />
                    </svg>
                  ),
                },
              ].map((stat, i) => (
                <div
                  key={stat.label}
                  className={`flex flex-col items-center py-6 px-4 ${
                    i < 2 ? "border-r border-border-subtle" : ""
                  }`}
                >
                  <div className={`flex items-center gap-2 mb-1 ${stat.accent}`}>
                    {stat.icon}
                    <span className="text-3xl font-bold">{stat.value}</span>
                  </div>
                  <span className="text-sm text-text-tertiary">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Filter Tabs ──────────────────────── */}
      <section className="px-6 pb-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.value;
              return (
                <button
                  key={tab.value}
                  onClick={() => setActiveFilter(tab.value)}
                  className={`shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-sky-500/15 text-sky-400 border border-sky-500/30"
                      : "text-text-secondary hover:text-text-primary hover:bg-white/5 border border-transparent"
                  }`}
                >
                  {tab.label}
                  {tab.value !== "all" && (
                    <span
                      className={`ml-2 text-xs ${
                        isActive ? "text-sky-400/70" : "text-text-tertiary"
                      }`}
                    >
                      {sampleEnablementDocs.filter((d) =>
                        d.type === tab.value
                      ).length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Document List ────────────────────── */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl">
          {/* Table header */}
          <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3 text-xs font-medium uppercase tracking-wider text-text-tertiary mb-2">
            <div className="col-span-4">Document</div>
            <div className="col-span-2">Type</div>
            <div className="col-span-2">Uploaded</div>
            <div className="col-span-1">Size</div>
            <div className="col-span-1">Flows</div>
            <div className="col-span-2 text-right">Actions</div>
          </div>

          {/* Document rows */}
          <div className="flex flex-col gap-3">
            {filteredDocs.map((doc) => {
              const badge = docTypeBadge[doc.type];
              return (
                <div
                  key={doc.id}
                  className="glass glass-hover card-shine rounded-xl transition-all duration-300"
                >
                  {/* Desktop layout */}
                  <div className="hidden md:grid grid-cols-12 gap-4 items-center px-6 py-4">
                    {/* Title */}
                    <div className="col-span-4 flex items-center gap-3 min-w-0">
                      <div className="shrink-0 w-10 h-10 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center">
                        <svg
                          className="w-5 h-5 text-sky-400"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={1.5}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                          />
                        </svg>
                      </div>
                      <span className="text-sm font-semibold text-text-primary truncate">
                        {doc.title}
                      </span>
                    </div>

                    {/* Type badge */}
                    <div className="col-span-2">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${badge.color}`}
                      >
                        {badge.label}
                      </span>
                    </div>

                    {/* Date */}
                    <div className="col-span-2 text-sm text-text-secondary">
                      {new Date(doc.dateUploaded).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </div>

                    {/* Size */}
                    <div className="col-span-1 text-sm text-text-secondary">
                      {doc.size}
                    </div>

                    {/* Flows */}
                    <div className="col-span-1">
                      <span className="inline-flex items-center gap-1 text-sm text-sky-400 font-medium">
                        <svg
                          className="w-3.5 h-3.5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"
                          />
                        </svg>
                        {doc.flowsGenerated}
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="col-span-2 flex items-center justify-end gap-2">
                      <button className="px-3.5 py-1.5 rounded-lg text-xs font-medium text-text-secondary hover:text-text-primary border border-border-default hover:border-sky-500/50 transition-all duration-200">
                        View
                      </button>
                      <button className="px-3.5 py-1.5 rounded-lg text-xs font-medium text-sky-400 hover:text-white bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/20 hover:border-sky-500/40 transition-all duration-200">
                        Generate Flow
                      </button>
                    </div>
                  </div>

                  {/* Mobile layout */}
                  <div className="md:hidden p-5">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="shrink-0 w-10 h-10 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center">
                          <svg
                            className="w-5 h-5 text-sky-400"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={1.5}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                            />
                          </svg>
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-sm font-semibold text-text-primary truncate">
                            {doc.title}
                          </h3>
                          <span
                            className={`inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-medium ${badge.color}`}
                          >
                            {badge.label}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-text-tertiary mb-4">
                      <span>
                        {new Date(doc.dateUploaded).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                      <span>{doc.size}</span>
                      <span className="flex items-center gap-1 text-sky-400">
                        <svg
                          className="w-3 h-3"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"
                          />
                        </svg>
                        {doc.flowsGenerated} flows
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button className="flex-1 py-2 rounded-lg text-xs font-medium text-text-secondary hover:text-text-primary border border-border-default hover:border-sky-500/50 transition-all duration-200 text-center">
                        View
                      </button>
                      <button className="flex-1 py-2 rounded-lg text-xs font-medium text-sky-400 hover:text-white bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/20 hover:border-sky-500/40 transition-all duration-200 text-center">
                        Generate Flow
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Empty state */}
          {filteredDocs.length === 0 && (
            <div className="glass rounded-2xl p-16 text-center">
              <div className="mx-auto w-16 h-16 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center mb-5">
                <svg
                  className="w-8 h-8 text-sky-400/50"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m6.75 12H9.75m3 0h-3m3 0V15m-3 3.75V15m6.75-3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                No documents found
              </h3>
              <p className="text-sm text-text-secondary max-w-sm mx-auto">
                No documents match this filter. Try selecting a different category or upload a new document.
              </p>
            </div>
          )}

          {/* Summary footer */}
          {filteredDocs.length > 0 && (
            <div className="mt-6 flex items-center justify-between px-2 text-xs text-text-tertiary">
              <span>
                Showing {filteredDocs.length} of {sampleEnablementDocs.length} documents
              </span>
              <span>
                {filteredDocs.reduce((sum, doc) => sum + doc.flowsGenerated, 0)} total flows generated
              </span>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
