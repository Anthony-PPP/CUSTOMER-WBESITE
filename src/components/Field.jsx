export const inputCls = "w-full rounded-xl border border-line bg-white px-4 py-3 text-ink shadow-sm outline-none transition placeholder:text-ink/40 focus:border-forest focus:ring-4 focus:ring-forest/15";

export default function Field({ label, error, required, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-navy">{label}{required && <span aria-hidden className="text-forest"> *</span>}</span>
      {children}
      {error && <span role="alert" className="mt-1.5 block text-sm font-medium text-red-700">{error}</span>}
    </label>
  );
}
