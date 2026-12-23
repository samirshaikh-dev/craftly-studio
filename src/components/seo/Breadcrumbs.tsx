import Link from "next/link";
import JsonLd from "./JsonLd";
import { breadcrumbSchema, type BreadcrumbItem } from "@/lib/seo/schemas";
import { SITE_URL } from "@/lib/seo/constants";

interface BreadcrumbsProps {
  items: { label: string; href: string }[];
  variant?: "dark" | "light";
}

/**
 * Renders visual breadcrumb navigation with BreadcrumbList schema.
 * The "Home" crumb is added automatically.
 * Use variant="light" when rendered on dark hero backgrounds.
 */
export default function Breadcrumbs({ items, variant = "dark" }: BreadcrumbsProps) {
  const schemaItems: BreadcrumbItem[] = [
    { name: "Home", url: SITE_URL },
    ...items.map((item) => ({
      name: item.label,
      url: `${SITE_URL}${item.href}`,
    })),
  ];

  const isLight = variant === "light";
  const textClass = isLight ? "text-stone-300" : "text-on-surface-variant";
  const separatorClass = isLight ? "text-stone-500" : "text-stone-400";
  const activeClass = isLight ? "text-white font-medium" : "text-on-surface font-medium";

  return (
    <>
      <JsonLd data={breadcrumbSchema(schemaItems)} />
      <nav aria-label="Breadcrumb" className="py-4">
        <ol className={`flex flex-wrap items-center gap-2 text-sm ${textClass}`}>
          <li>
            <Link href="/" className="hover:text-accent transition-colors">
              Home
            </Link>
          </li>
          {items.map((item, index) => (
            <li key={item.href} className="flex items-center gap-2">
              <span className={separatorClass} aria-hidden="true">/</span>
              {index === items.length - 1 ? (
                <span className={activeClass} aria-current="page">
                  {item.label}
                </span>
              ) : (
                <Link href={item.href} className="hover:text-accent transition-colors">
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
