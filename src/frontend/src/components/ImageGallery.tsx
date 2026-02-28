import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const DEFAULT_GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
  "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
  "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
];

interface ImageGalleryProps {
  images: string[];
  title: string;
}

export default function ImageGallery({ images, title }: ImageGalleryProps) {
  const allImages = images.length > 0 ? images : DEFAULT_GALLERY_IMAGES;

  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () =>
    setActiveIndex((i) => (i - 1 + allImages.length) % allImages.length);
  const next = () => setActiveIndex((i) => (i + 1) % allImages.length);

  return (
    <div className="space-y-3">
      {/* Main image */}
      <div className="relative rounded-xl overflow-hidden aspect-[16/9] bg-muted">
        <img
          src={allImages[activeIndex]}
          alt={`${title} — view ${activeIndex + 1}`}
          className="w-full h-full object-cover gallery-img"
          key={activeIndex}
        />
        {/* Nav arrows */}
        {allImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-md transition-all hover:scale-105"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5 text-navy" />
            </button>
            <button
              type="button"
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-md transition-all hover:scale-105"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5 text-navy" />
            </button>
          </>
        )}
        {/* Counter */}
        <div className="absolute bottom-3 right-3 bg-navy/70 text-white text-xs px-2.5 py-1 rounded-full">
          {activeIndex + 1} / {allImages.length}
        </div>
      </div>

      {/* Thumbnail strip */}
      {allImages.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {allImages.map((img, idx) => (
            <button
              // biome-ignore lint/suspicious/noArrayIndexKey: thumbnails are stable by position
              key={idx}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`shrink-0 w-16 h-12 rounded-lg overflow-hidden border-2 transition-all ${
                idx === activeIndex
                  ? "border-gold shadow-gold"
                  : "border-transparent opacity-60 hover:opacity-90"
              }`}
            >
              <img
                src={img}
                alt={`Thumbnail ${idx + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
