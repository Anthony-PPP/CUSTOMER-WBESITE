import SectionHeading from "../components/SectionHeading.jsx";
import Placeholder from "../components/Placeholder.jsx";
import ContactInformation from "../components/ContactInformation.jsx";
import Button from "../components/Button.jsx";
import { BUSINESS as B } from "../data/business.js";

export default function About() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <SectionHeading title="About Us" text={`${B.name} is an aluminum and glass works business owned by ${B.owner}.`} />
      <div className="grid gap-10 md:grid-cols-2 lg:gap-16">
      <div className="space-y-5 leading-relaxed text-ink/80">
          <p>We fabricate aluminum and glass products such as doors, windows, partition glass and shower enclosures to fit your project.</p>
          <p>Tell us what you need and we will review your project requirements. Prices are given as estimates after you send a request.</p>
          <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-3 rounded-2xl border border-line bg-mist p-6 text-sm">
            <dt className="font-semibold text-navy">Business</dt><dd>{B.name}</dd>
            <dt className="font-semibold text-navy">Industry</dt><dd>{B.tagline}</dd>
            <dt className="font-semibold text-navy">Owner</dt><dd>{B.owner}</dd>
          </dl>
          <Button to="/request-quote">Request a Quote</Button>
        </div>
        <div className="grid gap-4">
          <Placeholder
            src="/about-built-for-beauty-and-durability.png"
            alt="Built for beauty and durability"
            className="h-56 w-full rounded-2xl border border-line shadow-md"
          />
          <Placeholder
            src="/about-nicks-fabricator-logo.png"
            alt="Nick's Fabricator logo"
            className="h-56 w-full rounded-2xl border border-line shadow-md"
          />
        </div>
      </div>
      <div className="mt-14 rounded-3xl border border-line bg-white p-6 shadow-sm sm:p-8">
        <h3 className="mb-5 font-display text-2xl font-bold text-navy">Business details</h3>
        <ContactInformation />
      </div>
    </div>
  );
}
