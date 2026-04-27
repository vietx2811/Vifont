"use client";

import Link from "next/link";

import { SiteHeader } from "@/components/site-header";
import { useVifont } from "@/components/vifont-provider";
import stage1Data from "@/data/stage1/components.json";
import type { SpecimenSection, Stage1Dataset } from "@/types/vifont";

const typedStage1Data = stage1Data as Stage1Dataset;

const specimenSections: SpecimenSection[] = [
  {
    id: "waterfall",
    title: "Waterfall",
    description: "Check rhythm and sign weight across key display and text sizes.",
  },
  {
    id: "paragraph",
    title: "Paragraph",
    description: "Read longer Vietnamese copy and watch for density problems.",
  },
  {
    id: "glyph_grid",
    title: "Glyph Grid",
    description: "View the Stage 1 family set as grouped glyph families.",
  },
  {
    id: "stress_strings",
    title: "Stress Strings",
    description: "Use tricky multi-diacritic strings before export is wired in.",
  },
];

const waterfallSizes = [16, 24, 32, 48, 72, 96];

const paragraphLines = [
  "Người dùng cần thấy rõ dấu chồng, khoảng thở quanh mũ và móc, cùng cảm giác màu chữ ổn định khi vào đoạn văn.",
  "Specimen này ưu tiên các chuỗi kiểm tra tiếng Việt hơn là poster marketing, vì mục tiêu đầu tiên của Vifont là phát hiện lỗi trước khi xuất font.",
];

export function SpecimenView() {
  const { sampleStrings, sourceFont, workingFont } = useVifont();

  return (
    <div className="min-h-dvh bg-vifont-paper text-vifont-ink">
      <SiteHeader currentPath="/workspace/specimen" compact />
      <main className="mx-auto grid w-full max-w-[1500px] gap-6 px-5 py-6 lg:px-8 lg:py-8">
        <section className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="grid gap-3 bg-vifont-red p-6 text-white">
            <p className="text-xs uppercase text-white/70">Specimen room</p>
            <h1 className="font-display text-5xl leading-[0.95] text-balance">
              A compare-first sheet for Vietnamese coverage and rhythm.
            </h1>
            <p className="max-w-2xl text-base leading-7 text-pretty text-white/80">
              This page keeps the specimen practical: waterfall sizes,
              paragraphs, glyph families, and stacked-diacritic stress strings.
            </p>
          </div>
          <div className="grid gap-3 bg-white p-6">
            <p className="text-xs uppercase text-vifont-ink/55">Sections</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {specimenSections.map((section) => (
                <div key={section.id} className="bg-vifont-wash px-4 py-4">
                  <p className="text-sm uppercase text-vifont-red">
                    {section.title}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-vifont-ink/72">
                    {section.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-4 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase text-vifont-ink/55">Before / after</p>
              <h2 className="mt-1 font-display text-2xl text-vifont-ink">
                Compare specimen columns
              </h2>
            </div>
            <Link
              href="/workspace"
              className="bg-vifont-yellow px-4 py-3 text-sm uppercase text-vifont-ink"
            >
              Back to preview
            </Link>
          </div>
          <div className="grid gap-4 xl:grid-cols-2">
            <div className="grid gap-3 bg-vifont-wash p-4">
              <p className="text-xs uppercase text-vifont-ink/55">Source font</p>
              {waterfallSizes.map((size) => (
                <p
                  key={size}
                  className="text-pretty"
                  style={{
                    fontFamily: sourceFont
                      ? `"${sourceFont.cssFamily}", var(--font-sans)`
                      : undefined,
                    fontSize: `${size}px`,
                    lineHeight: 1.15,
                  }}
                >
                  Trường mới gìn giữ dấu Việt ở cỡ {size}.
                </p>
              ))}
            </div>
            <div className="grid gap-3 bg-vifont-ink p-4 text-white">
              <p className="text-xs uppercase text-white/60">
                {workingFont?.label ?? "Generated output"}
              </p>
              {waterfallSizes.map((size) => (
                <p
                  key={size}
                  className="text-pretty"
                  style={{
                    fontFamily: workingFont
                      ? `"${workingFont.cssFamily}", var(--font-sans)`
                      : undefined,
                    fontSize: `${size}px`,
                    lineHeight: 1.15,
                  }}
                >
                  Trường mới gìn giữ dấu Việt ở cỡ {size}.
                </p>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="grid gap-3 bg-white p-5">
            <p className="text-xs uppercase text-vifont-ink/55">Paragraph specimen</p>
            <div className="grid gap-3">
              {paragraphLines.map((line) => (
                <p
                  key={line}
                  className="bg-vifont-wash px-5 py-5 text-2xl leading-10 text-pretty"
                  style={{
                    fontFamily: sourceFont
                      ? `"${sourceFont.cssFamily}", var(--font-sans)`
                      : undefined,
                  }}
                >
                  {line}
                </p>
              ))}
            </div>
          </div>
          <div className="grid gap-3 bg-white p-5">
            <p className="text-xs uppercase text-vifont-ink/55">Stress strings</p>
            <div className="grid gap-2">
              {sampleStrings.map((line) => (
                <div key={line} className="bg-vifont-wash px-4 py-4">
                  <p
                    className="text-xl leading-8 text-pretty"
                    style={{
                      fontFamily: sourceFont
                        ? `"${sourceFont.cssFamily}", var(--font-sans)`
                        : undefined,
                    }}
                  >
                    {line}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-4 bg-white p-5">
          <div>
            <p className="text-xs uppercase text-vifont-ink/55">Stage 1 glyph grid</p>
            <h2 className="mt-1 font-display text-2xl text-vifont-ink">
              Lowercase Vietnamese families
            </h2>
          </div>
          <div className="grid gap-3 lg:grid-cols-2 xl:grid-cols-3">
            {typedStage1Data.families.map((family) => (
              <div key={family.family} className="grid gap-3 bg-vifont-wash px-4 py-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm uppercase text-vifont-red">
                    Family {family.family}
                  </p>
                  <span className="bg-white px-3 py-2 text-xs uppercase text-vifont-ink">
                    {family.generated.length} glyphs
                  </span>
                </div>
                <p
                  className="text-3xl leading-tight"
                  style={{
                    fontFamily: sourceFont
                      ? `"${sourceFont.cssFamily}", var(--font-sans)`
                      : undefined,
                  }}
                >
                  {family.generated.join(" ")}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
