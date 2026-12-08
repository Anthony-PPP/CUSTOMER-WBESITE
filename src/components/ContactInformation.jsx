import { Phone, Mail, MapPin, Facebook } from "lucide-react";
import { BUSINESS as B } from "../data/business.js";

export default function ContactInformation({ light = false }) {
  const link = light ? "text-white/75 hover:text-white" : "text-ink/80 hover:text-forest";
  const rows = [
    [Phone, <><a className={link} href={`tel:${B.phone.replace(/-/g, "")}`}>{B.phone}</a><br /><a className={link} href={`tel:${B.altPhone.replace(/-/g, "")}`}>{B.altPhone}</a></>],
    [Mail, <a className={`break-all ${link}`} href={`mailto:${B.email}`}>{B.email}</a>],
    [MapPin, <a className={`${link} underline decoration-dotted underline-offset-4`} href={B.mapsUrl} aria-label={`Open ${B.address} in Google Maps`} target="_blank" rel="noreferrer">{B.address}</a>],
    [Facebook, <a className={link} href={B.facebookUrl} target="_blank" rel="noreferrer">{B.facebookName}</a>],
  ];
  return (
    <ul className="space-y-4">
      {rows.map(([Icon, content], i) => (
        <li key={i} className="flex gap-3"><Icon size={20} className="mt-0.5 shrink-0 text-forest" aria-hidden /><div>{content}</div></li>
      ))}
    </ul>
  );
}
