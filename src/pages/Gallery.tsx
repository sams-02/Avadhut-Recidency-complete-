import { useState, useCallback, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ScrollReveal } from "../components/ScrollReveal";

const galleryImages = [
  { src: "/images/IMG_0428.JPG", alt: "Avadhut Residency - Property View" },
  { src: "/images/IMG_0431.JPG", alt: "Avadhut Residency - AC Room" },
  { src: "/images/IMG_0437.JPG", alt: "Avadhut Residency - Room Interior" },
  { src: "/images/IMG_0438.JPG", alt: "Avadhut Residency - Room Setup" },
  { src: "/images/IMG_0441.JPG", alt: "Avadhut Residency - 1BHK Flat" },
  { src: "/images/IMG_0442.JPG", alt: "Avadhut Residency - Living Area" },
  { src: "/images/IMG_0447.JPG", alt: "Avadhut Residency - Non-AC Room" },
  { src: "/images/IMG_0449.JPG", alt: "Avadhut Residency - Interior" },
  { src: "/images/IMG_0451.JPG", alt: "Avadhut Residency - Amenities" },
  { src: "/images/IMG_0453.JPG", alt: "Avadhut Residency - Facility" },
  { src: "/images/IMG_0459.JPG", alt: "Avadhut Residency - Entrance" },
  { src: "/images/IMG_0478.jpg", alt: "Avadhut Residency - Exterior" },
  { src: "/images/IMG_0494.JPG", alt: "Avadhut Residency - Building" },
  { src: "/images/IMG_0500.JPG", alt: "Avadhut Residency - Lobby" },
  { src: "/images/IMG_0505.JPG", alt: "Avadhut Residency - Corridor" },
  { src: "/images/IMG_0509.JPG", alt: "Avadhut Residency - Common Area" },
  { src: "/images/IMG_0511.JPG", alt: "Avadhut Residency - Room View" },
  { src: "/images/IMG_0512.JPG", alt: "Avadhut Residency - Bathroom" },
  { src: "/images/IMG_0517.JPG", alt: "Avadhut Residency - Parking" },
  { src: "/images/IMG_0518.JPG", alt: "Avadhut Residency - Surroundings" },
  { src: "/images/IMG_0521.JPG", alt: "Avadhut Residency - Hall" },
  { src: "/images/IMG_0523.JPG", alt: "Avadhut Residency - Hall Interior" },
  { src: "/images/IMG_0525.jpg", alt: "Avadhut Residency - Overview" },
  { src: "/images/IMG_0528.JPG", alt: "Avadhut Residency - Front View" },
  { src: "/images/IMG_0529.JPG", alt: "Avadhut Residency - Night View" },
];

// Masonry-style height assignments for visual variety
const heightClasses = [
  "h-64",
  "h-80",
  "h-72",
  "h-96",
  "h-64",
  "h-80",
  "h-72",
  "h-64",
  "h-96",
  "h-80",
  "h-72",
  "h-64",
  "h-80",
  "h-72",
  "h-96",
  "h-64",
  "h-80",
  "h-72",
  "h-64",
  "h-96",
  "h-80",
  "h-72",
  "h-64",
  "h-80",
  "h-96",
];

export function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const goNext = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % galleryImages.length);
  }, [lightboxIndex]);

  const goPrev = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex(
      (lightboxIndex - 1 + galleryImages.length) % galleryImages.length
    );
  }, [lightboxIndex]);

  // Keyboard navigation
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex, goNext, goPrev]);

  // Prevent body scroll when lightbox is open
  useEffect(() => {
    if (lightboxIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxIndex]);

  return (
    <div className="bg-bg-primary min-h-screen pt-24">
      {/* Hero */}
      <section className="relative h-[50vh] flex items-center justify-center text-center">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/IMG_0529.JPG"
            alt="Avadhut Residency Gallery"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-text-primary/40 to-text-primary/90"></div>
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <h1 className="text-surface mb-6">Gallery</h1>
          <h4 className="text-surface/90 font-medium max-w-2xl mx-auto">
            Take a look at our property, rooms, and the peaceful atmosphere
            awaiting you.
          </h4>
        </div>
      </section>

      {/* Gallery stats bar */}
      <section className="py-8 bg-bg-secondary border-b border-border">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-text-secondary text-lg">
            <span className="font-semibold text-accent-primary">
              {galleryImages.length}
            </span>{" "}
            photos · Rooms, Facilities, and Surroundings
          </p>
        </div>
      </section>

      {/* Masonry Gallery Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
              {galleryImages.map((img, index) => (
                <motion.div
                  key={img.src}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.04,
                    ease: [0.25, 1, 0.5, 1],
                  }}
                  className="break-inside-avoid group cursor-pointer relative rounded-xl overflow-hidden border border-border hover:border-accent-primary/40 transition-colors duration-500"
                  onClick={() => openLightbox(index)}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className={`w-full ${heightClasses[index % heightClasses.length]} object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105`}
                    loading="lazy"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-text-primary/0 group-hover:bg-text-primary/30 transition-all duration-500 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-surface/90 backdrop-blur-sm p-3 rounded-full">
                      <ZoomIn className="w-6 h-6 text-text-primary" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-text-primary/95 backdrop-blur-xl flex items-center justify-center"
            onClick={closeLightbox}
          >
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 z-10 bg-surface/10 hover:bg-surface/20 backdrop-blur-sm text-surface p-3 rounded-full transition-colors duration-300"
              aria-label="Close lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Counter */}
            <div className="absolute top-6 left-6 z-10 bg-surface/10 backdrop-blur-sm text-surface px-4 py-2 rounded-full text-sm font-medium">
              {lightboxIndex + 1} / {galleryImages.length}
            </div>

            {/* Previous button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              className="absolute left-4 md:left-8 z-10 bg-surface/10 hover:bg-surface/20 backdrop-blur-sm text-surface p-3 md:p-4 rounded-full transition-all duration-300 hover:scale-110"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
            </button>

            {/* Next button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              className="absolute right-4 md:right-8 z-10 bg-surface/10 hover:bg-surface/20 backdrop-blur-sm text-surface p-3 md:p-4 rounded-full transition-all duration-300 hover:scale-110"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
            </button>

            {/* Image */}
            <motion.img
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
              src={galleryImages[lightboxIndex].src}
              alt={galleryImages[lightboxIndex].alt}
              className="max-w-[90vw] max-h-[85vh] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
