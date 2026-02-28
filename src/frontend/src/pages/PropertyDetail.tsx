import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "@tanstack/react-router";
import {
  Bath,
  BedDouble,
  Building2,
  Car,
  CheckCircle,
  Home,
  MapPin,
  Maximize2,
  Star,
} from "lucide-react";
import AgentCard from "../components/AgentCard";
import Breadcrumbs from "../components/Breadcrumbs";
import ImageGallery from "../components/ImageGallery";
import InquiryForm from "../components/InquiryForm";
import PropertyCard from "../components/PropertyCard";
import { useProperties } from "../context/PropertyContext";
import { useActor } from "../hooks/useActor";
import { formatPrice } from "../utils/formatPrice";
import {
  getCategoryLabel,
  getPropertyImages,
  getStatusColor,
  getStatusLabel,
  getTypeLabel,
} from "../utils/propertyHelpers";

export default function PropertyDetail() {
  const { id } = useParams({ from: "/listings/$id" });
  const { actor, isFetching } = useActor();
  const { properties } = useProperties();

  const { data: property, isLoading } = useQuery({
    queryKey: ["property", id],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getPropertyById(BigInt(id));
    },
    enabled: !!actor && !isFetching,
  });

  const similarProperties = properties
    .filter(
      (p) =>
        p.id.toString() !== id &&
        (property
          ? p.city === property.city || p.propertyType === property.propertyType
          : false),
    )
    .slice(0, 3);

  if (isLoading || (!property && !isLoading)) {
    return (
      <div className="min-h-screen bg-section pt-16">
        <div className="container mx-auto px-4 py-8">
          <Skeleton className="h-6 w-64 mb-6" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Skeleton className="aspect-[16/9] w-full rounded-xl" />
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-6 w-1/2" />
              <div className="grid grid-cols-3 gap-4">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-24 rounded-xl" />
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <Skeleton className="h-64 rounded-xl" />
              <Skeleton className="h-96 rounded-xl" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen bg-section pt-16 flex items-center justify-center">
        <div className="text-center">
          <Home className="w-16 h-16 text-muted-foreground/40 mx-auto mb-4" />
          <h2 className="font-heading text-2xl font-bold text-foreground mb-2">
            Property Not Found
          </h2>
          <p className="text-muted-foreground mb-6">
            This property may have been removed or the link is invalid.
          </p>
          <Link
            to="/listings"
            search={{ type: "", budget: "", location: "" }}
            className="text-navy font-medium hover:text-gold transition-colors"
          >
            ← Back to Listings
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-section pt-16">
      <div className="container mx-auto px-4">
        <Breadcrumbs
          items={[
            { label: "Listings", href: "/listings" },
            { label: property.title },
          ]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Gallery */}
            <ImageGallery
              images={getPropertyImages(property)}
              title={property.title}
            />

            {/* Price and title */}
            <div className="bg-white rounded-xl border border-border p-6 shadow-card">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <div className="text-3xl font-heading font-bold text-gold mb-1">
                    {formatPrice(property.price)}
                  </div>
                  <h1 className="text-xl md:text-2xl font-heading font-bold text-foreground">
                    {property.title}
                  </h1>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge
                    className={`${getStatusColor(property.status)} border`}
                  >
                    {getStatusLabel(property.status)}
                  </Badge>
                  <Badge variant="secondary" className="bg-navy/10 text-navy">
                    {getTypeLabel(property.propertyType)}
                  </Badge>
                  <Badge variant="outline">
                    {getCategoryLabel(property.category)}
                  </Badge>
                </div>
              </div>

              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4 text-gold shrink-0" />
                <span>
                  {property.location}, {property.city}, Maharashtra
                </span>
              </div>
            </div>

            {/* Key Details */}
            <div className="bg-white rounded-xl border border-border p-6 shadow-card">
              <h2 className="font-heading font-bold text-lg text-foreground mb-5">
                Property Details
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="flex items-center gap-3 p-4 bg-section rounded-xl">
                  <Maximize2 className="w-5 h-5 text-gold shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-semibold tracking-wide">
                      Area
                    </p>
                    <p className="font-bold text-foreground">
                      {property.sqft.toLocaleString()} sqft
                    </p>
                  </div>
                </div>
                {Number(property.bhk) > 0 && (
                  <div className="flex items-center gap-3 p-4 bg-section rounded-xl">
                    <BedDouble className="w-5 h-5 text-gold shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground uppercase font-semibold tracking-wide">
                        BHK
                      </p>
                      <p className="font-bold text-foreground">
                        {property.bhk.toString()} BHK
                      </p>
                    </div>
                  </div>
                )}
                <div className="flex items-center gap-3 p-4 bg-section rounded-xl">
                  <Bath className="w-5 h-5 text-gold shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-semibold tracking-wide">
                      Bathrooms
                    </p>
                    <p className="font-bold text-foreground">
                      {property.bathrooms.toString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-section rounded-xl">
                  <Car className="w-5 h-5 text-gold shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-semibold tracking-wide">
                      Parking
                    </p>
                    <p className="font-bold text-foreground">
                      {property.parking ? "Available" : "Not Available"}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-section rounded-xl">
                  <Building2 className="w-5 h-5 text-gold shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-semibold tracking-wide">
                      Category
                    </p>
                    <p className="font-bold text-foreground">
                      {getCategoryLabel(property.category)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-section rounded-xl">
                  <Star className="w-5 h-5 text-gold shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-semibold tracking-wide">
                      Type
                    </p>
                    <p className="font-bold text-foreground">
                      {getTypeLabel(property.propertyType)}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Amenities */}
            {property.amenities.length > 0 && (
              <div className="bg-white rounded-xl border border-border p-6 shadow-card">
                <h2 className="font-heading font-bold text-lg text-foreground mb-5">
                  Amenities
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {property.amenities.map((amenity) => (
                    <div
                      key={amenity}
                      className="flex items-center gap-2.5 p-3 bg-section rounded-lg"
                    >
                      <CheckCircle className="w-4 h-4 text-green-600 shrink-0" />
                      <span className="text-sm font-medium text-foreground">
                        {amenity}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Description */}
            <div className="bg-white rounded-xl border border-border p-6 shadow-card">
              <h2 className="font-heading font-bold text-lg text-foreground mb-4">
                About this Property
              </h2>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                {property.description}
              </p>
            </div>

            {/* Location Map Placeholder */}
            <div className="bg-white rounded-xl border border-border p-6 shadow-card">
              <h2 className="font-heading font-bold text-lg text-foreground mb-4">
                Location
              </h2>
              <div className="bg-section rounded-xl h-56 flex items-center justify-center border border-dashed border-border relative overflow-hidden">
                <iframe
                  title="Property Location"
                  src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609844696!2d72.74109995709783!3d19.08205809222868!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2s${encodeURIComponent(`${property.city}, Maharashtra`)}!5e0!3m2!1sen!2sin!4v1699000000000!5m2!1sen!2sin`}
                  className="w-full h-full rounded-xl"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <p className="text-sm text-muted-foreground mt-3 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gold" />
                {property.location}, {property.city}, Maharashtra
              </p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            <AgentCard propertyTitle={property.title} />
            <InquiryForm
              propertyId={property.id}
              propertyTitle={property.title}
            />
          </div>
        </div>

        {/* Similar Properties */}
        {similarProperties.length > 0 && (
          <section className="py-10 border-t border-border">
            <h2 className="font-heading text-2xl font-bold text-navy mb-6">
              Similar Properties
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {similarProperties.map((p) => (
                <PropertyCard key={p.id.toString()} property={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
