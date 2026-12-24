import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { QrCode, Maximize2, X, Copy, Check } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { OrnamentalDivider } from './OrnamentalDivider';

interface QRCodeSectionProps {
  reducedMotion: boolean;
}

/**
 * Displays the original, untouched Location Qr.jpeg file at exact 1:1 aspect ratio
 * with pure white background, generous quiet-zone padding, zero filters, zero overlays,
 * and an optional enlarged scan view for effortless scanning from another device.
 */
export const QRCodeSection: React.FC<QRCodeSectionProps> = ({
  reducedMotion,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isExpanded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsExpanded(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isExpanded]);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(WEDDING_DATA.venue.fullAddress);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = WEDDING_DATA.venue.fullAddress;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
    }
    window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <section
      id="location-qr"
      className="relative mx-auto w-full max-w-2xl px-4 py-12 sm:px-6 sm:py-16"
      aria-labelledby="qr-section-heading"
    >
      <motion.div
        className="royal-panel flex flex-col items-center rounded-3xl px-6 py-10 text-center sm:px-10 sm:py-12"
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: reducedMotion ? 0.1 : 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-[#D0B065]/35 bg-[#D0B065]/10 px-4 py-1 text-[11px] font-medium tracking-[0.22em] text-[#EDD89E] uppercase">
          <QrCode className="h-3.5 w-3.5" />
          <span>Venue Directions</span>
        </div>

        <h2
          id="qr-section-heading"
          className="mt-3 font-display text-2xl font-medium tracking-[0.16em] sm:text-3xl"
        >
          <span className="gold-text">Location QR Code</span>
        </h2>

        <p className="mt-2 max-w-md text-sm leading-relaxed text-[#EFE6D5]/80">
          Scan with your phone camera or QR scanner to view directions to{' '}
          <strong className="font-medium text-[#FAF6EE]">
            {WEDDING_DATA.venue.name}, Uran
          </strong>
          .
        </p>

        <OrnamentalDivider className="my-6 max-w-[240px]" />

        {/* Outer champagne-gold frame — never overlaps the QR image or quiet zone */}
        <div
          className="rounded-2xl p-[2px] shadow-[0_24px_55px_rgba(0,8,24,0.65)]"
          style={{
            background:
              'linear-gradient(145deg, #F6EBD0 0%, #D0B065 30%, #8E6E28 55%, #E8CF8E 85%, #8E6E28 100%)',
          }}
        >
          {/* Crisp pure-white quiet zone mat around untouched original QR */}
          <div className="rounded-[14px] bg-white p-4 sm:p-5">
            <img
              src={WEDDING_DATA.assets.locationQr}
              alt="Venue location QR code for Bharti Banquet Hall, Karanja Road, Next to Devarna Dargah, Uran, Raigad, 400702."
              width={WEDDING_DATA.assets.locationQrSize}
              height={WEDDING_DATA.assets.locationQrSize}
              className="block aspect-square h-[220px] w-[220px] object-contain sm:h-[260px] sm:w-[260px]"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <p className="mt-5 max-w-sm font-serif text-base leading-snug text-[#FAF6EE]/90 sm:text-lg">
          {WEDDING_DATA.venue.fullAddress}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setIsExpanded(true)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D0B065]/55 bg-[#032C6E]/80 px-5 py-2.5 text-xs font-medium tracking-[0.15em] text-[#FAF6EE] uppercase transition-colors hover:border-[#EDD89E] hover:bg-[#07388A]"
          >
            <Maximize2 className="h-3.5 w-3.5 text-[#E8CF8E]" />
            <span>Enlarge to Scan</span>
          </button>

          <button
            type="button"
            onClick={handleCopyAddress}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D0B065]/35 px-5 py-2.5 text-xs font-medium tracking-[0.15em] text-[#E8CF8E] uppercase transition-colors hover:border-[#EDD89E] hover:text-[#FAF6EE]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Address</span>
              </>
            )}
          </button>
        </div>
      </motion.div>

      {/* High-contrast enlarged QR modal for scanning across devices */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            key="qr-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Enlarged venue location QR code"
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#010D22]/94 p-5 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.25 }}
            onClick={() => setIsExpanded(false)}
          >
            <button
              type="button"
              onClick={() => setIsExpanded(false)}
              aria-label="Close enlarged QR code"
              className="fixed right-4 top-4 z-[101] inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#D0B065]/50 bg-[#02193F]/90 text-[#FAF6EE] shadow-lg transition-colors hover:border-[#EDD89E] hover:bg-[#032C6E]"
            >
              <X className="h-5 w-5" />
            </button>

            <motion.div
              className="flex flex-col items-center rounded-3xl bg-white p-6 shadow-[0_30px_90px_rgba(0,0,0,0.85)] sm:p-8"
              initial={reducedMotion ? { opacity: 1 } : { scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { scale: 0.95, opacity: 0 }}
              transition={{ duration: reducedMotion ? 0.1 : 0.26, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={WEDDING_DATA.assets.locationQr}
                alt="Enlarged venue location QR code for Bharti Banquet Hall, Uran, Raigad"
                width={WEDDING_DATA.assets.locationQrSize}
                height={WEDDING_DATA.assets.locationQrSize}
                className="block aspect-square h-[min(78vw,380px)] w-[min(78vw,380px)] object-contain"
              />
              <p className="mt-4 text-center text-xs font-medium tracking-[0.12em] text-[#032C6E] uppercase">
                {WEDDING_DATA.venue.name}, Uran
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
