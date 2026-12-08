import { useRef, useState } from "react";
import { MapPin } from "lucide-react";
import SectionHeading from "../components/SectionHeading.jsx";
import ContactInformation from "../components/ContactInformation.jsx";
import Field, { inputCls } from "../components/Field.jsx";
import Notice from "../components/Notice.jsx";
import Button from "../components/Button.jsx";
import { BUSINESS } from "../data/business.js";
import { isEmail, isPhone } from "../utils/validate.js";
import { runWithSubmissionLock, submitInquiry } from "../services/submissions.js";

const EMPTY = { name: "", email: "", phone: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [submitError, setSubmitError] = useState("");
  const submitting = useRef(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (ev) => {
    ev.preventDefault();
    const e = {};
    if (!form.name.trim()) e.name = "Enter your full name.";
    if (!form.email.trim()) e.email = "Enter your email address.";
    else if (!isEmail(form.email)) e.email = "Enter a valid email, like name@example.com.";
    if (!form.phone.trim()) e.phone = "Enter your contact number.";
    else if (!isPhone(form.phone)) e.phone = "Enter a valid contact number.";
    if (!form.subject.trim()) e.subject = "Enter a subject.";
    if (!form.message.trim()) e.message = "Write your message.";
    setErrors(e);
    if (Object.keys(e).length) return;
    await runWithSubmissionLock(submitting, async () => {
      setStatus("loading");
      setSubmitError("");
      try {
        await submitInquiry(form);
        setStatus("done");
      } catch (error) {
        setSubmitError(error.message);
        setStatus("error");
      }
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <SectionHeading title="Contact Us" text="Call, email or send an inquiry." />
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
        <div className="space-y-6">
          <div className="rounded-3xl border border-line bg-white p-6 shadow-sm sm:p-7">
            <p className="mb-5 text-sm leading-6 text-ink/70">We'd be happy to learn more about your project. Reach us directly or send us a message.</p>
            <ContactInformation />
          </div>
          <a href={BUSINESS.mapsUrl} target="_blank" rel="noreferrer" className="group flex h-56 flex-col items-center justify-center gap-2 rounded-3xl border border-line bg-mist text-navy transition hover:border-button-hover hover:bg-button-hover hover:text-white">
            <MapPin size={32} /><span className="font-semibold">Open location in Google Maps</span>
            <span className="text-xs text-ink/65 group-hover:text-white/80">Sucat, Parañaque City</span>
          </a>
        </div>
        {status === "done" ? (
          <div><Notice title="Inquiry submitted">Thank you. Your inquiry has been received.</Notice>
            <Button className="mt-5" onClick={() => { setForm(EMPTY); setStatus("idle"); }}>Send another inquiry</Button></div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="space-y-5 rounded-3xl border border-line bg-white p-6 shadow-lg shadow-navy/5 sm:p-8">
            {status === "error" && <Notice type="error" title="Inquiry not submitted">{submitError}</Notice>}
            <Field label="Full name" required error={errors.name}><input className={inputCls} value={form.name} onChange={set("name")} autoComplete="name" /></Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Email address" required error={errors.email}><input type="email" className={inputCls} value={form.email} onChange={set("email")} /></Field>
              <Field label="Contact number" required error={errors.phone}><input type="tel" className={inputCls} value={form.phone} onChange={set("phone")} /></Field>
            </div>
            <Field label="Subject" required error={errors.subject}><input className={inputCls} value={form.subject} onChange={set("subject")} /></Field>
            <Field label="Message" required error={errors.message}><textarea rows={5} className={inputCls} value={form.message} onChange={set("message")} /></Field>
            <Button type="submit" disabled={status === "loading"} className="w-full disabled:opacity-60">{status === "loading" ? "Sending…" : "Send Inquiry"}</Button>
          </form>
        )}
      </div>
    </div>
  );
}
