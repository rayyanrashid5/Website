"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { prefersReducedMotion } from "@/lib/animations";

const navItems = [
  { id: "work", label: "Work", number: "01" },
  { id: "services", label: "Services", number: "02" },
  { id: "about", label: "About", number: "03" },
  { id: "contact", label: "Contact", number: "04" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("work");
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((item): item is HTMLElement => Boolean(item));
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.15, 0.35, 0.6] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const menu = menuRef.current;
    if (!menuOpen || !menu) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const main = document.querySelector<HTMLElement>("main");
    const footer = document.querySelector<HTMLElement>("footer");
    if (main) main.inert = true;
    if (footer) footer.inert = true;
    closeButtonRef.current?.focus();

    const rows = menu.querySelectorAll(".editorial-menu-row");
    const context = gsap.context(() => {
      if (prefersReducedMotion()) {
        gsap.set(menu, { clearProps: "all" });
      } else {
        gsap.fromTo(menu, { clipPath: "inset(0 0 100% 0)" }, {
          clipPath: "inset(0 0 0% 0)",
          duration: 0.72,
          ease: "power4.inOut",
        });
        gsap.fromTo(
          ".editorial-menu-header",
          { y: -12, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.45, delay: 0.28, ease: "power3.out" },
        );
        gsap.fromTo(
          rows,
          { y: 38, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.58, stagger: 0.075, delay: 0.28, ease: "power3.out" },
        );
      }
    }, menu);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = Array.from(
        menu.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      context.revert();
      document.body.style.overflow = previousOverflow;
      const main = document.querySelector<HTMLElement>("main");
      const footer = document.querySelector<HTMLElement>("footer");
      if (main) main.inert = false;
      if (footer) footer.inert = false;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = (restoreFocus = false) => {
    const menu = menuRef.current;
    if (!menu || prefersReducedMotion()) {
      setMenuOpen(false);
      if (restoreFocus) window.setTimeout(() => menuButtonRef.current?.focus(), 0);
      return;
    }
    gsap.to(menu, {
      clipPath: "inset(100% 0 0 0)",
      duration: 0.38,
      ease: "power3.inOut",
      onComplete: () => {
        setMenuOpen(false);
        if (restoreFocus) window.setTimeout(() => menuButtonRef.current?.focus(), 0);
      },
    });
  };

  return (
    <>
      <header className="site-header">
        <Link href="#top" className="brand-link" aria-label="WebsitesByRayyan. home">
          <span className="brand-wordmark"><strong>WebsitesByRayyan.</strong></span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? "is-active" : ""}
              aria-current={activeSection === item.id ? "location" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          ref={menuButtonRef}
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="editorial-menu"
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span>{menuOpen ? "Close" : "Menu"}</span>
          {menuOpen ? <X size={19} strokeWidth={1.5} /> : <span className="menu-bars" aria-hidden="true"><i /><i /></span>}
        </button>
      </header>

      <div
        ref={menuRef}
        id="editorial-menu"
        className={`editorial-menu ${menuOpen ? "is-open" : ""}`}
        role="dialog"
        aria-modal={menuOpen ? "true" : undefined}
        aria-label="Website navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="editorial-menu-header">
          <Link href="#top" className="editorial-menu-brand" onClick={() => closeMenu()}>
            WebsitesByRayyan.
          </Link>
          <button
            ref={closeButtonRef}
            type="button"
            className="editorial-menu-close"
            onClick={() => closeMenu(true)}
          >
            Close <X size={20} strokeWidth={1.5} />
          </button>
        </div>
        <nav className="editorial-menu-nav" aria-label="Full-screen navigation">
          {navItems.map((item) => (
            <Link
              key={item.id}
              href={`#${item.id}`}
              className="editorial-menu-row"
              onClick={() => closeMenu()}
            >
              <span>{item.number}</span>
              <strong>{item.label}</strong>
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
