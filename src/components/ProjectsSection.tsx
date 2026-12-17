"use client";

import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Database,
  Layers,
  Lock,
  Monitor,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import { PROFILE, PROJECTS, UI_COPY } from "@/data/portfolio-data";
import { usePortfolio } from "./PortfolioContext";

export function ProjectsSection() {
  const { locale } = usePortfolio();
  const copy = UI_COPY[locale].projects;
  const isRtl = locale === "ar";

  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);
  const [imageIndices, setImageIndices] = useState<Record<string, number>>({});
  const [modalOpen, setModalOpen] = useState(false);
  const [tilt, setTilt] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const activeIndex = useMemo(
    () => Math.max(0, PROJECTS.findIndex((p) => p.id === activeId)),
    [activeId]
  );
  const activeProject = PROJECTS[activeIndex] ?? PROJECTS[0];
  const activeImageIdx = imageIndices[activeProject.id] ?? 0;

  const mainImage =
    activeProject.images.length > 0
      ? activeProject.images[activeImageIdx] ?? activeProject.images[0]
      : null;

  const secondaryImage =
    activeProject.images.length > 1
      ? activeProject.images[(activeImageIdx + 1) % activeProject.images.length]
      : mainImage;

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen]);

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: Number((-py * 4).toFixed(2)),
      y: Number((px * 5).toFixed(2)),
    });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  const setProjectImage = (idx: number) => {
    setImageIndices((prev) => ({ ...prev, [activeProject.id]: idx }));
  };

  const numStr = String(activeIndex + 1).padStart(2, "0");
  const totalStr = String(PROJECTS.length).padStart(2, "0");

  return (
    <section
      id="projects"
      className="relative border-t border-border/70 py-20 sm:py-24 lg:py-28"
    >
      {/* Subtle section ambient glow */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at 80% 30%, var(--primary-soft), transparent 58%)",
        }}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div
              className="mb-4 inline-flex w-fit items-center gap-2.5 rounded-full border px-3.5 py-1.5"
              style={{
                backgroundColor: "var(--primary-soft)",
                borderColor: "color-mix(in srgb, var(--primary) 26%, transparent)",
              }}
            >
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span className="text-[11px] font-semibold text-primary">
                {copy.eyebrow}
              </span>
              <span
                dir="ltr"
                className="ms-2 font-mono text-[10px] tracking-wider text-muted-foreground"
              >
                {copy.edition}
              </span>
            </div>

            <h2 className="text-3xl leading-[1.35] font-extrabold tracking-tight text-foreground sm:text-5xl">
              {copy.headingLead}
              <span className="text-primary">{copy.headingAccent}</span>
            </h2>

            <p className="mt-4 max-w-[590px] text-sm leading-relaxed text-muted-foreground sm:text-base">
              {copy.subtitle}
            </p>
          </div>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-3 rounded-full border border-border bg-card/85 py-2 ps-4 pe-2 text-xs font-semibold text-primary transition-colors hover:border-primary/60"
          >
            <span>{copy.headerCta}</span>
            <span
              className="inline-flex h-7 w-7 items-center justify-center rounded-full"
              style={{ backgroundColor: "var(--primary-soft)" }}
            >
              {isRtl ? (
                <ArrowLeft className="h-3.5 w-3.5" />
              ) : (
                <ArrowRight className="h-3.5 w-3.5" />
              )}
            </span>
          </a>
        </div>

        {/* 2-Column 3D Showcase Grid (Stage first on mobile, Sidebar + Stage on desktop) */}
        <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-7">
          {/* Aside: Numbered Project Tabs + Active Project Copy */}
          <aside className="order-2 flex flex-col justify-between rounded-3xl border border-border bg-card/80 p-5 backdrop-blur-md sm:p-6 lg:order-1 lg:col-span-4">
            <div>
              {/* Selector Top Caption */}
              <div className="mb-3 flex items-center justify-between px-1 text-[11px] font-medium tracking-wider text-muted-foreground">
                <span>{copy.chooseLabel}</span>
                <span className="font-mono">{totalStr}</span>
              </div>

              {/* Project Switcher Tabs */}
              <div
                role="tablist"
                aria-label={copy.eyebrow}
                className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-1"
              >
                {PROJECTS.map((project, idx) => {
                  const isActive = project.id === activeProject.id;
                  const tabNum = String(idx + 1).padStart(2, "0");
                  return (
                    <button
                      key={project.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => setActiveId(project.id)}
                      className={`group flex min-h-[52px] items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-start transition-colors ${
                        isActive
                          ? "border-primary/40 text-primary"
                          : "border-transparent text-muted-foreground hover:border-border/80 hover:bg-muted/40 hover:text-foreground"
                      }`}
                      style={
                        isActive
                          ? { backgroundColor: "var(--primary-soft)" }
                          : undefined
                      }
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <span className="font-mono text-[11px] font-bold opacity-80">
                          {tabNum}
                        </span>
                        <span className="truncate text-xs font-bold sm:text-sm">
                          {isRtl ? project.shortNameAr : project.shortName}
                        </span>
                      </span>

                      <ArrowUpRight
                        className={`h-3.5 w-3.5 shrink-0 transition-opacity ${
                          isActive
                            ? "opacity-100"
                            : "opacity-0 group-hover:opacity-60"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Active Project Copy */}
              <div
                aria-live="polite"
                className="mt-6 border-t border-border/70 pt-6"
              >
                <p className="mb-2.5 inline-flex items-center gap-2 text-[11px] font-semibold text-primary">
                  <Layers className="h-3.5 w-3.5" />
                  <span>
                    {isRtl
                      ? activeProject.categoryEyebrowAr
                      : activeProject.categoryEyebrow}
                  </span>
                </p>

                <h3
                  dir="ltr"
                  className={`mb-3 text-2xl font-extrabold tracking-tight text-foreground sm:text-[28px] ${
                    isRtl ? "text-right" : "text-left"
                  }`}
                >
                  {activeProject.brandTitle}
                </h3>

                <p className="text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
                  {isRtl
                    ? activeProject.descriptionAr
                    : activeProject.description}
                </p>

                <p className="mt-4 text-[11px] font-semibold text-primary">
                  {isRtl
                    ? activeProject.capabilitiesAr
                    : activeProject.capabilities}
                </p>
              </div>
            </div>

            {/* Sidebar Bottom Links */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center gap-3 border-b border-border py-2 text-xs font-bold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <span>{copy.actionLink}</span>
                {isRtl ? (
                  <ArrowLeft className="h-3.5 w-3.5" />
                ) : (
                  <ArrowRight className="h-3.5 w-3.5" />
                )}
              </button>

              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground shadow-sm transition-opacity hover:opacity-90"
                >
                  <span>{copy.liveLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </aside>

          {/* 3D Interactive Visual Stage */}
          <div
            id="pt3d-project-panel"
            role="tabpanel"
            onMouseMove={handleStageMouseMove}
            onMouseLeave={resetTilt}
            className="order-1 relative flex min-h-[460px] flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card/85 p-5 backdrop-blur-md sm:min-h-[540px] sm:p-7 lg:order-2 lg:col-span-8"
          >
            {/* Concentric Rings & Crosshair Decorative Grid */}
            <div
              className="pointer-events-none absolute inset-0 overflow-hidden opacity-35"
              aria-hidden="true"
            >
              <div className="absolute top-1/2 left-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-border/70" />
              <div className="absolute top-1/2 left-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-border/50" />
              <span className="absolute top-10 left-8 font-mono text-xs text-muted-foreground/50">
                +
              </span>
              <span className="absolute right-8 bottom-12 font-mono text-xs text-muted-foreground/50">
                +
              </span>
            </div>

            {/* Stage Top Caption Bar */}
            <div className="relative z-10 flex items-center justify-between text-[11px] font-medium text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_10px_var(--primary)]" />
                <span>{copy.stageTopLabel}</span>
              </span>
              <span dir="ltr" className="font-mono">
                {numStr} / {totalStr}
              </span>
            </div>

            {/* 3D Browser + Overlapping Mobile Mockup Composition */}
            <div
              className="relative z-10 my-5 flex min-h-[320px] flex-1 items-center justify-center sm:min-h-[370px]"
              style={{
                perspective: "1200px",
              }}
            >
              <div
                className="relative h-[300px] w-full max-w-[680px] transition-transform duration-200 ease-out sm:h-[360px]"
                style={{
                  transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                  transformStyle: "preserve-3d",
                }}
              >
                {/* Tilted Light-Chrome Desktop Browser Mockup */}
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  aria-label={copy.zoomLabel}
                  dir="ltr"
                  className="group absolute top-2 left-0 w-[86%] cursor-pointer overflow-hidden rounded-2xl border border-[#f2f7ff]/85 bg-[#eaf1fb] p-1.5 text-left text-[#405777] shadow-[2px_7px_0_#536c8c,0_29px_48px_rgba(3,11,28,0.45)] transition-transform duration-300 hover:-translate-y-1 sm:left-[2%] sm:w-[82%]"
                  style={{
                    transform: "rotate(-3deg)",
                  }}
                >
                  {/* Browser Chrome Bar */}
                  <div className="flex items-center justify-between px-2.5 pt-1 pb-2">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    </div>
                    <span className="rounded-md border border-[#93aecf]/40 bg-white/60 px-3 py-0.5 font-mono text-[10px] font-medium text-[#334155]">
                      {activeProject.domainPill}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#405777] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>

                  {/* Browser Screen Content */}
                  <div className="relative aspect-[16/9.5] w-full overflow-hidden rounded-xl bg-[#0b1220]">
                    {mainImage ? (
                      <img
                        key={`${activeProject.id}-${mainImage}`}
                        src={mainImage}
                        alt={activeProject.title}
                        className="pt3d-image-enter h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="pt3d-image-enter flex h-full w-full flex-col justify-between p-4 text-slate-200 sm:p-6">
                        <div className="flex items-center justify-between border-b border-white/10 pb-3">
                          <div className="flex items-center gap-2">
                            <Database className="h-4 w-4 text-primary" />
                            <span className="font-mono text-xs font-bold">
                              ASP.NET Core Swagger / OpenAPI
                            </span>
                          </div>
                          <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-mono text-[10px] text-emerald-400">
                            200 OK
                          </span>
                        </div>
                        <div className="space-y-2 font-mono text-[11px]">
                          <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                            <span className="rounded bg-sky-500/20 px-1.5 py-0.5 text-[10px] font-bold text-sky-400">
                              GET
                            </span>
                            <span>/api/v1/reservations/availability</span>
                          </div>
                          <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                            <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-bold text-emerald-400">
                              POST
                            </span>
                            <span>/api/v1/guests/check-in</span>
                          </div>
                          <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                            <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-bold text-amber-400">
                              POST
                            </span>
                            <span>/api/v1/billing/invoices/generate</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-[10px] text-slate-400">
                          <span>SQL Server • JWT Auth</span>
                          <span>C# .NET</span>
                        </div>
                      </div>
                    )}
                  </div>
                </button>

                {/* Overlapping Tilted Mobile Phone Mockup */}
                <div
                  dir="ltr"
                  className="absolute right-0 bottom-0 hidden w-[33%] max-w-[205px] overflow-hidden rounded-2xl border border-[#f2f7ff]/85 bg-[#eaf1fb] p-1.5 text-[#1e293b] shadow-[3px_8px_0_#536c8c,0_24px_38px_rgba(3,11,28,0.5)] sm:block"
                  style={{
                    transform: "rotate(3.5deg)",
                  }}
                >
                  <div className="mb-1 flex items-center justify-between px-2 pt-0.5">
                    <span className="font-mono text-[8px] font-bold tracking-wider text-[#475569]">
                      {copy.mobileMockLabel}
                    </span>
                    <span className="h-1.5 w-6 rounded-full bg-[#94a3b8]/50" />
                  </div>

                  <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-xl bg-[#0b1220]">
                    {secondaryImage ? (
                      <img
                        key={`mobile-${activeProject.id}-${secondaryImage}`}
                        src={secondaryImage}
                        alt={`${activeProject.title} secondary view`}
                        className="pt3d-image-enter h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full flex-col items-center justify-center p-3 text-center text-white">
                        <Database className="mb-2 h-6 w-6 text-primary" />
                        <p className="font-mono text-[10px] font-bold">
                          RESTful API
                        </p>
                        <p className="mt-1 text-[9px] text-slate-400">
                          SQL Server
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mt-1.5 flex items-center justify-between px-1.5 pb-0.5">
                    <span className="truncate text-[10px] font-bold text-[#0f172a]">
                      {isRtl ? activeProject.shortNameAr : activeProject.shortName}
                    </span>
                    <button
                      type="button"
                      onClick={() => setModalOpen(true)}
                      aria-label={copy.zoomLabel}
                      className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#0f172a] text-white transition-colors hover:bg-primary"
                    >
                      <ArrowUpRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>

                {/* Floating Glass Badge + Screenshot Switcher */}
                <div className="absolute bottom-1 left-1 z-20 flex flex-wrap items-center gap-2 rounded-2xl border border-border/80 bg-background/85 px-3.5 py-2 backdrop-blur-md">
                  <div className="flex items-center gap-2">
                    <span
                      className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-primary"
                      style={{ backgroundColor: "var(--primary-soft)" }}
                    >
                      <Layers className="h-3.5 w-3.5" />
                    </span>
                    <div className="leading-tight">
                      <span className="block text-[10px] font-semibold text-primary">
                        {copy.stageBadgeTitle}
                      </span>
                      <span className="block text-[11px] font-bold text-foreground">
                        {isRtl
                          ? activeProject.categoryLabelAr
                          : activeProject.category}
                      </span>
                    </div>
                  </div>

                  {activeProject.images.length > 1 && (
                    <div className="flex items-center gap-1 border-s border-border/80 ps-2.5">
                      {activeProject.images.map((src, idx) => (
                        <button
                          key={src}
                          type="button"
                          onClick={() => setProjectImage(idx)}
                          aria-label={`Screenshot ${idx + 1}`}
                          className={`h-6 w-6 rounded-md font-mono text-[10px] font-bold transition-colors ${
                            idx === activeImageIdx
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          {idx + 1}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Stage Footer Hint */}
            <div className="relative z-10 flex items-center justify-between text-[11px] text-muted-foreground">
              <span>{copy.stageHint}</span>
              <div className="flex items-center gap-2 opacity-80">
                <Monitor className="h-3.5 w-3.5" />
                <Smartphone className="h-3.5 w-3.5" />
              </div>
            </div>
          </div>
        </div>

        {/* Section Bottom Footer Line */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border/70 pt-5 text-xs">
          <span className="text-muted-foreground">{copy.footerQuote}</span>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-primary transition-opacity hover:opacity-80"
          >
            <span>{copy.footerLink}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Full Project Details & Gallery Modal */}
      {modalOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
            onClick={() => setModalOpen(false)}
          >
            <div
              className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-border bg-card shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-card/95 px-5 py-4 backdrop-blur-md">
              <div>
                <p className="font-mono text-[11px] font-semibold text-primary">
                  {isRtl ? activeProject.subtitleAr : activeProject.subtitle}
                </p>
                <h3 className="text-base font-bold text-foreground sm:text-lg">
                  {isRtl ? activeProject.titleAr : activeProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Screenshot Carousel */}
            {activeProject.images.length > 0 && (
              <div className="border-b border-border bg-black/60 p-4">
                <div className="relative flex max-h-[55vh] items-center justify-center overflow-hidden rounded-xl">
                  <img
                    src={
                      activeProject.images[activeImageIdx] ??
                      activeProject.images[0]
                    }
                    alt={activeProject.title}
                    className="max-h-[52vh] w-auto rounded-lg object-contain"
                  />

                  {activeProject.images.length > 1 && (
                    <div
                      dir="ltr"
                      className="pointer-events-none absolute inset-x-2 top-1/2 flex -translate-y-1/2 justify-between"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setProjectImage(
                            (activeImageIdx - 1 + activeProject.images.length) %
                              activeProject.images.length
                          )
                        }
                        aria-label="Previous image"
                        className="pointer-events-auto inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white hover:border-primary"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setProjectImage(
                            (activeImageIdx + 1) % activeProject.images.length
                          )
                        }
                        aria-label="Next image"
                        className="pointer-events-auto inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white hover:border-primary"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>

                {activeProject.images.length > 1 && (
                  <div className="mt-3 flex justify-center gap-2">
                    {activeProject.images.map((src, idx) => (
                      <button
                        key={src}
                        type="button"
                        onClick={() => setProjectImage(idx)}
                        className={`h-12 w-20 overflow-hidden rounded-lg border transition-opacity ${
                          idx === activeImageIdx
                            ? "border-primary opacity-100 ring-1 ring-primary"
                            : "border-border opacity-55 hover:opacity-100"
                        }`}
                      >
                        <img
                          src={src}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Modal Engineering Details */}
            <div className="p-6">
              <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                {isRtl
                  ? activeProject.descriptionAr
                  : activeProject.description}
              </p>

              <p className="mb-3 text-xs font-bold tracking-wider text-foreground uppercase">
                {copy.highlightsLabel}
              </p>
              <ul className="mb-6 space-y-2 text-sm text-muted-foreground">
                {(isRtl
                  ? activeProject.highlightsAr
                  : activeProject.highlights
                ).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
                <div className="flex flex-wrap gap-2">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border bg-muted px-3 py-1 font-mono text-xs font-medium text-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                    >
                      <span>{copy.liveLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {activeProject.isPrivate && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/70 px-3.5 py-1.5 text-xs font-semibold text-muted-foreground">
                      <Lock className="h-3.5 w-3.5" />
                      <span>{copy.privateBadge}</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>,
          document.body
        )}
    </section>
  );
}
