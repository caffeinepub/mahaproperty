import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { SlidersHorizontal, X } from "lucide-react";

export interface FilterState {
  types: string[];
  budgets: string[];
  cities: string[];
  bhk: string[];
  statuses: string[];
}

interface FilterSidebarProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  onClose?: () => void;
  isMobileOpen?: boolean;
}

const propertyTypes = [
  { value: "residential", label: "Residential" },
  { value: "commercial", label: "Commercial" },
  { value: "agricultural", label: "Agricultural" },
];

const budgetOptions = [
  { value: "under50", label: "Under ₹50 Lac" },
  { value: "50to100", label: "₹50L – ₹1 Cr" },
  { value: "1to2cr", label: "₹1 Cr – ₹2 Cr" },
  { value: "2to5cr", label: "₹2 Cr – ₹5 Cr" },
  { value: "above5cr", label: "₹5 Cr+" },
];

const cityOptions = [
  { value: "Mumbai", label: "Mumbai" },
  { value: "Pune", label: "Pune" },
  { value: "Nashik", label: "Nashik" },
  { value: "Thane", label: "Thane" },
  { value: "Bandra", label: "Bandra" },
  { value: "Hinjewadi", label: "Hinjewadi" },
];

const bhkOptions = [
  { value: "1", label: "1 BHK" },
  { value: "2", label: "2 BHK" },
  { value: "3", label: "3 BHK" },
  { value: "4", label: "4+ BHK" },
];

const statusOptions = [
  { value: "available", label: "Available" },
  { value: "sold", label: "Sold" },
  { value: "rented", label: "Rented" },
];

function FilterGroup({
  title,
  options,
  selected,
  onChange,
}: {
  title: string;
  options: { value: string; label: string }[];
  selected: string[];
  onChange: (values: string[]) => void;
}) {
  const toggle = (value: string) => {
    if (selected.includes(value)) {
      onChange(selected.filter((v) => v !== value));
    } else {
      onChange([...selected, value]);
    }
  };

  return (
    <div>
      <h4 className="font-heading font-semibold text-sm text-foreground mb-3">
        {title}
      </h4>
      <div className="space-y-2.5">
        {options.map((opt) => (
          <div key={opt.value} className="flex items-center gap-2.5">
            <Checkbox
              id={`filter-${opt.value}`}
              checked={selected.includes(opt.value)}
              onCheckedChange={() => toggle(opt.value)}
              className="border-border data-[state=checked]:bg-navy data-[state=checked]:border-navy"
            />
            <Label
              htmlFor={`filter-${opt.value}`}
              className="text-sm text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
            >
              {opt.label}
            </Label>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function FilterSidebar({
  filters,
  onFilterChange,
  onClose,
  isMobileOpen,
}: FilterSidebarProps) {
  const hasActiveFilters =
    filters.types.length > 0 ||
    filters.budgets.length > 0 ||
    filters.cities.length > 0 ||
    filters.bhk.length > 0 ||
    filters.statuses.length > 0;

  const clearAll = () => {
    onFilterChange({
      types: [],
      budgets: [],
      cities: [],
      bhk: [],
      statuses: [],
    });
  };

  const content = (
    <div className="p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-navy" />
          <h3 className="font-heading font-bold text-foreground">Filters</h3>
          {hasActiveFilters && (
            <span className="w-5 h-5 bg-gold text-navy-dark rounded-full text-xs font-bold flex items-center justify-center">
              {filters.types.length +
                filters.budgets.length +
                filters.cities.length +
                filters.bhk.length +
                filters.statuses.length}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearAll}
              className="text-xs text-muted-foreground hover:text-destructive transition-colors"
            >
              Clear all
            </button>
          )}
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="lg:hidden p-1 rounded hover:bg-muted transition-colors"
              aria-label="Close filters"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div className="space-y-5">
        <FilterGroup
          title="Property Type"
          options={propertyTypes}
          selected={filters.types}
          onChange={(values) => onFilterChange({ ...filters, types: values })}
        />
        <Separator />
        <FilterGroup
          title="Budget"
          options={budgetOptions}
          selected={filters.budgets}
          onChange={(values) => onFilterChange({ ...filters, budgets: values })}
        />
        <Separator />
        <FilterGroup
          title="City"
          options={cityOptions}
          selected={filters.cities}
          onChange={(values) => onFilterChange({ ...filters, cities: values })}
        />
        <Separator />
        <FilterGroup
          title="BHK"
          options={bhkOptions}
          selected={filters.bhk}
          onChange={(values) => onFilterChange({ ...filters, bhk: values })}
        />
        <Separator />
        <FilterGroup
          title="Status"
          options={statusOptions}
          selected={filters.statuses}
          onChange={(values) =>
            onFilterChange({ ...filters, statuses: values })
          }
        />
      </div>

      {hasActiveFilters && (
        <Button
          onClick={clearAll}
          variant="outline"
          className="w-full mt-5 border-navy text-navy hover:bg-navy hover:text-white transition-colors"
        >
          Clear All Filters
        </Button>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-64 shrink-0">
        <div className="bg-white rounded-xl border border-border shadow-card sticky top-24">
          {content}
        </div>
      </aside>

      {/* Mobile drawer */}
      {isMobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <button
            type="button"
            className="absolute inset-0 bg-black/40 backdrop-blur-sm cursor-default"
            onClick={onClose}
            aria-label="Close filter panel"
          />
          <div className="relative ml-auto w-80 max-w-full bg-white h-full overflow-y-auto animate-slide-in">
            {content}
          </div>
        </div>
      )}
    </>
  );
}
