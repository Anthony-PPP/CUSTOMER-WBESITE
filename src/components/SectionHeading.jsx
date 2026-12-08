export default function SectionHeading({ title, text, center = false, fullWidth = false, textClassName = "" }) {
  return (
    <div className={`mb-10 ${fullWidth ? "max-w-none" : "max-w-2xl"} ${center ? "mx-auto text-center" : ""}`}>
      <span aria-hidden className={`mb-4 inline-block h-1 w-12 rounded-full bg-forest ${center ? "mx-auto" : ""}`} />
      <h2 className="font-display text-4xl font-bold tracking-tight text-navy sm:text-5xl">{title}</h2>
      {text && <p className={`mt-3 max-w-3xl text-base leading-7 text-ink/75 sm:text-lg ${textClassName}`}>{text}</p>}
    </div>
  );
}
