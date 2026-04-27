export type GenerationState =
  | "idle"
  | "formula"
  | "ai_corrected"
  | "manual_override"
  | "locked";

export type ComparisonMode = "split" | "stacked";
export type PreviewTone = "paper" | "ink";
export type PreviewAlignment = "left" | "center";

export interface FontMetrics {
  unitsPerEm: number;
  ascender: number;
  descender: number;
  xHeight: number | null;
  capHeight: number | null;
  glyphCount: number;
}

export interface FontAsset {
  id: string;
  fileName: string;
  familyName: string;
  styleName: string;
  format: "ttf" | "otf" | "woff";
  objectUrl: string;
  cssFamily: string;
  metrics: FontMetrics;
  supportedFamilies: string[];
  glyphCoverage: Record<string, number>;
  uploadedAt: string;
}

export interface PreviewSettings {
  sampleText: string;
  fontSize: number;
  lineHeight: number;
  alignment: PreviewAlignment;
  comparisonMode: ComparisonMode;
  tone: PreviewTone;
}

export interface SpecimenSection {
  id: "waterfall" | "paragraph" | "glyph_grid" | "stress_strings";
  title: string;
  description: string;
}

export interface GlyphFamilyStatus {
  family: string;
  generated: string[];
  supported: boolean;
  coverage: number;
  state: GenerationState;
  structuralMarks: string[];
  toneMarks: string[];
  notes: string[];
}

export interface WorkingFontState {
  label: string;
  generationState: GenerationState;
  cssFamily: string;
  objectUrl: string;
  sourceFontId: string;
}

export interface Stage1BaseGlyph {
  glyph: string;
  structuralMarks: string[];
  toneMarks: string[];
  notes?: string[];
}

export interface Stage1StructuralMark {
  id: string;
  targets: string[];
  outputs: string[];
}

export interface Stage1ToneMark {
  id: string;
  unicode: string;
  sample: string;
}

export interface Stage1Family {
  family: string;
  generated: string[];
}

export interface Stage1Dataset {
  stage: number;
  scope: string;
  description: string;
  baseGlyphs: Stage1BaseGlyph[];
  structuralMarks: Stage1StructuralMark[];
  toneMarks: Stage1ToneMark[];
  families: Stage1Family[];
  previewStrings: string[];
  overrideStates: GenerationState[];
}
