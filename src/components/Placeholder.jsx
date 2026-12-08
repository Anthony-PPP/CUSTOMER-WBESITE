import { ImageIcon } from "lucide-react";
// Shows `src` when provided, otherwise a clearly labeled placeholder.
export default function Placeholder({ src, alt = "", label = "Placeholder image", className = "", fit = "cover" }) {
  if (src) return <img src={src} alt={alt} className={`${fit === "contain" ? "object-contain" : "object-cover"} ${className}`} />;
  return (
    <div className={`flex flex-col items-center justify-center gap-2 bg-navy2/10 text-navy2 ${className}`}>
      <ImageIcon size={32} aria-hidden />
      <span className="text-xs font-medium">{label}</span>
    </div>
  );
}
