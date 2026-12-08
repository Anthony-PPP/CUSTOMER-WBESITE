import { Link } from "react-router-dom";
import ContactInformation from "./ContactInformation.jsx";
import { BUSINESS } from "../data/business.js";

export default function Footer() {
  return (
    <footer className="bg-deep text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/10 p-2 ring-1 ring-white/15">
              <img src="/company-logo.png" alt="" className="h-full w-full object-contain" />
            </span>
            <h3 className="font-display text-2xl font-bold text-white">{BUSINESS.name}</h3>
          </div>
          <p className="mt-2 text-sm leading-relaxed">{BUSINESS.tagline}. Aluminum doors, windows and glass products made to your project requirements.</p>
        </div>
        <div>
          <h3 className="font-display text-xl font-bold text-white">Quick links</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[["/", "Home"], ["/about", "About Us"], ["/services", "Products & Services"], ["/portfolio", "Featured Projects"], ["/request-quote", "Request a Quote"], ["/contact", "Contact Us"]].map(([to, l]) => (
              <li key={to}><Link className="transition-colors hover:text-forest" to={to}>{l}</Link></li>
            ))}
          </ul>
        </div>
        <div className="text-sm"><h3 className="mb-3 font-display text-xl font-bold text-white">Contact</h3><ContactInformation light /></div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs">© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</div>
    </footer>
  );
}
