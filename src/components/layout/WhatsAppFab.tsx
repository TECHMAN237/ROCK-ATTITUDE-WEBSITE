"use client";

import { useState } from "react";
import { AnimatePresence, m, useMotionValueEvent, useScroll } from "motion/react";
import { usePathname } from "next/navigation";
import { site, whatsappLink } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { Ripple } from "@/components/ui/Ripple";

/** Bouton WhatsApp flottant : apparaît après le haut de page, avec des ondes d'eau. */
export function WhatsAppFab() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  const pathname = usePathname();
  useMotionValueEvent(scrollY, "change", (v) => setShow(v > 420));

  if (pathname === "/contact") return null;

  return (
    <AnimatePresence>
      {show && (
        <m.a
          href={whatsappLink("Bonjour Rock Atitude, je souhaite des informations sur vos réalisations.")}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Écrire à ${site.name} sur WhatsApp (nouvel onglet)`}
          className="group fixed z-40 grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-[0_12px_30px_-10px_rgba(11,74,51,.65)] transition-colors hover:bg-forest"
          style={{
            right: "max(1rem, env(safe-area-inset-right, 0px))",
            bottom: "max(1rem, env(safe-area-inset-bottom, 0px))",
          }}
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
          <Ripple className="text-whatsapp" />
          <WhatsAppIcon className="relative size-7" />
          <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-md bg-ink px-3 py-1.5 text-sm font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 md:block">
            Écrivez-nous
          </span>
        </m.a>
      )}
    </AnimatePresence>
  );
}
