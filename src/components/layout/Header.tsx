"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, m, useMotionValueEvent, useScroll } from "motion/react";
import { ChevronDown, Menu, Phone } from "lucide-react";
import { navigation, site, whatsappLink } from "@/content/site";
import { services } from "@/content/services";
import { Logo, LogoMark } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";
import { SmartLink } from "./SmartLink";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [svfOpen, setSvfOpen] = useState(false);
  const svfRef = useRef<HTMLDivElement>(null);

  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(v > 24);
    setHidden(v > 480 && v > prev && !svfOpen);
  });

  // Fermeture du menu « Savoir-faire » : clic extérieur, Échap, changement de page.
  useEffect(() => {
    if (!svfOpen) return;
    const onDown = (e: PointerEvent) => {
      if (!svfRef.current?.contains(e.target as Node)) setSvfOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSvfOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [svfOpen]);

  useEffect(() => {
    // Referme les menus après une navigation.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSvfOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <m.header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500",
          scrolled ? "bg-white/88 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md" : "bg-transparent",
        )}
        style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <div className="container-x flex h-[76px] items-center justify-between gap-6 lg:h-[84px]">
          <SmartLink href="/" className="shrink-0">
            <Logo />
            <span className="sr-only">, accueil</span>
          </SmartLink>

          <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
            <div
              ref={svfRef}
              className="relative"
              onMouseEnter={() => window.matchMedia("(hover: hover)").matches && setSvfOpen(true)}
              onMouseLeave={() => window.matchMedia("(hover: hover)").matches && setSvfOpen(false)}
            >
              <button
                type="button"
                aria-expanded={svfOpen}
                aria-controls="menu-savoir-faire"
                // Souris : le survol a déjà ouvert le menu, le clic le garde ouvert. Clavier (detail = 0) ou tactile : bascule.
                onClick={(e) => setSvfOpen((o) => (e.detail > 0 && window.matchMedia("(hover: hover)").matches ? true : !o))}
                className={cn(navItem, (pathname.startsWith("/savoir-faire") || svfOpen) && "text-rock")}
              >
                Savoir-faire
                <ChevronDown aria-hidden className={cn("size-4 transition-transform duration-300", svfOpen && "rotate-180")} />
              </button>
              <AnimatePresence>
                {svfOpen && (
                  <m.div
                    id="menu-savoir-faire"
                    className="absolute top-full left-1/2 w-[560px] -translate-x-1/2 pt-3"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
                  >
                    <ul className="grid grid-cols-2 gap-1 rounded-xl border border-line bg-white p-2 shadow-[0_24px_60px_-30px_rgba(19,32,26,.35)]">
                      {services.map((s) => (
                        <li key={s.slug}>
                          <SmartLink
                            href={`/savoir-faire/${s.slug}`}
                            className="group flex gap-3 rounded-lg p-3 transition-colors hover:bg-mist"
                          >
                            <LogoMark highlight={s.tile} className="mt-1 w-9 shrink-0 text-rock" />
                            <span>
                              <span className="block font-display text-[0.95rem] font-semibold text-ink group-hover:text-rock">
                                {s.name}
                              </span>
                              <span className="mt-0.5 block text-sm leading-snug text-stone">{s.summary}</span>
                            </span>
                          </SmartLink>
                        </li>
                      ))}
                    </ul>
                  </m.div>
                )}
              </AnimatePresence>
            </div>
            {navigation
              .filter((n) => n.label !== "Savoir-faire")
              .map((item) => (
                <SmartLink
                  key={item.href}
                  href={item.href}
                  className={cn(navItem, pathname === item.href && "text-rock")}
                  aria-current={pathname === item.href ? "page" : undefined}
                >
                  {item.label}
                </SmartLink>
              ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={site.phone.href}
              className="hidden items-center gap-2 font-display text-sm font-semibold text-ink transition-colors hover:text-rock xl:inline-flex"
            >
              <Phone aria-hidden className="size-4" />
              {site.phone.display}
            </a>
            <div className="hidden sm:block">
              <Button href={whatsappLink("Bonjour Rock Atitude, je souhaite un devis.")} external variant="whatsapp" whatsapp>
                Devis WhatsApp
              </Button>
            </div>
            <a
              href={whatsappLink("Bonjour Rock Atitude, je souhaite un devis.")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Demander un devis sur WhatsApp (nouvel onglet)"
              className="grid size-11 place-items-center rounded-full bg-whatsapp text-white sm:hidden"
            >
              <WhatsAppIcon className="size-5" />
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Ouvrir le menu"
              aria-expanded={menuOpen}
              aria-controls="menu-mobile"
              className="grid size-11 place-items-center rounded-full border border-line bg-white/70 text-ink transition-colors hover:border-ink lg:hidden"
            >
              <Menu aria-hidden className="size-5" />
            </button>
          </div>
        </div>
      </m.header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}

const navItem =
  "relative inline-flex items-center gap-1 rounded-md px-3.5 py-2 font-display text-[0.94rem] font-medium text-ink transition-colors hover:text-rock after:absolute after:inset-x-3.5 after:bottom-1 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100";
