"use client";

import { useState } from "react";
import { sampleFlows, type DemoFlow, type DemoDot } from "../data";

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
   Detail Panel Component
   ────────────────────────────────────────────── */

function DotDetailPanel({ dot }: { dot: DemoDot }) {
  return (
    <div className="glass rounded-2xl p-6 animate-fade-in-up">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <span className="w-8 h-8 rounded-full bg-sky-500 flex items-center justify-center text-sm font-bold text-white shrink-0">
          {dot.order}
        </span>
        <div>
          <h3 className="text-lg font-semibold text-text-primary">
            {dot.targetName}
          </h3>
          <p className="text-xs text-text-tertiary">
            Position: {dot.x}% x, {dot.y}% y
          </p>
        </div>
      </div>

      {/* Detail fields */}
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-text-tertiary uppercase tracking-wider mb-1.5">
            Talk Track
          </label>
          <p className="text-sm text-text-secondary leading-relaxed bg-bg-primary rounded-lg p-3 border border-border-default">
            {dot.talkTrack}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-text-tertiary uppercase tracking-wider mb-1.5">
              Expected Outcome
            </label>
            <p className="text-sm text-text-secondary leading-relaxed bg-bg-primary rounded-lg p-3 border border-border-default">
              {dot.expectedOutcome}
            </p>
          </div>
          <div>
            <label className="block text-xs font-medium text-text-tertiary uppercase tracking-wider mb-1.5">
              Next Step
            </label>
            <p className="text-sm text-text-secondary leading-relaxed bg-bg-primary rounded-lg p-3 border border-border-default">
              {dot.nextStep}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────
   Flow Builder Page
   ────────────────────────────────────────────── */

export default function BuilderPage() {
  const [selectedFlow, setSelectedFlow] = useState<DemoFlow>(sampleFlows[0]);
  const [activeDot, setActiveDot] = useState<DemoDot | null>(null);
  const [showFlowDropdown, setShowFlowDropdown] = useState(false);

  const handleFlowChange = (flow: DemoFlow) => {
    setSelectedFlow(flow);
    setActiveDot(null);
    setShowFlowDropdown(false);
  };

  const handleDotClick = (dot: DemoDot) => {
    setActiveDot(activeDot?.id === dot.id ? null : dot);
  };

  return (
    <div className="min-h-screen px-6 py-8">
      <div className="mx-auto max-w-7xl">
        {/* Page header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="relative w-8 h-8 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-sky-500/20" />
              <div className="w-3.5 h-3.5 rounded-full bg-sky-500 animate-pulse-dot" />
            </div>
            <h1 className="text-3xl font-bold text-text-primary">
              Flow Builder
            </h1>
          </div>
          <p className="text-text-secondary ml-11">
            Preview and customize demo flows with interactive overlay dots
          </p>
        </div>

        {/* Main layout: sidebar + canvas */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* ── Left Sidebar (1/3) ─────────────── */}
          <div className="w-full lg:w-[380px] shrink-0 space-y-6">
            {/* Flow Selector */}
            <div className="glass rounded-2xl p-5">
              <label className="block text-xs font-medium text-text-tertiary uppercase tracking-wider mb-3">
                Select Flow
              </label>

              {/* Custom dropdown */}
              <div className="relative">
                <button
                  onClick={() => setShowFlowDropdown(!showFlowDropdown)}
                  className="w-full flex items-center justify-between px-4 py-3 bg-bg-primary border border-border-default rounded-xl text-left hover:border-sky-500/50 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-sky-500 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-text-primary truncate">
                        {selectedFlow.name}
                      </p>
                      <p className="text-xs text-text-tertiary">
                        {selectedFlow.product} &middot; {selectedFlow.steps}{" "}
                        steps
                      </p>
                    </div>
                  </div>
                  <svg
                    className={`w-4 h-4 text-text-tertiary shrink-0 transition-transform ${
                      showFlowDropdown ? "rotate-180" : ""
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                    />
                  </svg>
                </button>

                {showFlowDropdown && (
                  <div className="absolute z-30 top-full left-0 right-0 mt-2 glass rounded-xl overflow-hidden animate-fade-in-up">
                    {sampleFlows.map((flow) => {
                      const badge = statusBadge[flow.status];
                      const isSelected = flow.id === selectedFlow.id;
                      return (
                        <button
                          key={flow.id}
                          onClick={() => handleFlowChange(flow)}
                          className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${
                            isSelected
                              ? "bg-sky-500/10 border-l-2 border-sky-500"
                              : "hover:bg-white/5 border-l-2 border-transparent"
                          }`}
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <p className="text-sm font-medium text-text-primary truncate">
                                {flow.name}
                              </p>
                              <span
                                className={`shrink-0 px-2 py-0.5 rounded-full text-[10px] font-medium ${badge.cls}`}
                              >
                                {badge.label}
                              </span>
                            </div>
                            <p className="text-xs text-text-tertiary mt-0.5">
                              {flow.product} &middot; {flow.persona} &middot;{" "}
                              {flow.steps} steps
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Flow meta info */}
              <div className="mt-4 flex items-center gap-3 text-xs text-text-tertiary">
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                    statusBadge[selectedFlow.status].cls
                  }`}
                >
                  {statusBadge[selectedFlow.status].label}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-400 font-medium">
                  {selectedFlow.persona}
                </span>
              </div>

              <p className="mt-3 text-sm text-text-secondary leading-relaxed">
                {selectedFlow.description}
              </p>
            </div>

            {/* Dot List */}
            <div className="glass rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <label className="text-xs font-medium text-text-tertiary uppercase tracking-wider">
                  Flow Steps
                </label>
                <span className="text-xs text-text-tertiary">
                  {selectedFlow.dots.length} dots
                </span>
              </div>

              <div className="space-y-1.5 max-h-[420px] overflow-y-auto pr-1">
                {selectedFlow.dots
                  .sort((a, b) => a.order - b.order)
                  .map((dot) => {
                    const isActive = activeDot?.id === dot.id;
                    return (
                      <button
                        key={dot.id}
                        onClick={() => handleDotClick(dot)}
                        className={`w-full flex items-start gap-3 px-3.5 py-3 rounded-xl text-left transition-all duration-200 group ${
                          isActive
                            ? "bg-sky-500/10 border border-sky-500/30"
                            : "hover:bg-white/5 border border-transparent"
                        }`}
                      >
                        {/* Order number */}
                        <span
                          className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                            isActive
                              ? "bg-sky-500 text-white"
                              : "bg-bg-primary border border-border-default text-text-secondary group-hover:border-sky-500/40 group-hover:text-sky-400"
                          }`}
                        >
                          {dot.order}
                        </span>

                        {/* Dot info */}
                        <div className="min-w-0 flex-1">
                          <p
                            className={`text-sm font-medium truncate transition-colors ${
                              isActive
                                ? "text-sky-400"
                                : "text-text-primary group-hover:text-sky-400"
                            }`}
                          >
                            {dot.targetName}
                          </p>
                          <p className="text-xs text-text-tertiary mt-0.5 line-clamp-2 leading-relaxed">
                            {dot.talkTrack}
                          </p>
                        </div>

                        {/* Active indicator */}
                        {isActive && (
                          <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-sky-500 mt-2 animate-pulse-dot" />
                        )}
                      </button>
                    );
                  })}
              </div>
            </div>
          </div>

          {/* ── Main Canvas Area (2/3) ─────────── */}
          <div className="flex-1 space-y-6">
            {/* Canvas header */}
            <div className="glass rounded-2xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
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
                    d="M7.5 3.75H6A2.25 2.25 0 003.75 6v1.5M16.5 3.75H18A2.25 2.25 0 0120.25 6v1.5m0 9V18A2.25 2.25 0 0118 20.25h-1.5m-9 0H6A2.25 2.25 0 013.75 18v-1.5M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <div>
                  <h2 className="text-sm font-semibold text-text-primary">
                    Preview Canvas
                  </h2>
                  <p className="text-xs text-text-tertiary">
                    Click dots to inspect talk tracks and flow details
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1.5 text-xs text-text-tertiary px-3 py-1.5 rounded-lg bg-bg-primary border border-border-default">
                  <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse-dot" />
                  {selectedFlow.dots.length} dots active
                </span>
              </div>
            </div>

            {/* Mock screen / canvas */}
            <div
              className="glass rounded-2xl p-5"
              onClick={() => {
                setShowFlowDropdown(false);
              }}
            >
              <div className="relative w-full aspect-video rounded-xl bg-bg-primary border border-border-default overflow-hidden">
                {/* Browser chrome bar */}
                <div className="absolute top-0 inset-x-0 h-9 bg-bg-elevated border-b border-border-subtle flex items-center px-4 gap-1.5 z-[5]">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/40" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/40" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/40" />
                  <div className="ml-4 flex-1 max-w-md">
                    <div className="flex items-center gap-2 px-3 py-1 bg-bg-primary rounded-md border border-border-subtle">
                      <svg
                        className="w-3 h-3 text-text-tertiary"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418"
                        />
                      </svg>
                      <span className="text-[10px] text-text-tertiary font-mono">
                        app.{selectedFlow.product.toLowerCase().replace(/\s+/g, "")}.com/dashboard
                      </span>
                    </div>
                  </div>
                </div>

                {/* Fake sidebar nav */}
                <div className="absolute left-0 top-9 bottom-0 w-[11%] bg-bg-surface border-r border-border-subtle flex flex-col items-center py-4 gap-3">
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className={`w-[60%] h-1.5 rounded-full ${
                        i === 0
                          ? "bg-sky-500/30"
                          : "bg-border-subtle"
                      }`}
                    />
                  ))}
                </div>

                {/* Fake top toolbar */}
                <div className="absolute left-[11%] top-9 right-0 h-10 bg-bg-surface/50 border-b border-border-subtle flex items-center px-4 gap-3">
                  <div className="h-2 w-24 rounded bg-text-tertiary/20" />
                  <div className="ml-auto flex gap-2">
                    <div className="h-5 w-14 rounded bg-border-subtle" />
                    <div className="h-5 w-14 rounded bg-border-subtle" />
                  </div>
                </div>

                {/* Fake content panels */}
                <div className="absolute left-[14%] top-[76px] right-4 bottom-4 grid grid-cols-3 grid-rows-3 gap-3 p-2">
                  {/* Top row: 3 stat cards */}
                  <div className="rounded-lg bg-bg-elevated border border-border-subtle p-2 flex flex-col justify-center items-center">
                    <div className="h-1.5 w-8 rounded bg-text-tertiary/15 mb-1.5" />
                    <div className="h-3 w-12 rounded bg-sky-500/15" />
                  </div>
                  <div className="rounded-lg bg-bg-elevated border border-border-subtle p-2 flex flex-col justify-center items-center">
                    <div className="h-1.5 w-8 rounded bg-text-tertiary/15 mb-1.5" />
                    <div className="h-3 w-12 rounded bg-success/15" />
                  </div>
                  <div className="rounded-lg bg-bg-elevated border border-border-subtle p-2 flex flex-col justify-center items-center">
                    <div className="h-1.5 w-8 rounded bg-text-tertiary/15 mb-1.5" />
                    <div className="h-3 w-12 rounded bg-warning/15" />
                  </div>

                  {/* Middle row: wide chart + side panel */}
                  <div className="col-span-2 rounded-lg bg-bg-elevated border border-border-subtle p-3">
                    <div className="h-1.5 w-16 rounded bg-text-tertiary/15 mb-3" />
                    <div className="flex items-end gap-1.5 h-[calc(100%-18px)]">
                      {[40, 65, 45, 80, 55, 70, 90, 60, 75, 50, 85, 65].map(
                        (h, i) => (
                          <div
                            key={i}
                            className="flex-1 rounded-t bg-sky-500/10 border border-sky-500/20"
                            style={{ height: `${h}%` }}
                          />
                        )
                      )}
                    </div>
                  </div>
                  <div className="rounded-lg bg-bg-elevated border border-border-subtle p-3 flex flex-col gap-2">
                    <div className="h-1.5 w-12 rounded bg-text-tertiary/15" />
                    {[...Array(4)].map((_, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-sky-500/20" />
                        <div className="h-1.5 flex-1 rounded bg-border-subtle" />
                      </div>
                    ))}
                  </div>

                  {/* Bottom row: table */}
                  <div className="col-span-2 rounded-lg bg-bg-elevated border border-border-subtle p-3">
                    <div className="h-1.5 w-20 rounded bg-text-tertiary/15 mb-2.5" />
                    <div className="space-y-1.5">
                      {[...Array(3)].map((_, i) => (
                        <div key={i} className="flex gap-3 items-center">
                          <div className="h-1.5 w-[30%] rounded bg-border-subtle" />
                          <div className="h-1.5 w-[20%] rounded bg-border-subtle" />
                          <div className="h-1.5 w-[15%] rounded bg-border-subtle" />
                          <div className="h-1.5 flex-1 rounded bg-border-subtle" />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-lg bg-bg-elevated border border-border-subtle p-3 flex flex-col items-center justify-center">
                    <div className="w-12 h-12 rounded-full border-4 border-sky-500/20 border-t-sky-500/50 mb-2" />
                    <div className="h-1.5 w-10 rounded bg-text-tertiary/15" />
                  </div>
                </div>

                {/* ── Overlay Dots ─────────────── */}
                {selectedFlow.dots.map((dot) => {
                  const isActive = activeDot?.id === dot.id;
                  return (
                    <button
                      key={dot.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDotClick(dot);
                      }}
                      className="absolute z-10 group"
                      style={{
                        left: `${dot.x}%`,
                        top: `${dot.y}%`,
                        transform: "translate(-50%, -50%)",
                      }}
                    >
                      {/* Outer pulsing ring */}
                      <span
                        className={`absolute inset-0 -m-3 rounded-full animate-pulse-dot transition-colors ${
                          isActive ? "bg-sky-500/30" : "bg-sky-500/20"
                        }`}
                      />

                      {/* Dot body */}
                      <span
                        className={`relative block w-5 h-5 rounded-full dot-glow border-2 transition-all duration-200 ${
                          isActive
                            ? "bg-sky-400 border-white scale-125"
                            : "bg-sky-500 border-sky-400 group-hover:scale-110"
                        }`}
                      >
                        <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-white leading-none">
                          {dot.order}
                        </span>
                      </span>

                      {/* Tooltip on click */}
                      {isActive && (
                        <div
                          className="absolute z-20 w-80 glass rounded-xl p-4 text-left animate-fade-in-up pointer-events-auto"
                          style={{
                            top:
                              dot.y > 60
                                ? "auto"
                                : "calc(100% + 14px)",
                            bottom:
                              dot.y > 60
                                ? "calc(100% + 14px)"
                                : "auto",
                            left: dot.x > 70 ? "auto" : "50%",
                            right: dot.x > 70 ? "50%" : "auto",
                            transform:
                              dot.x > 70
                                ? "translateX(50%)"
                                : "translateX(-50%)",
                          }}
                          onClick={(e) => e.stopPropagation()}
                        >
                          {/* Tooltip header */}
                          <div className="flex items-center gap-2.5 mb-3">
                            <span className="w-6 h-6 rounded-full bg-sky-500 flex items-center justify-center text-[10px] font-bold text-white shrink-0">
                              {dot.order}
                            </span>
                            <span className="text-sm font-semibold text-text-primary">
                              {dot.targetName}
                            </span>
                          </div>

                          {/* Talk track */}
                          <p className="text-xs text-text-secondary leading-relaxed mb-3">
                            {dot.talkTrack}
                          </p>

                          {/* Meta row */}
                          <div className="pt-3 border-t border-border-subtle space-y-2">
                            <div className="flex items-start gap-2">
                              <svg
                                className="w-3.5 h-3.5 text-success shrink-0 mt-0.5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                              </svg>
                              <span className="text-xs text-text-tertiary">
                                {dot.expectedOutcome}
                              </span>
                            </div>
                            <div className="flex items-start gap-2">
                              <svg
                                className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                                />
                              </svg>
                              <span className="text-xs text-sky-400 font-medium">
                                {dot.nextStep}
                              </span>
                            </div>
                          </div>
                        </div>
                      )}
                    </button>
                  );
                })}

                {/* Flow connection lines (visual guide between dots) */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none z-[4]">
                  {selectedFlow.dots
                    .sort((a, b) => a.order - b.order)
                    .map((dot, i, arr) => {
                      if (i === arr.length - 1) return null;
                      const next = arr[i + 1];
                      return (
                        <line
                          key={`line-${dot.id}`}
                          x1={`${dot.x}%`}
                          y1={`${dot.y}%`}
                          x2={`${next.x}%`}
                          y2={`${next.y}%`}
                          stroke="rgba(14, 165, 233, 0.12)"
                          strokeWidth="1"
                          strokeDasharray="6 4"
                        />
                      );
                    })}
                </svg>
              </div>

              {/* Canvas legend */}
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-5 text-xs text-text-tertiary">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-sky-500 animate-pulse-dot" />
                    Guided Dot
                  </span>
                  <span className="flex items-center gap-1.5">
                    <svg
                      className="w-4 h-0.5"
                      viewBox="0 0 16 2"
                    >
                      <line
                        x1="0"
                        y1="1"
                        x2="16"
                        y2="1"
                        stroke="rgba(14, 165, 233, 0.3)"
                        strokeWidth="1"
                        strokeDasharray="4 3"
                      />
                    </svg>
                    Flow path
                  </span>
                </div>
                <span className="text-xs text-text-tertiary">
                  {selectedFlow.dots.length} dots &middot;{" "}
                  {selectedFlow.product}
                </span>
              </div>
            </div>

            {/* ── Detail Panel (below canvas) ──── */}
            {activeDot ? (
              <DotDetailPanel dot={activeDot} />
            ) : (
              <div className="glass rounded-2xl p-8 flex flex-col items-center justify-center text-center">
                <div className="w-14 h-14 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center mb-4">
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
                      d="M15.042 21.672L13.684 16.6m0 0l-2.51 2.225.569-9.47 5.227 7.917-3.286-.672zM12 2.25V4.5m5.834.166l-1.591 1.591M20.25 10.5H18M7.757 14.743l-1.59 1.59M6 10.5H3.75m4.007-4.243l-1.59-1.59"
                    />
                  </svg>
                </div>
                <h3 className="text-base font-semibold text-text-primary mb-1">
                  Select a Dot
                </h3>
                <p className="text-sm text-text-secondary max-w-xs">
                  Click any dot on the canvas or in the sidebar list to view its
                  full talk track and flow details.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
