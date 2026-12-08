import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Upload } from "lucide-react";
import SectionHeading from "../components/SectionHeading.jsx";
import Field, { inputCls } from "../components/Field.jsx";
import Notice from "../components/Notice.jsx";
import Button from "../components/Button.jsx";
import { CATEGORIES, SERVICES } from "../data/services.js";
import { isEmail, isPhone } from "../utils/validate.js";
import { runWithSubmissionLock, submitQuoteRequest } from "../services/submissions.js";

const EMPTY = {
  name: "",
  phone: "",
  email: "",
  category: "",
  service: "",
  customService: "",
  unitNumber: "",
  streetName: "",
  barangay: "",
  municipality: "",
  province: "",
  postalCode: "",
  description: "",
};

export default function RequestQuote() {
  const [params] = useSearchParams();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [status, setStatus] = useState("idle");
  const [submitError, setSubmitError] = useState("");
  const submitting = useRef(false);

  useEffect(() => {
    const s = SERVICES.find((x) => x.id === params.get("service"));
    if (s) setForm((f) => ({ ...f, category: s.category, service: s.id }));
  }, [params]);
  useEffect(() => () => preview && URL.revokeObjectURL(preview), [preview]);

  const set = (k) => (e) => {
    const value = e.target.value;
    if (k === "service") {
      const selected = SERVICES.find((s) => s.id === value);
      setForm((f) => ({
        ...f,
        service: value,
        customService: "",
        category: selected?.category ?? f.category ?? CATEGORIES[0]?.id ?? "",
      }));
      return;
    }
    setForm((f) => ({
      ...f,
      [k]: value,
      ...(k === "category" ? { service: "", customService: "" } : {}),
    }));
  };

  const onFile = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(f.type)) {
      setFile(null);
      setPreview("");
      e.target.value = "";
      return setErrors((x) => ({ ...x, file: "Choose a JPG, PNG or WEBP image." }));
    }
    if (f.size > 5 * 1024 * 1024) {
      setFile(null);
      setPreview("");
      e.target.value = "";
      return setErrors((x) => ({ ...x, file: "Image must be 5 MB or smaller." }));
    }
    setErrors((x) => ({ ...x, file: "" }));
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Enter your full name.";
    if (!form.phone.trim()) e.phone = "Enter your contact number.";
    else if (!isPhone(form.phone)) e.phone = "Enter a valid contact number.";
    if (!form.email.trim()) e.email = "Enter your email address.";
    else if (!isEmail(form.email)) e.email = "Enter a valid email, like name@example.com.";
    if (!form.category) e.category = "Select a service category.";
    if (!form.service) e.service = "Select a specific service.";
    if (form.service === "other" && !form.customService.trim()) e.customService = "Enter the service you need.";
    if (!form.streetName.trim()) e.streetName = "Enter the street name.";
    if (!form.barangay.trim()) e.barangay = "Enter the barangay.";
    if (!form.municipality.trim()) e.municipality = "Enter the city or municipality.";
    if (!form.province.trim()) e.province = "Enter the province.";
    if (!form.description.trim()) e.description = "Describe your project, including sizes if you have them.";
    return e;
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors((x) => ({ file: x.file, ...e }));
    if (Object.keys(e).length) return;
    await runWithSubmissionLock(submitting, async () => {
      setStatus("loading");
      setSubmitError("");
      try {
        await submitQuoteRequest({ ...form, photo: file });
        setStatus("done");
      } catch (error) {
        setSubmitError(error.message);
        setStatus("error");
      }
    });
  };

  if (status === "done")
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 sm:px-6">
        <Notice title="Quote request submitted">
          Thank you. Your request has been received.
        </Notice>
        <Button className="mt-6" onClick={() => { setForm(EMPTY); setFile(null); setPreview(""); setStatus("idle"); }}>Start another request</Button>
      </div>
    );

  const options = SERVICES.filter((s) => !form.category || s.category === form.category);
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <SectionHeading title="Request a Quote" text="Send your project details to ask for a price estimate. This form does not calculate a price automatically." />
      <form onSubmit={onSubmit} noValidate className="space-y-6 rounded-3xl border border-line bg-white p-6 shadow-lg shadow-navy/5 sm:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Full name" required error={errors.name}><input className={inputCls} value={form.name} onChange={set("name")} autoComplete="name" /></Field>
          <Field label="Contact number" required error={errors.phone}><input type="tel" className={inputCls} value={form.phone} onChange={set("phone")} autoComplete="tel" /></Field>
        </div>
        <Field label="Email address" required error={errors.email}><input type="email" className={inputCls} value={form.email} onChange={set("email")} autoComplete="email" /></Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Service category" required error={errors.category}>
            <select className={inputCls} value={form.category} onChange={set("category")}>
              <option value="">Select a category</option>
              {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
          </Field>
          <Field label="Specific service" required error={errors.service}>
            <select className={inputCls} value={form.service} onChange={set("service")}>
              <option value="">Select a service</option>
              {options.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
              <option value="other">Other</option>
            </select>
          </Field>
        </div>
        {form.service === "other" && (
          <Field label="Please specify the service" required error={errors.customService}>
            <input
              className={inputCls}
              value={form.customService}
              onChange={set("customService")}
              placeholder="Enter the service you need"
            />
          </Field>
        )}
        <fieldset className="space-y-3 rounded-2xl border border-line bg-mist/60 p-4 sm:p-5">
          <legend className="px-2 text-sm font-semibold text-navy">Project location <span aria-hidden className="text-forest">*</span></legend>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Unit / house number (optional)">
              <input className={inputCls} value={form.unitNumber} onChange={set("unitNumber")} autoComplete="address-line2" />
            </Field>
            <Field label="Street name" required error={errors.streetName}>
              <input className={inputCls} value={form.streetName} onChange={set("streetName")} autoComplete="address-line1" />
            </Field>
            <Field label="Barangay" required error={errors.barangay}>
              <input className={inputCls} value={form.barangay} onChange={set("barangay")} />
            </Field>
            <Field label="City / municipality" required error={errors.municipality}>
              <input className={inputCls} value={form.municipality} onChange={set("municipality")} autoComplete="address-level2" />
            </Field>
            <Field label="Province" required error={errors.province}>
              <input className={inputCls} value={form.province} onChange={set("province")} autoComplete="address-level1" />
            </Field>
            <Field label="Postal code (optional)">
              <input className={inputCls} value={form.postalCode} onChange={set("postalCode")} autoComplete="postal-code" inputMode="numeric" />
            </Field>
          </div>
        </fieldset>
        <Field label="Project description" required error={errors.description}><textarea rows={5} className={inputCls} value={form.description} onChange={set("description")} placeholder="Sizes, materials, design ideas, and anything else we should know." /></Field>
        {status === "error" && <Notice type="error" title="Request not submitted">{submitError}</Notice>}
        <Field label="Photo (optional)" error={errors.file}>
          <span className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-forest/50 bg-mist px-4 py-4 text-sm font-medium text-navy transition hover:border-button-hover hover:bg-button-hover hover:text-white">
            <Upload size={18} /> {file ? file.name : "Choose an image (max 5 MB)"}
            <input type="file" accept=".jpg,.jpeg,.png,.webp" className="sr-only" onChange={onFile} />
          </span>
        </Field>
        {preview && <img src={preview} alt="Selected upload preview" className="h-40 rounded-xl border border-line object-cover" />}
        <Button type="submit" disabled={status === "loading"} className="w-full disabled:opacity-60">{status === "loading" ? "Submitting…" : "Submit Request"}</Button>
      </form>
    </div>
  );
}
