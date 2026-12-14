import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

export default function ImageLightbox({ open, src, alt, caption, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open || !src) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8">
      <button type="button" className="absolute inset-0 bg-black/90" aria-label="Close" onClick={onClose} />
      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 z-20 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
        aria-label="Close enlarged image"
      >
        <X className="h-6 w-6" />
      </button>
      <figure className="relative z-10 flex max-h-[90vh] max-w-[min(100%,1200px)] flex-col items-center">
        <img src={src} alt={alt || ''} className="max-h-[85vh] w-auto max-w-full object-contain rounded-lg shadow-2xl" />
        {caption && <figcaption className="mt-3 max-w-prose text-center text-sm text-white/70">{caption}</figcaption>}
      </figure>
    </div>,
    document.body
  );
}