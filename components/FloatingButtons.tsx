import React, { useState, useEffect } from 'react';
import { MessageCircle, ArrowUp, UsersRound } from 'lucide-react';

export const FloatingButtons: React.FC = () => {
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const checkScroll = () => setShowTopBtn(window.scrollY > 400);
    window.addEventListener('scroll', checkScroll);
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <>
      <a
        href="https://profile.google/@canalsupremavideos"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Comunidade Suprema: mais de 50 mil seguidores nas redes (abre em nova aba)"
        className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-[max(0.5rem,env(safe-area-inset-left))] z-40 inline-flex min-h-12 max-w-[min(10rem,calc(100vw-9.5rem))] items-center gap-1.5 rounded-2xl border border-[#b99855] bg-[#1a1a2e] px-2.5 py-1.5 leading-tight text-white shadow-lg hover:bg-[#282844] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b99855] sm:bottom-6 sm:left-6 sm:max-w-none sm:gap-2 sm:px-4"
      >
        <UsersRound size={18} className="shrink-0 text-[#f0ce88]" aria-hidden="true" />
        <span>
          <span className="block text-xs font-bold">Comunidade Suprema</span>
          <span className="block text-[10px] text-[#f0ce88]">Mais de 50 mil seguidores</span>
        </span>
      </a>

      {/* Floating Action WhatsApp Button */}
      <div className="floating-contact-actions fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        {showTopBtn && (
          <button
            onClick={scrollToTop}
            className="bg-slate-900/90 text-white p-3 rounded-full shadow-lg backdrop-blur-md border border-white/10 hover:bg-slate-800 transition-all active:scale-95"
            aria-label="Voltar ao topo"
          >
            <ArrowUp size={20} />
          </button>
        )}

        <a
          href="https://wa.me/5541992721004"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#166534] text-white px-4 py-3 rounded-full shadow-xl shadow-emerald-950/20 hover:bg-[#104b27] transition-all hover:scale-105 active:scale-95 flex items-center gap-2.5 font-bold text-xs tracking-wide"
          title="Falar no WhatsApp"
        >
          <MessageCircle size={22} fill="currentColor" className="text-white" />
          <span className="whitespace-nowrap">WhatsApp</span>
        </a>
      </div>
    </>
  );
};
