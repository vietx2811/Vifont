"use client";

import Link from "next/link";
import { useRef } from "react";

import { FontIcon, UploadIcon } from "@/components/icons";
import { SiteHeader } from "@/components/site-header";
import { useVifont } from "@/components/vifont-provider";
import stage1Data from "@/data/stage1/components.json";
import type { Stage1Dataset } from "@/types/vifont";

const typedStage1Data = stage1Data as Stage1Dataset;

const sampleFonts = [
  { name: "Display Sans Prototype", mood: "High-contrast sans", status: "Ready" },
  { name: "Editorial Serif Test", mood: "Contrast stress test", status: "Specimen" },
  { name: "Mono UI Trial", mood: "Dense inspector fonts", status: "Compare" },
];

export function HomeLanding() {
  const inputRef = useRef<HTMLInputElement>(null);
  const { isUploading, sampleStrings, sourceFont, uploadError, uploadFont } =
    useVifont();

  return (
    <div className="min-h-dvh bg-vifont-paper text-vifont-ink">
      <SiteHeader currentPath="/" />
      <main className="mx-auto flex w-full max-w-[1500px] flex-col gap-6 px-5 py-6 lg:px-8 lg:py-8">
        <section className="grid gap-6 lg:grid-cols-[1.45fr_0.85fr]">
          <div className="grid gap-5 bg-white p-6 shadow-sm lg:p-8">
            <div className="grid gap-4">
              <span className="w-fit bg-vifont-yellow px-3 py-1 text-xs uppercase text-vifont-ink">
                Stage 1 accent workspace
              </span>
              <h1 className="max-w-3xl font-display text-5xl leading-[0.95] text-balance text-vifont-red sm:text-6xl">
                Preview Vietnamese support before the accent engine lands.
              </h1>
              <p className="max-w-2xl text-base leading-7 text-pretty text-vifont-ink/72 sm:text-lg">
                Upload a font, inspect its current Vietnamese coverage, compare
                source and generated states, then walk through a specimen tuned
                for stacked diacritics and stress strings.
              </p>
            </div>
            <div className="grid gap-4 bg-vifont-wash p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase text-vifont-ink/55">
                    Import font package
                  </p>
                  <p className="text-sm text-vifont-ink/75">
                    Accepts TTF, OTF, and WOFF files directly in the browser.
                  </p>
                </div>
                <UploadIcon className="size-8 text-vifont-red" />
              </div>
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="flex items-center justify-between gap-4 bg-vifont-red px-5 py-4 text-left text-white transition-colors hover:bg-vifont-red-dark"
              >
                <span>
                  <span className="block text-xs uppercase text-white/72">
                    Upload font file
                  </span>
                  <span className="block text-lg font-semibold">
                    {isUploading ? "Reading font…" : "Choose a local font"}
                  </span>
                </span>
                <UploadIcon className="size-7" />
              </button>
              <input
                ref={inputRef}
                type="file"
                accept=".ttf,.otf,.woff"
                className="hidden"
                onChange={async (event) => {
                  const file = event.target.files?.[0];

                  if (!file) {
                    return;
                  }

                  await uploadFont(file);
                  event.target.value = "";
                }}
              />
              {uploadError ? (
                <p className="bg-white px-4 py-3 text-sm text-vifont-red">
                  {uploadError}
                </p>
              ) : null}
              <div className="grid gap-2 sm:grid-cols-3">
                <div className="bg-white px-4 py-3">
                  <p className="text-xs uppercase text-vifont-ink/55">Output</p>
                  <p className="mt-1 text-sm text-vifont-ink/75">
                    Preview + compare + specimen
                  </p>
                </div>
                <div className="bg-white px-4 py-3">
                  <p className="text-xs uppercase text-vifont-ink/55">Source</p>
                  <p className="mt-1 text-sm text-vifont-ink/75">
                    Browser parse via opentype.js
                  </p>
                </div>
                <div className="bg-white px-4 py-3">
                  <p className="text-xs uppercase text-vifont-ink/55">State</p>
                  <p className="mt-1 text-sm text-vifont-ink/75">
                    {sourceFont ? "Font loaded for workspace" : "Awaiting upload"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <aside className="grid gap-5">
            <div className="bg-vifont-red p-5 text-white">
              <p className="text-xs uppercase text-white/70">Current sample</p>
              <p className="mt-3 text-2xl font-display leading-tight text-balance">
                {sampleStrings[0]}
              </p>
            </div>
            <div className="grid gap-3 bg-white p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-sm uppercase text-vifont-ink/55">
                  Stage 1 support
                </h2>
                <FontIcon className="size-5 text-vifont-green" />
              </div>
              <div className="flex flex-wrap gap-2">
                {typedStage1Data.families.map((family) => (
                  <span
                    key={family.family}
                    className="bg-vifont-wash px-3 py-2 text-sm uppercase text-vifont-ink"
                  >
                    {family.family}
                  </span>
                ))}
              </div>
              <p className="text-sm leading-6 text-vifont-ink/75">
                Lowercase-focused families ship first so the preview and
                specimen flows can validate Vietnamese placement logic before
                export or glyph editing lands.
              </p>
            </div>
          </aside>
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="grid gap-4 bg-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase text-vifont-ink/55">
                  Recent sample fonts
                </p>
                <h2 className="mt-1 font-display text-2xl text-vifont-ink">
                  Dashboard launch set
                </h2>
              </div>
              <Link
                href="/workspace"
                className="bg-vifont-yellow px-4 py-2 text-sm uppercase text-vifont-ink"
              >
                Open workspace
              </Link>
            </div>
            <div className="grid gap-3">
              {sampleFonts.map((sample) => (
                <div
                  key={sample.name}
                  className="grid gap-2 bg-vifont-wash px-4 py-4 sm:grid-cols-[1.1fr_0.9fr_auto]"
                >
                  <div>
                    <p className="text-lg font-semibold">{sample.name}</p>
                    <p className="text-sm text-vifont-ink/70">{sample.mood}</p>
                  </div>
                  <p className="text-sm leading-6 text-vifont-ink/70">
                    Compare glyph rhythm, preview stacked marks, and read
                    metadata before generation.
                  </p>
                  <span className="w-fit bg-white px-3 py-2 text-xs uppercase text-vifont-red">
                    {sample.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 bg-vifont-ink p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase text-white/60">Specimen bias</p>
                <h2 className="mt-1 font-display text-2xl text-balance">
                  Vietnamese strings first, marketing specimen second.
                </h2>
              </div>
              <Link
                href="/workspace/specimen"
                className="bg-white px-4 py-2 text-sm uppercase text-vifont-ink"
              >
                View specimen
              </Link>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {sampleStrings.slice(0, 4).map((line) => (
                <div key={line} className="bg-white/8 px-4 py-4">
                  <p className="text-lg leading-7 text-pretty">{line}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
