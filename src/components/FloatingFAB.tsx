import { WhatsAppIcon } from "./icons/WhatsAppIcon";

export function FloatingFAB() {
  return (
    <a
      href="https://wa.me/919418589888"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-cta hover-spring group"
      aria-label="Chat on WhatsApp"
    >
      <WhatsAppIcon className="w-7 h-7" />
      <span className="absolute right-16 bg-surface text-text-primary px-3 py-1.5 rounded-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap shadow-soft border border-border">
        Chat on WhatsApp
      </span>
    </a>
  );
}
