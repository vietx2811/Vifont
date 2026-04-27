"use client";

import Link from "next/link";

import { CompareIcon, SpecimenIcon } from "@/components/icons";
import { SiteHeader } from "@/components/site-header";
import { useVifont } from "@/components/vifont-provider";
import stage1Data from "@/data/stage1/components.json";
import { cn } from "@/lib/utils";
import type { GlyphFamilyStatus, Stage1Dataset } from "@/types/vifont";

const typedStage1Data = stage1Data as Stage1Dataset;

const specimenParagraph =
  "Tiếng Việt cần dấu rõ, giữ nhịp đều, không va chạm và không làm màu chữ bị nặng cục bộ khi chạy thành đoạn dài.";

function buildFamilyStatuses(
  supportedFamilies: string[],
  glyphCoverage: Record<string, number>,
): GlyphFamilyStatus[] {
  return typedStage1Data.families.map((family) => {
    const base = typedStage1Data.baseGlyphs.find(
      (item) => item.glyph === family.family,
    );

    return {
      family: family.family,
      generated: family.generated,
      supported: supportedFamilies.includes(family.family),
      coverage: glyphCoverage[family.family] ?? 0,
      state: supportedFamilies.includes(family.family) ? "idle" : "formula",
      structuralMarks: base?.structuralMarks ?? [],
      toneMarks: base?.toneMarks ?? [],
      notes: base?.notes ?? [],
    };
  });
}

function PanelLabel({
  label,
  detail,
}: {
  label: string;
  detail: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-xs uppercase text-vifont-ink/55">{label}</p>
        <p className="mt-1 text-sm text-vifont-ink/75">{detail}</p>
      </div>
    </div>
  );
}

function PreviewCard({
  title,
  subtitle,
  fontFamily,
  text,
  size,
  lineHeight,
  tone,
  align,
}: {
  title: string;
  subtitle: string;
  fontFamily?: string;
  text: string;
  size: number;
  lineHeight: number;
  tone: "paper" | "ink";
  align: "left" | "center";
}) {
  return (
    <div
      className={cn(
        "grid gap-6 px-5 py-5",
        tone === "ink" ? "bg-vifont-ink text-white" : "bg-white text-vifont-ink",
      )}
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p
            className={cn(
              "text-xs uppercase",
              tone === "ink" ? "text-white/60" : "text-vifont-ink/55",
            )}
          >
            {title}
          </p>
          <p
            className={cn(
              "mt-1 text-sm",
              tone === "ink" ? "text-white/72" : "text-vifont-ink/72",
            )}
          >
            {subtitle}
          </p>
        </div>
        <span
          className={cn(
            "px-3 py-2 text-xs uppercase",
            tone === "ink"
              ? "bg-white/10 text-white"
              : "bg-vifont-wash text-vifont-red",
          )}
        >
          {tone === "ink" ? "Dark card" : "Paper card"}
        </span>
      </div>
      <div
        className={cn("min-h-56 text-pretty", align === "center" ? "text-center" : "text-left")}
        style={{
          fontFamily: fontFamily ? `"${fontFamily}", var(--font-sans)` : undefined,
          fontSize: `${size}px`,
          lineHeight,
        }}
      >
        {text}
      </div>
    </div>
  );
}

function DisabledActions() {
  return (
    <div className="grid gap-3 bg-white p-4">
      <PanelLabel
        label="Deferred actions"
        detail="Navigation and state shape are locked, but these actions stay stubbed in the MVP."
      />
      <div className="grid gap-2">
        {[
          "Generate Vietnamese accents",
          "Review AI placement",
          "Override glyph",
          "Export font",
        ].map((label) => (
          <button
            key={label}
            type="button"
            disabled
            className="cursor-not-allowed bg-vifont-wash px-4 py-3 text-left text-sm uppercase text-vifont-ink/45"
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function WorkspaceView() {
  const {
    clearFont,
    previewSettings,
    sampleStrings,
    setPreviewSettings,
    sourceFont,
    workingFont,
    uploadError,
  } = useVifont();

  const familyStatuses = buildFamilyStatuses(
    sourceFont?.supportedFamilies ?? [],
    sourceFont?.glyphCoverage ?? {},
  );

  return (
    <div className="min-h-dvh bg-vifont-paper text-vifont-ink">
      <SiteHeader currentPath="/workspace" compact />
      <main className="mx-auto grid w-full max-w-[1600px] gap-4 px-4 py-4 lg:grid-cols-[280px_minmax(0,1fr)_320px] lg:px-6">
        <aside className="grid h-fit gap-4 lg:sticky lg:top-4">
          <div className="grid gap-4 bg-white p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase text-vifont-ink/55">Source panel</p>
                <h1 className="mt-1 font-display text-2xl text-vifont-red">
                  Font intake
                </h1>
              </div>
              <CompareIcon className="size-6 text-vifont-red" />
            </div>
            {sourceFont ? (
              <div className="grid gap-3">
                <div className="bg-vifont-wash px-4 py-4">
                  <p className="text-lg font-semibold">{sourceFont.familyName}</p>
                  <p className="text-sm text-vifont-ink/72">
                    {sourceFont.styleName} · {sourceFont.fileName}
                  </p>
                </div>
                <div className="grid gap-2 text-sm text-vifont-ink/72">
                  <p className="tabular-nums">
                    UPM {sourceFont.metrics.unitsPerEm} · Glyphs{" "}
                    {sourceFont.metrics.glyphCount}
                  </p>
                  <p className="tabular-nums">
                    Asc {sourceFont.metrics.ascender} · Desc{" "}
                    {sourceFont.metrics.descender}
                  </p>
                  <p className="tabular-nums">
                    xH {sourceFont.metrics.xHeight ?? "?"} · Cap{" "}
                    {sourceFont.metrics.capHeight ?? "?"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={clearFont}
                  className="bg-vifont-red px-4 py-3 text-sm uppercase text-white"
                >
                  Clear current font
                </button>
              </div>
            ) : (
              <div className="grid gap-3 bg-vifont-wash px-4 py-4">
                <p className="text-sm leading-6 text-vifont-ink/72">
                  Upload a font from the import screen to unlock compare and
                  specimen views.
                </p>
                <Link
                  href="/"
                  className="bg-vifont-red px-4 py-3 text-sm uppercase text-white"
                >
                  Go to import
                </Link>
              </div>
            )}
            {uploadError ? (
              <p className="bg-vifont-wash px-4 py-3 text-sm text-vifont-red">
                {uploadError}
              </p>
            ) : null}
          </div>

          <div className="grid gap-3 bg-white p-4">
            <PanelLabel
              label="Glyph families"
              detail="Coverage summary for the lowercase-first Stage 1 set."
            />
            <div className="grid gap-2">
              {familyStatuses.map((family) => (
                <div
                  key={family.family}
                  className="grid gap-2 bg-vifont-wash px-3 py-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm uppercase text-vifont-ink">
                      {family.family}
                    </span>
                    <span className="text-xs uppercase text-vifont-ink/55 tabular-nums">
                      {family.coverage}%
                    </span>
                  </div>
                  <p className="text-sm text-vifont-ink/72">
                    {family.generated.slice(0, 6).join(" ")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </aside>

        <section className="grid gap-4">
          <div className="grid gap-4 bg-vifont-red p-5 text-white lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="text-xs uppercase text-white/70">Preview workspace</p>
              <h2 className="mt-2 font-display text-3xl text-balance">
                Before and after, even before export exists.
              </h2>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() =>
                  setPreviewSettings({
                    comparisonMode:
                      previewSettings.comparisonMode === "split" ? "stacked" : "split",
                  })
                }
                className="bg-white px-4 py-3 text-sm uppercase text-vifont-ink"
              >
                {previewSettings.comparisonMode === "split"
                  ? "Switch to stacked"
                  : "Switch to split"}
              </button>
              <Link
                href="/workspace/specimen"
                className="bg-vifont-yellow px-4 py-3 text-sm uppercase text-vifont-ink"
              >
                Open specimen
              </Link>
            </div>
          </div>

          <div className="grid gap-4 bg-white p-4 sm:grid-cols-2 xl:grid-cols-5">
            <label className="grid gap-2 xl:col-span-2">
              <span className="text-xs uppercase text-vifont-ink/55">Sample text</span>
              <textarea
                value={previewSettings.sampleText}
                onChange={(event) =>
                  setPreviewSettings({ sampleText: event.target.value })
                }
                className="min-h-28 bg-vifont-wash px-3 py-3 text-sm outline-none"
              />
            </label>
            <label className="grid gap-2">
              <span className="text-xs uppercase text-vifont-ink/55">
                Font size {previewSettings.fontSize}px
              </span>
              <input
                type="range"
                min={24}
                max={112}
                value={previewSettings.fontSize}
                onChange={(event) =>
                  setPreviewSettings({ fontSize: Number(event.target.value) })
                }
                className="accent-vifont-red"
              />
            </label>
            <label className="grid gap-2">
              <span className="text-xs uppercase text-vifont-ink/55">
                Line height {previewSettings.lineHeight.toFixed(2)}
              </span>
              <input
                type="range"
                min={1}
                max={1.8}
                step={0.02}
                value={previewSettings.lineHeight}
                onChange={(event) =>
                  setPreviewSettings({ lineHeight: Number(event.target.value) })
                }
                className="accent-vifont-red"
              />
            </label>
            <div className="grid gap-2">
              <span className="text-xs uppercase text-vifont-ink/55">Card tone</span>
              <div className="grid grid-cols-2 gap-2">
                {(["paper", "ink"] as const).map((tone) => (
                  <button
                    key={tone}
                    type="button"
                    onClick={() => setPreviewSettings({ tone })}
                    className={cn(
                      "px-3 py-3 text-sm uppercase",
                      previewSettings.tone === tone
                        ? "bg-vifont-red text-white"
                        : "bg-vifont-wash text-vifont-ink",
                    )}
                  >
                    {tone}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div
            className={cn(
              "grid gap-4",
              previewSettings.comparisonMode === "split"
                ? "xl:grid-cols-2"
                : "grid-cols-1",
            )}
          >
            <PreviewCard
              title="Source font"
              subtitle="Uploaded font file, rendered through browser text shaping."
              fontFamily={sourceFont?.cssFamily}
              text={previewSettings.sampleText}
              size={previewSettings.fontSize}
              lineHeight={previewSettings.lineHeight}
              tone={previewSettings.tone}
              align={previewSettings.alignment}
            />
            <PreviewCard
              title={workingFont?.label ?? "Generated output"}
              subtitle="The working font mirrors the source until accent generation is connected."
              fontFamily={workingFont?.cssFamily}
              text={previewSettings.sampleText}
              size={previewSettings.fontSize}
              lineHeight={previewSettings.lineHeight}
              tone={previewSettings.tone === "paper" ? "ink" : "paper"}
              align={previewSettings.alignment}
            />
          </div>

          <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="grid gap-3 bg-white p-4">
              <PanelLabel
                label="Paragraph specimen"
                detail="A paragraph-sized block to catch rhythm, darkness, and stacking problems."
              />
              <div
                className="bg-vifont-wash px-5 py-5 text-pretty text-vifont-ink"
                style={{
                  fontFamily: sourceFont ? `"${sourceFont.cssFamily}", var(--font-sans)` : undefined,
                  fontSize: "24px",
                  lineHeight: 1.45,
                }}
              >
                {specimenParagraph}
              </div>
              <div className="grid gap-2 md:grid-cols-2">
                {sampleStrings.map((line) => (
                  <div key={line} className="bg-vifont-wash px-4 py-4">
                    <p
                      style={{
                        fontFamily: sourceFont
                          ? `"${sourceFont.cssFamily}", var(--font-sans)`
                          : undefined,
                      }}
                      className="text-lg leading-7 text-pretty"
                    >
                      {line}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4">
              <div className="grid gap-3 bg-white p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase text-vifont-ink/55">
                      Compare routes
                    </p>
                    <h3 className="mt-1 font-display text-2xl text-vifont-ink">
                      Specimen path
                    </h3>
                  </div>
                  <SpecimenIcon className="size-6 text-vifont-green" />
                </div>
                <Link
                  href="/workspace/specimen"
                  className="bg-vifont-yellow px-4 py-3 text-sm uppercase text-vifont-ink"
                >
                  Open dedicated specimen page
                </Link>
              </div>
              <DisabledActions />
            </div>
          </div>
        </section>

        <aside className="grid h-fit gap-4 lg:sticky lg:top-4">
          <div className="grid gap-3 bg-white p-4">
            <PanelLabel
              label="Inspector"
              detail="Current modified state is a typed stub so the future accent engine can attach without rewriting routes."
            />
            <div className="grid gap-2 bg-vifont-yellow px-4 py-4 text-vifont-ink">
              <p className="text-xs uppercase text-vifont-ink/60">Generation state</p>
              <p className="font-display text-3xl">
                {workingFont?.generationState ?? "idle"}
              </p>
            </div>
          </div>
          <div className="grid gap-3 bg-white p-4">
            <PanelLabel
              label="Preview strings"
              detail="Stress strings come from the Stage 1 dataset."
            />
            <div className="grid gap-2">
              {sampleStrings.map((line) => (
                <button
                  key={line}
                  type="button"
                  onClick={() => setPreviewSettings({ sampleText: line })}
                  className="bg-vifont-wash px-3 py-3 text-left text-sm text-vifont-ink"
                >
                  {line}
                </button>
              ))}
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
