import type { SVGProps } from "react";

export function UploadIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
      <path
        d="M12 16V4m0 0-4 4m4-4 4 4M5 15v4h14v-4"
        strokeWidth="1.8"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function FontIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
      <path
        d="M6 19 12 5l6 14M8.4 13h7.2"
        strokeWidth="1.8"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function CompareIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
      <path
        d="M4 5h6v14H4zM14 5h6v14h-6z"
        strokeWidth="1.8"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function SpecimenIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
      <path
        d="M6 6h12M6 12h12M6 18h8"
        strokeWidth="1.8"
        strokeLinecap="square"
      />
    </svg>
  );
}
