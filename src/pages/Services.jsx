import { useEffect, useState } from "react";
import { X } from "lucide-react";
import SectionHeading from "../components/SectionHeading.jsx";
import ServiceCard from "../components/ServiceCard.jsx";
import Button from "../components/Button.jsx";
import Placeholder from "../components/Placeholder.jsx";
import { CATEGORIES, SERVICES } from "../data/services.js";

export default function Services() {
  const [active, setActive] = useState("all");
  const [selected, setSelected] = useState(null);
  const tabs = [{ id: "all", label: "All" }, ...CATEGORIES];
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <SectionHeading title="Products & Services" text="Choose a service and request a price estimate." />
      <div role="tablist" className="mb-8 flex flex-wrap gap-2 rounded-2xl border border-line bg-white p-2 shadow-sm">
        {tabs.map((t) => (
          <button key={t.id} role="tab" aria-selected={active === t.id} onClick={() => setActive(t.id)}
            className={`rounded-xl border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-button-hover hover:bg-button-hover hover:text-white ${active === t.id ? "border-navy bg-navy text-white shadow-sm" : "border-transparent text-ink/70"}`}>
            {t.label}
          </button>
        ))}
      </div>
      {CATEGORIES.filter((c) => active === "all" || c.id === active).map((c) => (
        <section key={c.id} className="mb-12">
          <h3 className="mb-5 flex items-center gap-3 font-display text-3xl font-bold text-navy"><span aria-hidden className="h-7 w-1 rounded-full bg-forest" />{c.label}</h3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {SERVICES.filter((s) => s.category === c.id).map((s) => (
              <ServiceCard key={s.id} service={s} onImageClick={setSelected} />
            ))}
          </div>
        </section>
      ))}
      <div className="mt-8 flex flex-col gap-4 rounded-3xl border border-line bg-mist p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <p className="text-ink/80">Want to see our actual completed projects? Browse photos of our work in the Featured Projects page. We also take on custom work tailored to your needs.</p>
        <Button to="/portfolio" className="shrink-0">View Featured Projects</Button>
      </div>
      {selected && (
        <div role="dialog" aria-modal="true" aria-label={selected.name} onClick={() => setSelected(null)} className="fixed inset-0 z-50 grid place-items-center bg-deep/90 p-4">
          <div onClick={(e) => e.stopPropagation()} className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-white">
            <button onClick={() => setSelected(null)} aria-label="Close preview" className="absolute right-3 top-3 z-10 rounded-full bg-navy p-2 text-white hover:bg-button-hover hover:text-white">
              <X size={18} />
            </button>
            <Placeholder src={selected.image} alt={selected.name} label="Placeholder image" fit="contain" className="h-[70vh] w-full" />
            <div className="p-5">
              <h3 className="font-display text-2xl font-bold text-navy">{selected.name}</h3>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
