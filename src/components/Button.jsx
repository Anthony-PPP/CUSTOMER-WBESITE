import { Link } from "react-router-dom";
const styles = {
  primary: "bg-navy text-white shadow-sm hover:bg-button-hover hover:text-white hover:shadow-md",
  light: "border border-white/80 bg-white text-navy shadow-sm hover:bg-button-hover hover:text-white",
  outline: "border border-navy/30 bg-transparent text-navy hover:border-button-hover hover:bg-button-hover hover:text-white",
  outlineLight: "border border-white/60 bg-white/5 text-white backdrop-blur-sm hover:border-button-hover hover:bg-button-hover hover:text-white",
};
export default function Button({ to, variant = "primary", className = "", ...rest }) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-semibold transition duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-forest/25 ${styles[variant]} ${className}`;
  return to ? <Link to={to} className={cls} {...rest} /> : <button className={cls} {...rest} />;
}
