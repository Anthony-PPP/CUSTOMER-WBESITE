import Button from "./Button.jsx";
import { BUSINESS, HERO_IMAGE } from "../data/business.js";

export default function HeroSection() {
  return (
    <section className="relative isolate flex min-h-[560px] overflow-hidden bg-deep text-white sm:min-h-[620px]">
      {HERO_IMAGE ? (
        <img src={HERO_IMAGE} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-45" />
      ) : (
        <div aria-hidden className="absolute inset-0 -z-10 opacity-20 [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:64px_64px]" />
      )}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-deep/95 via-deep/75 to-deep/25" />
      <div className="mx-auto flex w-full max-w-7xl items-center px-4 py-20 sm:px-6 lg:py-28">
        <div className="max-w-4xl">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-white/90 backdrop-blur sm:text-sm">
            <span aria-hidden className="h-2 w-2 rounded-full bg-forest" />
            {BUSINESS.name} <span className="text-white/40">/</span> {BUSINESS.tagline}
          </p>
          <h1 className="max-w-4xl font-display text-5xl font-bold leading-[0.98] tracking-tight sm:text-7xl lg:text-8xl">Aluminum and Glass, Made to Fit Your Space.</h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/80 sm:text-xl sm:leading-8">From doors and windows to shower enclosures and glass partitions, we build to your measurements and project requirements.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/services" variant="light">Explore Our Services</Button>
            <Button to="/request-quote" variant="outlineLight">Request a Quote</Button>
          </div>
          {!HERO_IMAGE && <p className="mt-10 text-xs text-white/60">Hero image placeholder. Set HERO_IMAGE in src/data/business.js.</p>}
        </div>
      </div>
    </section>
  );
}
