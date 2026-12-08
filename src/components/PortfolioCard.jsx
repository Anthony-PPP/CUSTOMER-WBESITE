import Placeholder from "./Placeholder.jsx";

export default function PortfolioCard({ item, onOpen }) {
  return (
    <button onClick={() => onOpen(item)} className="group block w-full overflow-hidden rounded-2xl border border-line bg-white text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:border-forest/35 hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-forest/25">
      <div className="overflow-hidden">
        <Placeholder src={item.photos[0].src} alt={item.title} label="Placeholder, not an actual project" className="h-56 w-full transition duration-500 group-hover:scale-[1.04]" />
      </div>
      <div className="p-5 sm:p-6">
        <h3 className="font-display text-2xl font-bold text-navy">{item.title}</h3>
        <span className="mt-3 inline-block h-0.5 w-10 rounded-full bg-forest transition-all group-hover:w-16" />
      </div>
    </button>
  );
}
