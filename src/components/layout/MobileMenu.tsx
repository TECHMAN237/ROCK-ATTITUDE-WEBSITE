"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, m } from "motion/react";
import { Mail, Phone, X } from "lucide-react";
import { site, whatsappLink } from "@/content/site";
import { services } from "@/content/services";
import { LogoMark } from "@/components/brand/Logo";
import { FacebookIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { SmartLink } from "./SmartLink";
import { useLenis } from "./SmoothScroll";

const links = [
  { label: "Accueil", href: "/" },
  { label: "Réalisations", href: "/realisations" },
  { label: "Vrai ou faux ?", href: "/#vrai-ou-faux" },
  { label: "Contact", href: "/contact" },
];

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [open, onClose, lenis]);

  return (
    <AnimatePresence>
      {open && (
        <m.div
          id="menu-mobile"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="on-dark fixed inset-0 z-[70] overflow-y-auto bg-forest text-white lg:hidden"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        >
          <LogoMark className="pointer-events-none absolute -right-16 -bottom-10 w-[130%] text-white opacity-[0.04]" />
          <div className="container-x relative flex min-h-full flex-col pt-[calc(env(safe-area-inset-top,0px)+1rem)] pb-[calc(env(safe-area-inset-bottom,0px)+2rem)]">
            <div className="flex h-[60px] items-center justify-between">
              <span className="font-display text-sm text-white/70">Menu</span>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Fermer le menu"
                className="grid size-11 place-items-center rounded-full border border-white/25 transition-colors hover:bg-white hover:text-forest"
              >
                <X aria-hidden className="size-5" />
              </button>
            </div>

            <nav aria-label="Navigation mobile" className="mt-8">
              <ul className="space-y-1">
                {links.map((l, i) => (
                  <m.li
                    key={l.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + i * 0.06, duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
                  >
                    <SmartLink href={l.href} onClick={onClose} className="block py-1.5 font-display text-[2.1rem] font-semibold tracking-tight">
                      {l.label}
                    </SmartLink>
                  </m.li>
                ))}
              </ul>
              <m.p
                className="mt-8 text-sm text-white/60"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                Savoir-faire
              </m.p>
              <ul className="mt-3 grid gap-2">
                {services.map((s, i) => (
                  <m.li
                    key={s.slug}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.05 }}
                  >
                    <SmartLink href={`/savoir-faire/${s.slug}`} onClick={onClose} className="flex items-center gap-3 py-1 text-lg">
                      <LogoMark highlight={s.tile} className="w-8 text-white" />
                      {s.name}
                    </SmartLink>
                  </m.li>
                ))}
              </ul>
            </nav>

            <div className="mt-auto grid gap-3 pt-10 text-[0.95rem]">
              <a
                href={whatsappLink("Bonjour Rock Atitude, je souhaite un devis.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-md bg-whatsapp px-5 py-3.5 font-display font-semibold"
              >
                <WhatsAppIcon className="size-5" /> Devis sur WhatsApp
              </a>
              <a href={site.phone.href} className="inline-flex items-center gap-3 py-1">
                <Phone aria-hidden className="size-4 text-sand" /> {site.phone.international}
              </a>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-3 py-1 break-all">
                <Mail aria-hidden className="size-4 shrink-0 text-sand" /> {site.email}
              </a>
              <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 py-1">
                <FacebookIcon className="size-4 text-sand" /> Suivre nos chantiers sur Facebook
              </a>
            </div>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
