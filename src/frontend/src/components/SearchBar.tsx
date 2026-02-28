import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useNavigate } from "@tanstack/react-router";
import { MapPin, Search } from "lucide-react";
import { useState } from "react";

interface SearchBarProps {
  initialType?: string;
  initialBudget?: string;
  initialLocation?: string;
  onSearch?: (type: string, budget: string, location: string) => void;
  inline?: boolean;
}

export default function SearchBar({
  initialType = "",
  initialBudget = "",
  initialLocation = "",
  onSearch,
  inline = false,
}: SearchBarProps) {
  const navigate = useNavigate();
  const [propertyType, setPropertyType] = useState(initialType);
  const [budget, setBudget] = useState(initialBudget);
  const [location, setLocation] = useState(initialLocation);

  const handleSearch = () => {
    if (onSearch) {
      onSearch(propertyType, budget, location);
      return;
    }
    navigate({
      to: "/listings",
      search: {
        type: propertyType || "",
        budget: budget || "",
        location: location || "",
      },
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearch();
  };

  if (inline) {
    return (
      <div className="flex flex-wrap gap-2">
        <Select value={propertyType} onValueChange={setPropertyType}>
          <SelectTrigger className="w-44 bg-white border-border">
            <SelectValue placeholder="Property Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="residential">Residential</SelectItem>
            <SelectItem value="commercial">Commercial</SelectItem>
            <SelectItem value="agricultural">Agricultural</SelectItem>
          </SelectContent>
        </Select>
        <Select value={budget} onValueChange={setBudget}>
          <SelectTrigger className="w-40 bg-white border-border">
            <SelectValue placeholder="Budget" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Budgets</SelectItem>
            <SelectItem value="under50">Under ₹50 Lac</SelectItem>
            <SelectItem value="50to100">₹50L – ₹1 Cr</SelectItem>
            <SelectItem value="1to2cr">₹1 Cr – ₹2 Cr</SelectItem>
            <SelectItem value="above2cr">₹2 Cr+</SelectItem>
          </SelectContent>
        </Select>
        <div className="relative flex-1 min-w-32">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="City or Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            onKeyDown={handleKeyDown}
            className="pl-9 bg-white border-border"
          />
        </div>
        <Button
          onClick={handleSearch}
          className="bg-gold hover:bg-gold-dark text-navy font-semibold px-6"
        >
          <Search className="w-4 h-4 mr-2" />
          Search
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-navy p-4 md:p-5">
      <div className="flex flex-col md:flex-row gap-3">
        {/* Property Type */}
        <div className="flex-1">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">
            Property Type
          </p>
          <Select value={propertyType} onValueChange={setPropertyType}>
            <SelectTrigger
              className="w-full h-11 border-border"
              aria-label="Property Type"
            >
              <SelectValue placeholder="All Types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="residential">Residential</SelectItem>
              <SelectItem value="commercial">Commercial</SelectItem>
              <SelectItem value="agricultural">Agricultural</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Budget */}
        <div className="flex-1">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">
            Budget
          </p>
          <Select value={budget} onValueChange={setBudget}>
            <SelectTrigger
              className="w-full h-11 border-border"
              aria-label="Budget"
            >
              <SelectValue placeholder="Any Budget" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Any Budget</SelectItem>
              <SelectItem value="under50">Under ₹50 Lac</SelectItem>
              <SelectItem value="50to100">₹50L – ₹1 Cr</SelectItem>
              <SelectItem value="1to2cr">₹1 Cr – ₹2 Cr</SelectItem>
              <SelectItem value="above2cr">₹2 Cr+</SelectItem>
              <SelectItem value="above5cr">₹5 Cr+</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Location */}
        <div className="flex-1">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">
            Location / City
          </p>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              id="search-location"
              placeholder="Mumbai, Pune, Nashik..."
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              onKeyDown={handleKeyDown}
              aria-label="Location or City"
              className="pl-9 h-11 border-border"
            />
          </div>
        </div>

        {/* Search button */}
        <div className="flex items-end">
          <Button
            onClick={handleSearch}
            size="lg"
            className="bg-gold hover:bg-gold-dark text-navy-dark font-bold px-8 h-11 shadow-gold transition-all hover:shadow-lg"
          >
            <Search className="w-4 h-4 mr-2" />
            Search
          </Button>
        </div>
      </div>
    </div>
  );
}
