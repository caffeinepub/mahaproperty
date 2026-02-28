import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useSearch } from "@tanstack/react-router";
import { Grid3X3, List, Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import type { Property } from "../backend.d";
import Breadcrumbs from "../components/Breadcrumbs";
import FilterSidebar, { type FilterState } from "../components/FilterSidebar";
import PropertyCard from "../components/PropertyCard";
import { useProperties } from "../context/PropertyContext";

const PAGE_SIZE = 9;

function matchesBudget(price: bigint, budget: string): boolean {
  const p = Number(price);
  switch (budget) {
    case "under50":
      return p < 50;
    case "50to100":
      return p >= 50 && p < 100;
    case "1to2cr":
      return p >= 100 && p < 200;
    case "2to5cr":
      return p >= 200 && p < 500;
    case "above5cr":
      return p >= 500;
    default:
      return true;
  }
}

export default function Listings() {
  const search = useSearch({ from: "/listings" });
  const { properties, isLoading } = useProperties();

  const [filters, setFilters] = useState<FilterState>({
    types:
      (search as Record<string, string>).type &&
      (search as Record<string, string>).type !== "all"
        ? [(search as Record<string, string>).type]
        : [],
    budgets:
      (search as Record<string, string>).budget &&
      (search as Record<string, string>).budget !== "all"
        ? [(search as Record<string, string>).budget]
        : [],
    cities: [],
    bhk: [],
    statuses: [],
  });

  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState(
    (search as Record<string, string>).location || "",
  );
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const filtered = useMemo<Property[]>(() => {
    let result = [...properties];

    if (filters.types.length > 0) {
      result = result.filter((p) => filters.types.includes(p.propertyType));
    }
    if (filters.budgets.length > 0) {
      result = result.filter((p) =>
        filters.budgets.some((b) => matchesBudget(p.price, b)),
      );
    }
    if (filters.cities.length > 0) {
      result = result.filter((p) =>
        filters.cities.some(
          (c) =>
            p.city.toLowerCase().includes(c.toLowerCase()) ||
            p.location.toLowerCase().includes(c.toLowerCase()),
        ),
      );
    }
    if (filters.bhk.length > 0) {
      result = result.filter((p) => {
        const bhk = Number(p.bhk);
        return filters.bhk.some((b) => {
          if (b === "4") return bhk >= 4;
          return bhk === Number.parseInt(b);
        });
      });
    }
    if (filters.statuses.length > 0) {
      result = result.filter((p) => filters.statuses.includes(p.status));
    }
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.city.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q),
      );
    }

    switch (sort) {
      case "price-asc":
        result.sort((a, b) => Number(a.price - b.price));
        break;
      case "price-desc":
        result.sort((a, b) => Number(b.price - a.price));
        break;
      default:
        result.sort((a, b) => Number(b.createdAt - a.createdAt));
    }

    return result;
  }, [properties, filters, sort, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
    setPage(1);
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-section pt-16">
      <div className="container mx-auto px-4">
        <Breadcrumbs items={[{ label: "Listings" }]} />

        {/* Page header */}
        <div className="mb-6">
          <h1 className="font-heading text-2xl md:text-3xl font-bold text-navy mb-1">
            Property Listings
          </h1>
          <p className="text-muted-foreground text-sm">
            {isLoading ? "Loading..." : `${filtered.length} properties found`}
          </p>
        </div>

        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <div className="relative flex-1 min-w-48">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by title, city..."
              value={searchQuery}
              onChange={handleSearch}
              className="pl-9 bg-white border-border"
            />
          </div>
          <Select value={sort} onValueChange={setSort}>
            <SelectTrigger className="w-44 bg-white border-border">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="price-asc">Price: Low to High</SelectItem>
              <SelectItem value="price-desc">Price: High to Low</SelectItem>
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            className="lg:hidden bg-white border-border"
            onClick={() => setIsMobileFilterOpen(true)}
          >
            <SlidersHorizontal className="w-4 h-4 mr-2" />
            Filters
            {filters.types.length +
              filters.budgets.length +
              filters.cities.length +
              filters.bhk.length +
              filters.statuses.length >
              0 && (
              <span className="ml-1.5 w-5 h-5 bg-navy text-white rounded-full text-xs flex items-center justify-center">
                {filters.types.length +
                  filters.budgets.length +
                  filters.cities.length +
                  filters.bhk.length +
                  filters.statuses.length}
              </span>
            )}
          </Button>
        </div>

        <div className="flex gap-6">
          {/* Sidebar */}
          <FilterSidebar
            filters={filters}
            onFilterChange={handleFilterChange}
            onClose={() => setIsMobileFilterOpen(false)}
            isMobileOpen={isMobileFilterOpen}
          />

          {/* Main content */}
          <main className="flex-1 min-w-0">
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {["sk1", "sk2", "sk3", "sk4", "sk5", "sk6"].map((k) => (
                  <div
                    key={k}
                    className="bg-white rounded-xl overflow-hidden border border-border"
                  >
                    <Skeleton className="aspect-[4/3] w-full" />
                    <div className="p-5 space-y-3">
                      <Skeleton className="h-5 w-24" />
                      <Skeleton className="h-5 w-4/5" />
                      <Skeleton className="h-4 w-3/5" />
                      <Skeleton className="h-10 w-full" />
                    </div>
                  </div>
                ))}
              </div>
            ) : paginated.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-xl border border-border">
                <Grid3X3 className="w-12 h-12 text-muted-foreground/40 mx-auto mb-4" />
                <h3 className="font-heading font-bold text-lg text-foreground mb-2">
                  No Properties Found
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Try adjusting your filters or search query.
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setFilters({
                      types: [],
                      budgets: [],
                      cities: [],
                      bhk: [],
                      statuses: [],
                    });
                    setSearchQuery("");
                  }}
                  className="border-navy text-navy hover:bg-navy hover:text-white"
                >
                  Clear All Filters
                </Button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {paginated.map((property) => (
                    <PropertyCard
                      key={property.id.toString()}
                      property={property}
                    />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-8 pb-8">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      disabled={page === 1}
                    >
                      Previous
                    </Button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                      (pageNum) => (
                        <Button
                          key={pageNum}
                          variant={page === pageNum ? "default" : "outline"}
                          size="sm"
                          onClick={() => setPage(pageNum)}
                          className={
                            page === pageNum
                              ? "bg-navy hover:bg-navy-dark text-white"
                              : ""
                          }
                        >
                          {pageNum}
                        </Button>
                      ),
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setPage((p) => Math.min(totalPages, p + 1))
                      }
                      disabled={page === totalPages}
                    >
                      Next
                    </Button>
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
