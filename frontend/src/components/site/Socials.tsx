import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { WHATSAPP_HREF, WhatsAppGlyph } from "./WhatsApp";

/** The X (formerly Twitter) mark. */
export function XGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden focusable="false">
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    </svg>
  );
}

// Social profiles shared by the top navigation and the hamburger menu.
// WhatsApp is the real number; replace each "#" with the company profile URL.
const SOCIALS = [
  { label: "LinkedIn", href: "#", icon: (c: string) => <Linkedin className={c} strokeWidth={1.6} /> },
  { label: "Instagram", href: "#", icon: (c: string) => <Instagram className={c} strokeWidth={1.6} /> },
  { label: "Facebook", href: "#", icon: (c: string) => <Facebook className={c} strokeWidth={1.6} /> },
  { label: "X", href: "#", icon: (c: string) => <XGlyph className={c} /> },
  { label: "YouTube", href: "#", icon: (c: string) => <Youtube className={c} strokeWidth={1.6} /> },
  { label: "WhatsApp", href: WHATSAPP_HREF, icon: (c: string) => <WhatsAppGlyph className={c} /> },
];

export function SocialIcons({ className = "", size = "h-10 w-10" }: { className?: string; size?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {SOCIALS.map(({ label, href, icon }) => (
        <a
          key={label}
          href={href}
          {...(href === "#" ? { onClick: (e: React.MouseEvent) => e.preventDefault() } : { target: "_blank", rel: "noopener noreferrer" })}
          aria-label={label}
          title={label}
          className={`inline-flex ${size} items-center justify-center rounded-full border border-[color:var(--mg-card-line)] bg-[color:var(--mg-card)] text-[color:var(--mg-fg)] opacity-85 transition-all hover:border-white/40 hover:opacity-100`}
        >
          {icon("h-[1.05rem] w-[1.05rem]")}
        </a>
      ))}
    </div>
  );
}
