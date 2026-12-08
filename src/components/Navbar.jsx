import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, Moon, Sun, X } from "lucide-react";
import Button from "./Button.jsx";
import { BUSINESS } from "../data/business.js";

const LINKS = [
  ["/", "Home"], ["/about", "About Us"], ["/services", "Products & Services"],
  ["/portfolio", "Featured Projects"], ["/contact", "Contact Us"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") === "dark" ? "dark" : "light");
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);
  const linkCls = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-semibold transition-colors hover:bg-button-hover hover:text-white ${isActive ? "bg-forest-soft text-forest" : "text-ink/75"}`;
  const themeToggle = (
    <button
      type="button"
      className="inline-flex shrink-0 items-center justify-center rounded-xl border border-line bg-white/70 p-2.5 text-navy shadow-sm transition hover:border-button-hover hover:bg-button-hover hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-forest/20"
      onClick={() => setTheme((current) => current === "dark" ? "light" : "dark")}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      aria-pressed={theme === "dark"}
    >
      {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-white/95 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link to="/" className="flex items-center gap-3 text-navy">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-mist p-1.5 ring-1 ring-line">
            <img src="/company-logo.png" alt="" className="h-full w-full object-contain" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-xl font-bold">{BUSINESS.name}</span>
            <span className="mt-0.5 block text-[11px] tracking-wide text-ink/65">{BUSINESS.tagline}</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {LINKS.map(([to, label]) => <NavLink key={to} to={to} end={to === "/"} className={linkCls}>{label}</NavLink>)}
          <Button to="/request-quote" className="ml-3 !rounded-lg !px-4 !py-2.5 text-sm">Request a Quote</Button>
          <div className="ml-2 border-l border-line pl-3">{themeToggle}</div>
        </nav>
        <div className="flex items-center gap-3 lg:hidden">
          {themeToggle}
          <button className="rounded-xl p-2.5 text-navy transition hover:bg-button-hover hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-forest/20" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="absolute right-4 top-full z-50 flex w-72 max-w-[calc(100vw-2rem)] flex-col gap-1 rounded-2xl border border-line bg-white p-3 shadow-xl sm:right-6 lg:hidden" aria-label="Mobile">
          {LINKS.map(([to, label]) => <NavLink key={to} to={to} end={to === "/"} className={linkCls}>{label}</NavLink>)}
          <Button to="/request-quote" className="mt-2 w-full">Request a Quote</Button>
        </nav>
      )}
    </header>
  );
}
