"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import stage1Data from "@/data/stage1/components.json";
import { parseFontFile } from "@/lib/font/parse-font";
import type {
  FontAsset,
  PreviewSettings,
  Stage1Dataset,
  WorkingFontState,
} from "@/types/vifont";

const typedStage1Data = stage1Data as Stage1Dataset;

const defaultPreviewSettings: PreviewSettings = {
  sampleText:
    "Trường mới hướng tới những bộ chữ Việt rõ dấu, cân nhịp và bền khi chạy ở nhiều cỡ chữ.",
  fontSize: 56,
  lineHeight: 1.18,
  alignment: "left",
  comparisonMode: "split",
  tone: "paper",
};

interface VifontContextValue {
  sourceFont: FontAsset | null;
  workingFont: WorkingFontState | null;
  previewSettings: PreviewSettings;
  uploadError: string | null;
  isUploading: boolean;
  sampleStrings: string[];
  setPreviewSettings: (next: Partial<PreviewSettings>) => void;
  uploadFont: (file: File) => Promise<void>;
  clearFont: () => void;
}

const VifontContext = createContext<VifontContextValue | null>(null);

function useInjectedFontFace(font: FontAsset | null) {
  useEffect(() => {
    if (!font) {
      return;
    }

    const style = document.createElement("style");
    style.setAttribute("data-vifont-face", font.id);
    style.textContent = `
      @font-face {
        font-family: "${font.cssFamily}";
        src: url("${font.objectUrl}");
      }
    `;

    document.head.append(style);

    return () => {
      style.remove();
    };
  }, [font]);
}

export function VifontProvider({ children }: { children: ReactNode }) {
  const [sourceFont, setSourceFont] = useState<FontAsset | null>(null);
  const [workingFont, setWorkingFont] = useState<WorkingFontState | null>(null);
  const [previewSettings, setPreviewState] =
    useState<PreviewSettings>(defaultPreviewSettings);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  useInjectedFontFace(sourceFont);

  useEffect(() => {
    return () => {
      if (sourceFont) {
        URL.revokeObjectURL(sourceFont.objectUrl);
      }
    };
  }, [sourceFont]);

  const value: VifontContextValue = {
    sourceFont,
    workingFont,
    previewSettings,
    uploadError,
    isUploading,
    sampleStrings: typedStage1Data.previewStrings,
    setPreviewSettings(next) {
      setPreviewState((current) => ({ ...current, ...next }));
    },
    async uploadFont(file) {
      setIsUploading(true);
      setUploadError(null);

      try {
        if (sourceFont) {
          URL.revokeObjectURL(sourceFont.objectUrl);
        }

        const parsed = await parseFontFile(file);
        setSourceFont(parsed.sourceFont);
        setWorkingFont(parsed.workingFont);
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : "Could not read that font file.";

        setUploadError(message);
      } finally {
        setIsUploading(false);
      }
    },
    clearFont() {
      if (sourceFont) {
        URL.revokeObjectURL(sourceFont.objectUrl);
      }

      setSourceFont(null);
      setWorkingFont(null);
      setUploadError(null);
    },
  };

  return (
    <VifontContext.Provider value={value}>{children}</VifontContext.Provider>
  );
}

export function useVifont() {
  const context = useContext(VifontContext);

  if (!context) {
    throw new Error("useVifont must be used inside VifontProvider.");
  }

  return context;
}
