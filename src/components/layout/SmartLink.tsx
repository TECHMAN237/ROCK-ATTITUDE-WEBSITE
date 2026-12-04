"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { scrollToHash, useLenis } from "./SmoothScroll";

/**
 * Lien interne qui gère les ancres de l'accueil (« /#savoir-faire ») :
 * défilement fluide si l'on est déjà sur l'accueil, navigation normale sinon.
 */
export function SmartLink({ href, onClick, ...rest }: ComponentProps<typeof Link> & { href: string }) {
  const pathname = usePathname();
  const lenis = useLenis();
  return (
    <Link
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        const [path, hash] = href.split("#");
        if (hash && (path === "" || path === pathname)) {
          if (scrollToHash(hash, lenis)) {
            e.preventDefault();
            history.replaceState(null, "", `#${hash}`);
          }
        }
      }}
      {...rest}
    />
  );
}
