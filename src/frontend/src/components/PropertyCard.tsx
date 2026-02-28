import { Link } from "@tanstack/react-router";
import { ArrowRight, BedDouble, MapPin, Maximize2 } from "lucide-react";
import type { Property } from "../backend.d";
import { formatPrice } from "../utils/formatPrice";
import {
  getCategoryLabel,
  getPropertyImage,
  getStatusColor,
  getStatusLabel,
} from "../utils/propertyHelpers";

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const imageUrl = getPropertyImage(property);
  const isResidential = property.propertyType === "residential";

  return (
    <div className="property-card bg-white rounded-xl overflow-hidden border border-border shadow-card group">
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={imageUrl}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {/* Status badge */}
        <span
          className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusColor(property.status)}`}
        >
          {getStatusLabel(property.status)}
        </span>
        {/* Category badge */}
        <span className="absolute top-3 right-3 px-2.5 py-1 bg-navy/80 text-white rounded-full text-xs font-medium">
          {getCategoryLabel(property.category)}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Price */}
        <div className="text-xl font-heading font-bold text-gold mb-1">
          {formatPrice(property.price)}
        </div>

        {/* Title */}
        <h3 className="font-heading font-semibold text-foreground text-base leading-snug mb-2 line-clamp-1">
          {property.title}
        </h3>

        {/* Location */}
        <div className="flex items-center gap-1.5 text-muted-foreground text-sm mb-4">
          <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
          <span className="truncate">
            {property.location}, {property.city}
          </span>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground border-t border-border pt-4">
          <span className="flex items-center gap-1.5">
            <Maximize2 className="w-3.5 h-3.5" />
            {property.sqft.toLocaleString()} sqft
          </span>
          {isResidential && Number(property.bhk) > 0 && (
            <span className="flex items-center gap-1.5">
              <BedDouble className="w-3.5 h-3.5" />
              {property.bhk.toString()} BHK
            </span>
          )}
        </div>

        {/* CTA */}
        <Link
          to="/listings/$id"
          params={{ id: property.id.toString() }}
          className="mt-4 w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-navy text-white rounded-lg text-sm font-medium hover:bg-navy-dark transition-colors group/btn"
        >
          View Details
          <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5" />
        </Link>
      </div>
    </div>
  );
}
