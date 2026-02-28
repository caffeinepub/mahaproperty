import { Link } from "@tanstack/react-router";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

function BreadcrumbLink({ href, label }: { href: string; label: string }) {
  if (href === "/listings") {
    return (
      <Link
        to="/listings"
        search={{ type: "", budget: "", location: "" }}
        className="hover:text-navy transition-colors"
      >
        {label}
      </Link>
    );
  }
  return (
    <Link to={href} className="hover:text-navy transition-colors">
      {label}
    </Link>
  );
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="flex items-center gap-1.5 text-sm text-muted-foreground py-4"
    >
      <Link
        to="/"
        className="flex items-center gap-1 hover:text-navy transition-colors"
      >
        <Home className="w-3.5 h-3.5" />
        <span>Home</span>
      </Link>
      {items.map((item) => (
        <span key={item.label} className="flex items-center gap-1.5">
          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground/60" />
          {item.href ? (
            <BreadcrumbLink href={item.href} label={item.label} />
          ) : (
            <span className="text-foreground font-medium truncate max-w-[200px]">
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
