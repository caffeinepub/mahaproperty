import type { Property } from "../backend.d";
import { PropertyCategory, PropertyStatus, PropertyType } from "../backend.d";

export function getStatusColor(status: PropertyStatus): string {
  switch (status) {
    case PropertyStatus.available:
      return "bg-green-100 text-green-800 border-green-200";
    case PropertyStatus.sold:
      return "bg-red-100 text-red-800 border-red-200";
    case PropertyStatus.rented:
      return "bg-amber-100 text-amber-800 border-amber-200";
    default:
      return "bg-gray-100 text-gray-800 border-gray-200";
  }
}

export function getStatusLabel(status: PropertyStatus): string {
  switch (status) {
    case PropertyStatus.available:
      return "Available";
    case PropertyStatus.sold:
      return "Sold";
    case PropertyStatus.rented:
      return "Rented";
    default:
      return "Unknown";
  }
}

export function getTypeLabel(type: PropertyType): string {
  switch (type) {
    case PropertyType.residential:
      return "Residential";
    case PropertyType.commercial:
      return "Commercial";
    case PropertyType.agricultural:
      return "Agricultural";
    default:
      return "Unknown";
  }
}

export function getCategoryLabel(category: PropertyCategory): string {
  switch (category) {
    case PropertyCategory.apartment:
      return "Apartment";
    case PropertyCategory.villa:
      return "Villa";
    case PropertyCategory.penthouse:
      return "Penthouse";
    case PropertyCategory.land:
      return "Land";
    case PropertyCategory.studio:
      return "Studio";
    case PropertyCategory.office:
      return "Office";
    case PropertyCategory.rowHouse:
      return "Row House";
    default:
      return "Property";
  }
}

export function getPlaceholderImage(index = 0): string {
  const placeholders = [
    "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800",
    "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800",
    "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800",
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800",
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
  ];
  return placeholders[index % placeholders.length];
}

const CATEGORY_IMAGES: Record<PropertyCategory, string[]> = {
  [PropertyCategory.apartment]: [
    "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
    "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
  ],
  [PropertyCategory.villa]: [
    "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80",
  ],
  [PropertyCategory.penthouse]: [
    "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&q=80",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
  ],
  [PropertyCategory.studio]: [
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
    "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800&q=80",
    "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&q=80",
  ],
  [PropertyCategory.office]: [
    "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80",
    "https://images.unsplash.com/photo-1600508774634-4e11d34730e2?w=800&q=80",
  ],
  [PropertyCategory.land]: [
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
  ],
  [PropertyCategory.rowHouse]: [
    "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80",
    "https://images.unsplash.com/photo-1449844908441-8829872d2607?w=800&q=80",
    "https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?w=800&q=80",
  ],
};

const DEFAULT_FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80";

function isRealUrl(url: string): boolean {
  return url.startsWith("http://") || url.startsWith("https://");
}

export function getPropertyImage(property: Property): string {
  const firstUrl = property.imageUrls[0];
  if (firstUrl && isRealUrl(firstUrl)) {
    return firstUrl;
  }
  const categoryImages = CATEGORY_IMAGES[property.category];
  return categoryImages?.[0] ?? DEFAULT_FALLBACK_IMAGE;
}

export function getPropertyImages(property: Property): string[] {
  const realUrls = property.imageUrls.filter(isRealUrl);
  if (realUrls.length >= 2) {
    return realUrls;
  }
  const categoryImages = CATEGORY_IMAGES[property.category] ?? [
    DEFAULT_FALLBACK_IMAGE,
  ];
  // Merge real URLs first, then fill from category images to reach 3 total
  const merged = [...realUrls];
  for (const img of categoryImages) {
    if (merged.length >= 3) break;
    if (!merged.includes(img)) merged.push(img);
  }
  return merged;
}

export function getAmenityIcon(amenity: string): string {
  const icons: Record<string, string> = {
    Gym: "🏋️",
    Pool: "🏊",
    Security: "🔒",
    Parking: "🅿️",
    Garden: "🌿",
    Lift: "🛗",
    "Power Backup": "⚡",
    "Club House": "🏛️",
    WiFi: "📶",
    "Play Area": "🛝",
    Intercom: "📞",
    CCTV: "📷",
  };
  return icons[amenity] || "✓";
}
