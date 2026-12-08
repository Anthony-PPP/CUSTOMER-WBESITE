import { Link } from "react-router-dom";
import Placeholder from "./Placeholder.jsx";

export default function ServiceCard({ service, onImageClick }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-forest/35 hover:shadow-xl">
      {onImageClick ? (
        <button type="button" onClick={() => onImageClick(service)} aria-label={`Zoom ${service.name}`} className="block w-full cursor-zoom-in overflow-hidden">
          <Placeholder src={service.image} alt={service.name} label="Placeholder image" className="h-48 w-full transition duration-500 group-hover:scale-[1.03]" />
        </button>
      ) : (
        <Placeholder src={service.image} alt={service.name} label="Placeholder image" className="h-48 w-full" />
      )}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-2xl font-bold text-navy">{service.name}</h3>
        <p className="mt-1 flex-1 text-sm leading-relaxed text-ink/80">{service.description}</p>
        <Link to={`/request-quote?service=${service.id}`} className="mt-5 inline-flex items-center justify-center rounded-xl bg-navy px-4 py-3 text-center text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-button-hover hover:text-white hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-forest/25">
          Request a Quote
        </Link>
      </div>
    </article>
  );
}
export const ProductCard = ServiceCard;
