/** Official WhatsApp contact — displayed +971 54 430 0204 → wa.me/971544300204 */
export const WHATSAPP_DISPLAY = "+971 54 430 0204";
export const WHATSAPP_HREF =
  "https://wa.me/971544300204?text=" +
  encodeURIComponent("Hello H-Hunters, I would like to make an enquiry.");

/** The recognisable WhatsApp brand glyph (handset in speech bubble). */
export function WhatsAppGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden focusable="false">
      <path d="M16.001 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.257.59 4.46 1.712 6.402L3.2 28.8l6.57-1.723a12.74 12.74 0 0 0 6.23 1.617h.005c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.332-6.635-3.75-9.052A12.72 12.72 0 0 0 16.001 3.2Zm0 23.04h-.004a10.63 10.63 0 0 1-5.42-1.486l-.389-.231-4.03 1.057 1.075-3.93-.253-.403a10.61 10.61 0 0 1-1.626-5.65c0-5.867 4.774-10.64 10.64-10.64a10.57 10.57 0 0 1 7.522 3.12 10.57 10.57 0 0 1 3.116 7.526c0 5.867-4.774 10.637-10.64 10.637Zm5.833-7.967c-.32-.16-1.892-.933-2.185-1.04-.293-.107-.507-.16-.72.16-.213.32-.826 1.04-1.013 1.253-.187.213-.373.24-.693.08-.32-.16-1.35-.498-2.571-1.586-.95-.847-1.592-1.893-1.779-2.213-.187-.32-.02-.493.14-.653.144-.143.32-.373.48-.56.16-.187.213-.32.32-.533.107-.213.053-.4-.027-.56-.08-.16-.72-1.734-.986-2.374-.26-.623-.524-.539-.72-.549l-.613-.011c-.213 0-.56.08-.853.4-.293.32-1.12 1.094-1.12 2.667 0 1.573 1.146 3.093 1.306 3.307.16.213 2.257 3.446 5.467 4.83.764.33 1.36.527 1.824.674.767.244 1.464.21 2.015.127.615-.092 1.892-.773 2.159-1.52.267-.746.267-1.386.187-1.52-.08-.133-.293-.213-.613-.373Z" />
    </svg>
  );
}

/**
 * Discreet, institutional floating contact on the right edge.
 * Recognisable WhatsApp glyph in H-Hunters burgundy; expands to reveal the
 * number on hover / focus. Fixed so it never obstructs navigation or footer.
 */
export function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Contact H-Hunters on WhatsApp ${WHATSAPP_DISPLAY}`}
      data-testid="whatsapp-float"
      className="group/wa fixed bottom-5 right-5 z-[60] flex items-center overflow-hidden bg-burgundy text-white shadow-[0_16px_44px_-16px_rgba(66,16,28,0.7)] ring-1 ring-white/10 transition-all duration-500 hover:bg-burgundy-light sm:bottom-7 sm:right-7"
    >
      <span className="grid h-13 w-13 shrink-0 place-items-center p-3.5 sm:h-15 sm:w-15">
        <WhatsAppGlyph className="h-6 w-6 sm:h-7 sm:w-7" />
      </span>
      <span className="hidden max-w-0 whitespace-nowrap pr-0 text-left transition-all duration-500 group-hover/wa:max-w-[16rem] group-hover/wa:pr-6 sm:block">
        <span className="block font-label text-[0.55rem] font-semibold uppercase tracking-[0.22em] text-white/70">
          WhatsApp
        </span>
        <span className="block text-sm font-medium">{WHATSAPP_DISPLAY}</span>
      </span>
    </a>
  );
}
