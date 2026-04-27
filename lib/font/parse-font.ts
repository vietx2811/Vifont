"use client";

import { parse } from "opentype.js";

import stage1Data from "@/data/stage1/components.json";
import type {
  FontAsset,
  FontMetrics,
  Stage1Dataset,
  WorkingFontState,
} from "@/types/vifont";

const typedStage1Data = stage1Data as Stage1Dataset;

function readEnglishName(
  names: Record<string, string> | undefined,
  fallback: string,
) {
  return names?.en ?? Object.values(names ?? {})[0] ?? fallback;
}

function inferXHeight(font: ReturnType<typeof parse>) {
  const xGlyph = font.charToGlyph("x");
  return xGlyph.yMax ?? null;
}

function inferCapHeight(font: ReturnType<typeof parse>) {
  const hGlyph = font.charToGlyph("H");
  return hGlyph.yMax ?? null;
}

function buildMetrics(font: ReturnType<typeof parse>): FontMetrics {
  return {
    unitsPerEm: font.unitsPerEm,
    ascender: font.ascender,
    descender: font.descender,
    xHeight: inferXHeight(font),
    capHeight: inferCapHeight(font),
    glyphCount: font.numGlyphs,
  };
}

function detectFormat(fileName: string): FontAsset["format"] {
  const extension = fileName.split(".").pop()?.toLowerCase();

  if (extension === "ttf" || extension === "otf" || extension === "woff") {
    return extension;
  }

  throw new Error("Unsupported file format. Upload a TTF, OTF, or WOFF font.");
}

function supportedFamilies(font: ReturnType<typeof parse>) {
  return typedStage1Data.families
    .filter((family) => family.generated.every((glyph) => font.hasChar(glyph)))
    .map((family) => family.family);
}

function glyphCoverage(font: ReturnType<typeof parse>) {
  return Object.fromEntries(
    typedStage1Data.families.map((family) => {
      const supportedCount = family.generated.filter((glyph) =>
        font.hasChar(glyph),
      ).length;

      return [family.family, Math.round((supportedCount / family.generated.length) * 100)];
    }),
  );
}

export async function parseFontFile(file: File): Promise<{
  sourceFont: FontAsset;
  workingFont: WorkingFontState;
}> {
  const format = detectFormat(file.name);
  const buffer = await file.arrayBuffer();
  const font = parse(buffer);

  if (!font.supported) {
    throw new Error("This font parsed, but opentype.js marked it as unsupported.");
  }

  const familyName = readEnglishName(font.names.fontFamily, "Untitled Family");
  const styleName = readEnglishName(font.names.fontSubfamily, "Regular");
  const id = crypto.randomUUID();
  const objectUrl = URL.createObjectURL(file);
  const cssFamily = `VifontUpload-${id}`;

  const sourceFont: FontAsset = {
    id,
    fileName: file.name,
    familyName,
    styleName,
    format,
    objectUrl,
    cssFamily,
    metrics: buildMetrics(font),
    supportedFamilies: supportedFamilies(font),
    glyphCoverage: glyphCoverage(font),
    uploadedAt: new Date().toISOString(),
  };

  return {
    sourceFont,
    workingFont: {
      label: "Generated Output",
      generationState: "formula",
      cssFamily,
      objectUrl,
      sourceFontId: id,
    },
  };
}
