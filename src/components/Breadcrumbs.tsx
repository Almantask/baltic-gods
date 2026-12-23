'use client';

import { Link } from "@/components/Link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs tracking-[0.14em] text-[var(--sand-muted)]">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={`${item.label}-${idx}`} className="inline-flex items-center gap-2">
            {idx > 0 && (
              <span aria-hidden="true" className="text-amber-200/40">
                ◆
              </span>
            )}
            {item.href && !isLast ? (
              <Link
                href={item.href}
                className="uppercase transition-colors hover:text-amber-200"
              >
                {item.label}
              </Link>
            ) : (
              <span className={isLast ? "text-amber-100/90" : "uppercase"}>
                {item.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
