'use client';
import { useEffect, useState } from 'react';
import { useSite } from '@/components/SiteProvider';
import { WhatsApp } from './Icons';
import { usePathname } from 'next/navigation';
import { LANDING_PATHS } from '@/lib/landing';

// "Hi, there! How can I help you?" bubble like the current site; opens WhatsApp.
export default function ChatWidget() {
  const site = useSite();
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => {
    // Don't pop up over the lead forms on the landing pages.
    if (sessionStorage.getItem('chat-closed') || window.innerWidth < 768 || LANDING_PATHS.includes(path)) return;
    const t = setTimeout(() => setOpen(true), 2500);
    return () => clearTimeout(t);
  }, [path]);
  const close = () => { setOpen(false); sessionStorage.setItem('chat-closed', '1'); };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {open && (
        <div className="w-72 overflow-hidden rounded-xl bg-white shadow-2xl" role="dialog" aria-label="Chat with us">
          <div className="flex items-center gap-3 bg-[#0b6e4f] px-4 py-3 text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-lg font-extrabold text-brand">G</span>
            <p className="text-sm font-semibold">{site.name}</p>
            <button onClick={close} className="ml-auto text-lg leading-none text-white/80 hover:text-white" aria-label="Close chat">×</button>
          </div>
          <div className="bg-[#ece5dd] p-4">
            <div className="w-fit rounded-lg rounded-tl-none bg-white px-3 py-2 text-[13px] shadow-sm">
              <p className="text-[11px] font-semibold text-muted">{site.name}</p>
              <p>Hi, there! 👋</p>
              <p>How can I help you?</p>
            </div>
            <a href={`${site.whatsapp}?text=${encodeURIComponent("Hello Get Home Realty, I'd like some help with buying, selling or renting a home.")}`} target="_blank" rel="noopener" className="mt-4 flex items-center justify-center gap-2 rounded-full bg-[#25d366] py-2 text-sm font-semibold text-white hover:brightness-95">
              <WhatsApp className="h-4 w-4" /> Start Chat
            </a>
          </div>
        </div>
      )}
      <button
        onClick={() => (open ? close() : setOpen(true))}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg hover:scale-105"
        aria-label={open ? 'Close chat' : 'Chat with us on WhatsApp'}
        aria-expanded={open}
      >
        <WhatsApp className="h-7 w-7" />
      </button>
    </div>
  );
}
