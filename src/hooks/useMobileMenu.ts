"use client";

import { useEffect, useState } from "react";

type UseMobileMenuOptions = {
  desktopBreakpoint?: number;
  lockBodyScroll?: boolean;
};

export function useMobileMenu(
  options: UseMobileMenuOptions = {},
) {
  const { desktopBreakpoint = 1024, lockBodyScroll = true } = options;
  const [isOpen, setIsOpen] = useState(false);

  const openMenu = () => setIsOpen(true);
  const closeMenu = () => setIsOpen(false);
  const toggleMenu = () => setIsOpen((current) => !current);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= desktopBreakpoint) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [desktopBreakpoint]);

  useEffect(() => {
    if (!lockBodyScroll) {
      return;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = isOpen ? "hidden" : originalOverflow;

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, lockBodyScroll]);

  return {
    isOpen,
    openMenu,
    closeMenu,
    toggleMenu,
  };
}
