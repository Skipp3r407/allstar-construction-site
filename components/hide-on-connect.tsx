"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Routes that render standalone (no global header/footer/chrome). */
const standalonePaths = new Set(["/connect"]);

/** Hides the wrapped site chrome on standalone pages like /connect. */
export function HideOnConnect({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname && standalonePaths.has(pathname)) return null;
  return <>{children}</>;
}
