import { useEffect, useState } from "react";
import { BadgeCheck, ChevronLeft, ChevronRight, LayoutGrid, MessageSquareText, X } from "lucide-react";
import HeroSection from "../components/HeroSection.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import ServiceCard from "../components/ServiceCard.jsx";
import Placeholder from "../components/Placeholder.jsx";
import Button from "../components/Button.jsx";
import { SERVICES, GALLERY } from "../data/services.js";

const FEATURED = ["sliding-door", "shower-enclosure", "casement-window", "partition-glass"];
const WHY = [
  [BadgeCheck, "Careful workmanship", "Each piece is fabricated with attention to fit and finish."],
  [LayoutGrid, "A wide range of work", "Aluminum and glass products made to fit your Space."],
  [MessageSquareText, "Built around your needs", "Tell us your requirements and request a price estimate."],
];

export default function Home() {
  const [selectedService, setSelectedService] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [photoIndex, setPhotoIndex] = useState(0);
  const featuredProjects = GALLERY.filter((project) =>
    ["Aluminum-Framed Glass Canopy", "Black Aluminum Sliding Glass Door", "Large Aluminum Glass Window Installation"].includes(project.title)
  );

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setSelectedService(null);
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <HeroSection />
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 lg:gap-16 lg:py-24 md:grid-cols-2">
        <Placeholder
          src="/nicks-fabricator-storefront.png"
          alt="Nick's Fabricator storefront"
          fit="cover"
          className="h-80 w-full rounded-3xl border border-line object-cover shadow-xl shadow-navy/10 sm:h-96"
        />
        <div>
          <SectionHeading title="About Nick's Fabricator" text="Nick's Fabricator is an aluminum and glass works business owned by Romnick Santiago, based in Sucat, Parañaque City." />
          <Button to="/about" variant="outline">Learn More</Button>
        </div>
      </section>
      <section className="border-y border-line/70 bg-mist py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading title="Featured services" text="A few of the products and services we make." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.filter((s) => FEATURED.includes(s.id)).map((s) => (
              <ServiceCard key={s.id} service={s} onImageClick={setSelectedService} />
            ))}
          </div>
          <div className="mt-10"><Button to="/services">View All Services</Button></div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24">
        <SectionHeading title="Why choose us" center />
        <div className="grid gap-6 md:grid-cols-3">
          {WHY.map(([Icon, t, d]) => (
            <div key={t} className="rounded-2xl border border-line bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-forest/35 hover:shadow-lg sm:p-7">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-forest-soft text-forest"><Icon size={22} /></span>
              <h3 className="mt-4 font-display text-2xl font-bold text-navy">{t}</h3>
              <p className="mt-1 text-ink/80">{d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="border-y border-line/70 bg-mist py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading title="Featured projects preview" text="These are placeholder images, not actual completed projects. Real photos will be added later." />
          <div className="grid gap-4 sm:grid-cols-3">
            {featuredProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => {
                  setSelectedProject(project);
                  setPhotoIndex(0);
                }}
                aria-label={`Zoom ${project.title}`}
                className="group block cursor-zoom-in overflow-hidden rounded-2xl text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-forest/25"
              >
                <Placeholder
                  src={project.photos[0].src}
                  alt={project.title}
                  label="Placeholder, not an actual project"
                  className="h-52 w-full rounded-2xl border border-line shadow-sm transition duration-300 group-hover:shadow-lg"
                />
                <h3 className="mt-3 font-display text-xl font-bold text-navy transition-colors group-hover:text-forest">{project.title}</h3>
              </button>
            ))}
          </div>
          <div className="mt-10"><Button to="/portfolio" variant="outline">View Featured Projects</Button></div>
        </div>
      </section>
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-navy via-navy to-deep py-20 text-center text-white dark:from-[#183842] dark:via-[#183842] sm:py-24">
        <div aria-hidden className="absolute -right-20 -top-32 -z-10 h-96 w-96 rounded-full border border-white/10 bg-forest/15 blur-2xl" />
        <span className="mb-4 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white/75">Let's get started</span>
        <h2 className="font-display text-4xl font-bold sm:text-5xl">Have a project in mind?</h2>
        <p className="mx-auto mt-3 max-w-xl text-white/80">Send us the details and request a price estimate.</p>
        <Button to="/request-quote" variant="light" className="mt-6">Request a Quote</Button>
      </section>
      {selectedService && (
        <div role="dialog" aria-modal="true" aria-label={selectedService.name} onClick={() => setSelectedService(null)} className="fixed inset-0 z-50 grid place-items-center bg-deep/90 p-4">
          <div onClick={(e) => e.stopPropagation()} className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-white">
            <button onClick={() => setSelectedService(null)} aria-label="Close preview" className="absolute right-3 top-3 z-10 rounded-full bg-navy p-2 text-white hover:bg-button-hover hover:text-white">
              <X size={18} />
            </button>
            <Placeholder src={selectedService.image} alt={selectedService.name} label="Placeholder image" fit="contain" className="h-[70vh] w-full" />
            <div className="p-5">
              <h3 className="font-display text-2xl font-bold text-navy">{selectedService.name}</h3>
            </div>
          </div>
        </div>
      )}
      {selectedProject && (
        <div role="dialog" aria-modal="true" aria-label={selectedProject.title} onClick={() => setSelectedProject(null)} className="fixed inset-0 z-50 grid place-items-center bg-deep/90 p-4">
          <div onClick={(e) => e.stopPropagation()} className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-white">
            <button onClick={() => setSelectedProject(null)} aria-label="Close preview" className="absolute right-3 top-3 z-10 rounded-full bg-navy p-2 text-white hover:bg-button-hover hover:text-white">
              <X size={18} />
            </button>
            <div className="relative">
              <Placeholder
                src={selectedProject.photos[photoIndex].src}
                alt={`${selectedProject.title}, photo ${photoIndex + 1}`}
                label={`Placeholder photo ${photoIndex + 1} of ${selectedProject.photos.length}`}
                fit="contain"
                className="h-[50vh] w-full"
              />
              {selectedProject.photos.length > 1 && (
                <>
                  <button
                    onClick={() => setPhotoIndex((photoIndex - 1 + selectedProject.photos.length) % selectedProject.photos.length)}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-navy p-2 text-white hover:bg-button-hover hover:text-white"
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <button
                    onClick={() => setPhotoIndex((photoIndex + 1) % selectedProject.photos.length)}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-navy p-2 text-white hover:bg-button-hover hover:text-white"
                  >
                    <ChevronRight size={22} />
                  </button>
                </>
              )}
            </div>
            <div className="p-5">
              <h3 className="font-display text-2xl font-bold text-navy">{selectedProject.title}</h3>
              {selectedProject.photos.length > 1 && (
                <p className="text-sm text-ink/80">Photo {photoIndex + 1} of {selectedProject.photos.length}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
