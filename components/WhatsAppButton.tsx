// Floating "Chat on WhatsApp" button shown on every page (bottom-right)
const WHATSAPP_NUMBER = "923172891792"; // +92 317 2891792 in international format, no + or spaces
const DEFAULT_MESSAGE = "Hi Runtime Services, I'd like to discuss a project.";

export function WhatsAppButton() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

  return (
    <aside
      aria-label="WhatsApp live chat contact"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 md:bottom-8 md:right-8 z-50 pointer-events-auto"
    >
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="group relative flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full touch-manipulation select-none active:scale-95 transition-transform duration-200"
      >
        {/* Subtle pulsing ping wave (disabled on reduced-motion) */}
        {/* <span
          className="absolute inset-0 rounded-full bg-[#25D366] opacity-35 animate-ping pointer-events-none motion-reduce:hidden"
          aria-hidden="true"
        /> */}

        {/* Ambient glow behind the button */}
        <span
          className="absolute -inset-1 rounded-full bg-[#25D366] opacity-30 blur-md pointer-events-none group-hover:opacity-60 transition-opacity duration-300"
          aria-hidden="true"
        />

        {/* Desktop Tooltip: positioned strictly to the left of the button to prevent horizontal viewport overflow */}
        <span
          role="tooltip"
          className="hidden sm:inline-flex items-center gap-2 absolute right-full mr-3.5 top-1/2 -translate-y-1/2 pointer-events-none whitespace-nowrap rounded-full bg-[#090d19]/95 border border-white/10 px-3.5 py-1.5 text-xs font-semibold text-slate-200 shadow-xl backdrop-blur-md opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#25D366]"
            aria-hidden="true"
          />
          <span>Chat on WhatsApp</span>
        </span>

        {/* Round WhatsApp FAB button */}
        <span className="relative flex h-full w-full items-center justify-center rounded-full bg-gradient-to-tr from-[#20ba5a] to-[#25D366] text-white shadow-[0_4px_16px_rgba(37,211,102,0.4)] group-hover:shadow-[0_6px_24px_rgba(37,211,102,0.6)] sm:group-hover:scale-105 transition-all duration-300">
          <svg
            className="h-6 w-6 sm:h-7 sm:w-7 fill-current drop-shadow-sm"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
        </span>
      </a>
    </aside>
  );
}
