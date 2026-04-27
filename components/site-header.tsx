import Link from "next/link";

import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Import" },
  { href: "/workspace", label: "Preview" },
  { href: "/workspace/specimen", label: "Specimen" },
];

export function SiteHeader({
  currentPath,
  compact = false,
}: {
  currentPath: string;
  compact?: boolean;
}) {
  return (
    <header className="border-b border-vifont-red/15 bg-vifont-paper">
      <div className="mx-auto flex w-full max-w-[1500px] items-center justify-between gap-6 px-5 py-4 lg:px-8">
        <Link href="/" className="flex items-end gap-3">
          <span className="font-display text-3xl uppercase leading-none text-vifont-red [transform:skewX(-10deg)]">
            Vifont
          </span>
          <span className="hidden max-w-44 text-[11px] uppercase leading-4 text-vifont-ink/55 sm:block">
            Vietnamese diacritic tooling for unfinished fonts
          </span>
        </Link>
        <nav className="flex items-center gap-2">
          {links.map((link) => {
            const active =
              link.href === "/"
                ? currentPath === "/"
                : currentPath.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "border px-3 py-2 text-sm uppercase transition-colors",
                  compact ? "text-xs" : "text-sm",
                  active
                    ? "border-vifont-red bg-vifont-red text-white"
                    : "border-vifont-ink/10 bg-white text-vifont-ink hover:border-vifont-red/40",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
