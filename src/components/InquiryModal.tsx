import { Instagram, Phone, X } from 'lucide-react';
import { PHONE_CONTACTS, SOCIAL_LINKS, WHATSAPP_LINK } from '../utils/contact';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function InquiryModal({ isOpen, onClose }: InquiryModalProps) {
  const [activeTab, setActiveTab] = useState<'contact' | 'enquire'>('contact');
  const [eventDate, setEventDate] = useState('');
  const [budget, setBudget] = useState('');
  const [celebration, setCelebration] = useState('');
  const [isClosing, setIsClosing] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const handleClose = useCallback(() => {
    if (closeTimer.current) return;
    setIsClosing(true);
    closeTimer.current = setTimeout(() => {
      setEventDate('');
      setBudget('');
      setCelebration('');
      closeTimer.current = null;
      onClose();
    }, 220);
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    returnFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeButtonRef.current?.focus();
    setActiveTab('contact');
    setIsClosing(false);
    closeTimer.current = null;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      returnFocusRef.current?.focus();
      window.removeEventListener('keydown', handleKeyDown);
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, [isOpen, onClose, handleClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = [
      'Hello Oscar Wedding Company, I would love to enquire about my celebration.',
      `Wedding / event date: ${eventDate}`,
      `Budget: ${budget}`,
      `About our celebration: ${celebration}`,
    ].join('\n');
    window.open(`${WHATSAPP_LINK}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  const handleDialogKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Tab') return;
    const focusableElements = dialogRef.current?.querySelectorAll<HTMLElement>(
      'button:not(:disabled), a[href], input:not(:disabled), textarea:not(:disabled)',
    );
    if (!focusableElements?.length) {
      event.preventDefault();
      dialogRef.current?.focus();
      return;
    }

    const first = focusableElements[0];
    const last = focusableElements[focusableElements.length - 1];
    if (event.shiftKey && (document.activeElement === first || document.activeElement === dialogRef.current)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || document.activeElement === dialogRef.current)) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#2B2A28]/65 p-4 backdrop-blur-sm transition-opacity duration-200 sm:p-6 ${
        isClosing ? 'opacity-0' : 'opacity-100 animate-hero-fade'
      }`}
      onClick={handleClose}
      onKeyDown={handleDialogKeyDown}
    >
      <div
        className={`relative my-auto max-h-[calc(100dvh-2rem)] w-full max-w-[540px] overflow-y-auto border border-[#E8E2DA] bg-[#FFFFFF] p-6 font-sans text-[#2B2A28] transition-transform duration-200 sm:max-h-[90vh] sm:p-10 ${
          isClosing ? 'translate-y-2' : 'translate-y-0'
        }`}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-sans font-medium uppercase tracking-[0.24em] text-[#77736D]">
              OSCAR WEDDING COMPANY
            </p>
            <h2
              id="inquiry-modal-title"
              className="mt-2 font-serif text-[30px] font-light leading-[1.1] text-[#2B2A28] sm:text-[32px]"
            >
              Let&rsquo;s Tell Your Story.
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={handleClose}
            aria-label="Close contact dialog"
            className="inline-flex min-h-11 min-w-11 items-center justify-end text-[#2B2A28] transition-colors hover:text-[#A8927B]"
          >
            <X className="h-5 w-5 stroke-[1.5]" />
          </button>
        </div>

        <div className="mb-6 grid grid-cols-2 border-b border-[#E8E2DA]" role="tablist" aria-label="Contact options">
          <button
            id="contact-tab"
            type="button"
            role="tab"
            aria-selected={activeTab === 'contact'}
            aria-controls="contact-panel"
            onClick={() => setActiveTab('contact')}
            className={`border-b-2 px-3 py-3 text-[12px] font-sans font-medium tracking-[0.04em] transition-colors ${
              activeTab === 'contact'
                ? 'border-[#A8927B] text-[#2B2A28]'
                : 'border-transparent text-[#77736D] hover:text-[#2B2A28]'
            }`}
          >
            Contact us
          </button>
          <button
            id="enquire-tab"
            type="button"
            role="tab"
            aria-selected={activeTab === 'enquire'}
            aria-controls="enquire-panel"
            onClick={() => setActiveTab('enquire')}
            className={`border-b-2 px-3 py-3 text-[12px] font-sans font-medium tracking-[0.04em] transition-colors ${
              activeTab === 'enquire'
                ? 'border-[#A8927B] text-[#2B2A28]'
                : 'border-transparent text-[#77736D] hover:text-[#2B2A28]'
            }`}
          >
            Enquire
          </button>
        </div>

        {activeTab === 'contact' ? (
          <div id="contact-panel" role="tabpanel" aria-labelledby="contact-tab" className="divide-y divide-[#E8E2DA]">
            {PHONE_CONTACTS.map((phone) => (
              <a
                key={phone.href}
                href={phone.href}
                aria-label={`Call Oscar Wedding Company at ${phone.display}`}
                className="group flex items-center gap-4 py-4 first:pt-1"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E8E2DA] text-[#A8927B] transition-colors group-hover:bg-[#F1ECE7]">
                  <Phone className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-sans font-medium text-[18px] text-[#2B2A28]">Call Us</span>
                  <span className="mt-0.5 block font-sans text-[13px] text-[#77736D]">{phone.display}</span>
                </span>
              </a>
            ))}
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 py-4"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E8E2DA] text-[#A8927B] transition-colors group-hover:bg-[#F1ECE7]">
                <span
                  aria-hidden="true"
                  className="h-4 w-4 bg-current"
                  style={{
                    maskImage: 'url("/icons/whatsapp.png")',
                    maskRepeat: 'no-repeat',
                    maskSize: 'contain',
                    WebkitMaskImage: 'url("/icons/whatsapp.png")',
                    WebkitMaskRepeat: 'no-repeat',
                    WebkitMaskSize: 'contain',
                  }}
                />
              </span>
              <span>
                <span className="block font-sans font-medium text-[18px] text-[#2B2A28]">WhatsApp</span>
                <span className="mt-0.5 block font-sans text-[13px] text-[#77736D]">Chat about your wedding</span>
              </span>
            </a>
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 py-4 last:pb-1"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E8E2DA] text-[#A8927B] transition-colors group-hover:bg-[#F1ECE7]">
                <Instagram className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-sans font-medium text-[18px] text-[#2B2A28]">Instagram</span>
                <span className="mt-0.5 block font-sans text-[13px] text-[#77736D]">Visit our studio profile</span>
              </span>
            </a>
          </div>
        ) : (
          <div id="enquire-panel" role="tabpanel" aria-labelledby="enquire-tab">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="inquiry-date"
                  className="mb-1.5 block text-[10px] font-sans uppercase tracking-[0.2em] text-[#77736D]"
                >
                  Wedding / event date
                </label>
                <input
                  id="inquiry-date"
                  type="date"
                  required
                  value={eventDate}
                  onChange={(event) => setEventDate(event.target.value)}
                  className="w-full border border-[#E8E2DA] bg-white px-3.5 py-2.5 text-[16px] text-[#2B2A28] focus:border-[#A8927B] focus:outline-none sm:text-[13.5px]"
                />
              </div>
              <div>
                <label
                  htmlFor="inquiry-budget"
                  className="mb-1.5 block text-[10px] font-sans uppercase tracking-[0.2em] text-[#77736D]"
                >
                  Budget
                </label>
                <input
                  id="inquiry-budget"
                  type="text"
                  required
                  value={budget}
                  onChange={(event) => setBudget(event.target.value)}
                  placeholder="Your approximate budget"
                  className="w-full border border-[#E8E2DA] bg-white px-3.5 py-2.5 text-[16px] text-[#2B2A28] placeholder:text-[#77736D] focus:border-[#A8927B] focus:outline-none sm:text-[13.5px]"
                />
              </div>
              <div>
                <label
                  htmlFor="inquiry-celebration"
                  className="mb-1.5 block text-[10px] font-sans uppercase tracking-[0.2em] text-[#77736D]"
                >
                  About your celebration
                </label>
                <textarea
                  id="inquiry-celebration"
                  required
                  rows={3}
                  value={celebration}
                  onChange={(event) => setCelebration(event.target.value)}
                  placeholder="Tell us a little about your plans."
                  className="w-full resize-none border border-[#E8E2DA] bg-white px-3.5 py-2.5 text-[16px] text-[#2B2A28] placeholder:text-[#77736D] focus:border-[#A8927B] focus:outline-none sm:text-[13.5px]"
                />
              </div>
              <button
                type="submit"
                className="mt-2 inline-flex h-12 w-full shrink-0 items-center justify-center gap-2.5 bg-[#2B2A28] px-5 text-[12px] font-sans font-medium tracking-[0.04em] text-[#FAF9F6] transition-colors hover:bg-[#2B2A28] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8927B]"
              >
                <img
                  src="/icons/whatsapp.png"
                  alt=""
                  width="32"
                  height="32"
                  className="h-4 w-4 shrink-0 object-contain brightness-0 invert"
                />
                Continue on WhatsApp
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
