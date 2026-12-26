"use client";

import { useLayoutEffect, useState, type RefObject } from "react";

export interface MenuCoords {
  right: number;
  top?: number;
  bottom?: number;
}

export function useAnchoredMenuPosition(
  open: boolean,
  anchorRef: RefObject<HTMLElement | null>,
  menuRef: RefObject<HTMLElement | null>,
  gap = 6,
  fallbackHeight = 132,
) {
  const [coords, setCoords] = useState<MenuCoords | null>(null);

  useLayoutEffect(() => {
    if (!open || !anchorRef.current) return;

    const update = () => {
      const rect = anchorRef.current!.getBoundingClientRect();
      const menuHeight = menuRef.current?.offsetHeight ?? fallbackHeight;
      const spaceBelow = window.innerHeight - rect.bottom;
      const spaceAbove = rect.top;
      const right = Math.max(8, window.innerWidth - rect.right);

      if (spaceBelow < menuHeight + gap + 8 && spaceAbove > spaceBelow) {
        setCoords({ right, bottom: window.innerHeight - rect.top + gap });
      } else {
        setCoords({ right, top: rect.bottom + gap });
      }
    };

    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);

    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
    };
  }, [open, anchorRef, menuRef, gap, fallbackHeight]);

  return { coords, resetCoords: () => setCoords(null) };
}
