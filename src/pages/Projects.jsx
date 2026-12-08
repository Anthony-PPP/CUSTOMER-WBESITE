import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import SectionHeading from "../components/SectionHeading.jsx";
import PortfolioCard from "../components/PortfolioCard.jsx";
import Placeholder from "../components/Placeholder.jsx";
import { GALLERY } from "../data/services.js";

export default function Projects() {
  const [selected, setSelected] = useState(null);
  const [photoIndex, setPhotoIndex] = useState(0);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <SectionHeading title="Featured Projects" text="Explore our portfolio of completed projects, showcasing the quality, craftsmanship, and expertise of Nick's Fabricator in aluminum and glass works. Each project reflects our commitment to delivering durable, functional, and high-quality solutions tailored to our clients' needs." fullWidth textClassName="text-justify" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {GALLERY.map((g) => (
          <PortfolioCard
            key={g.id}
            item={g}
            onOpen={(project) => {
              setSelected(project);
              setPhotoIndex(0);
            }}
          />
        ))}
      </div>
      {selected && (
        <div role="dialog" aria-modal="true" aria-label={selected.title} onClick={() => setSelected(null)} className="fixed inset-0 z-50 grid place-items-center bg-deep/90 p-4">
          <div onClick={(e) => e.stopPropagation()} className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-white">
            <button onClick={() => setSelected(null)} aria-label="Close preview" className="absolute right-3 top-3 z-10 rounded-full bg-navy p-2 text-white hover:bg-button-hover hover:text-white"><X size={18} /></button>
            <div className="relative">
              <Placeholder
                src={selected.photos[photoIndex].src}
                alt={`${selected.title}, photo ${photoIndex + 1}`}
                label={`Placeholder photo ${photoIndex + 1} of ${selected.photos.length}`}
                fit="contain"
                className="h-[50vh] w-full"
              />
              <button
                onClick={() => setPhotoIndex((photoIndex - 1 + selected.photos.length) % selected.photos.length)}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-navy p-2 text-white hover:bg-button-hover hover:text-white"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                onClick={() => setPhotoIndex((photoIndex + 1) % selected.photos.length)}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-navy p-2 text-white hover:bg-button-hover hover:text-white"
              >
                <ChevronRight size={22} />
              </button>
            </div>
            <div className="p-5">
              <h3 className="font-display text-2xl font-bold text-navy">{selected.title}</h3>
              <p className="text-sm text-ink/80">Photo {photoIndex + 1} of {selected.photos.length}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
