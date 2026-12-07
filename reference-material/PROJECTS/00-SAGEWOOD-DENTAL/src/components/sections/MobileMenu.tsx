import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  Menu,
  Phone,
  X,
} from "lucide-react";
import { createPortal } from "react-dom";

import { clinic } from "../../data/clinic";

import { useActiveSection } from "../../hooks/useActiveSection";
import { useBodyScrollLock } from "../../hooks/useBodyScrollLock";
import { useFocusTrap } from "../../hooks/useFocusTrap";

import { Button } from "../ui/Button";

const SECTION_IDS = [
  "home",
  "about",
  "services",
  "why-us",
  "process",
  "team",
  "virtual-tour",
  "testimonials",
  "blog",
  "faq",
  "contact",
] as const;

function isAvailableFocusTarget(
  element: HTMLElement | null,
): element is HTMLElement {
  if (
    element === null ||
    !element.isConnected ||
    element.getClientRects().length === 0 ||
    element.closest("[aria-hidden='true'], [inert]") !== null
  ) {
    return false;
  }

  const style = window.getComputedStyle(element);

  return style.display !== "none" && style.visibility !== "hidden";
}

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [menuTop, setMenuTop] = useState(0);

  const toggleRef = useRef<HTMLButtonElement | null>(null);

  const panelRef = useRef<HTMLDivElement | null>(null);

  const restoreFocusRef = useRef(false);

  const focusReturnRef = useRef<HTMLButtonElement | null>(null);

  const focusTargetIdRef = useRef<string | null>(null);

  const activeSection = useActiveSection(SECTION_IDS);

  const callHref = `tel:${clinic.phone.replace(/[^\d+]/g, "")}`;

  const callLabel =
    `Call ${clinic.name} on ${clinic.phone}`;

  const closeMenu = useCallback((restoreFocus: boolean) => {
    restoreFocusRef.current = restoreFocus;

    if (restoreFocus) {
      focusTargetIdRef.current = null;
    }

    setIsOpen(false);
  }, []);

  const closeMenuForNavigation = useCallback((href: string) => {
    const targetId = href.startsWith("#")
      ? href.slice(1)
      : "";

    focusTargetIdRef.current = targetId || null;
    closeMenu(false);
  }, [closeMenu]);

  const closeMenuWithEscape = useCallback(() => {
    closeMenu(true);
  }, [closeMenu]);

  function toggleMenu(): void {
    if (isOpen) {
      closeMenu(true);
      return;
    }

    const trigger = toggleRef.current;
    focusReturnRef.current = trigger;

    const navbarBottom =
      trigger
        ?.closest(".glass-nav")
        ?.getBoundingClientRect().bottom ?? 0;

    setMenuTop(Math.ceil(navbarBottom + 16));
    setIsOpen(true);
  }

  useBodyScrollLock(isOpen);

  useFocusTrap(
    panelRef,
    isOpen,
    closeMenuWithEscape,
  );

  useEffect(() => {
    if (isOpen) {
      return;
    }

    const shouldRestoreFocus = restoreFocusRef.current;
    restoreFocusRef.current = false;

    const trigger = focusReturnRef.current;
    focusReturnRef.current = null;

    const focusTargetId = focusTargetIdRef.current;
    focusTargetIdRef.current = null;

    if (focusTargetId) {
      const destination =
        document.getElementById(focusTargetId);
      const focusTarget = isAvailableFocusTarget(destination)
        ? destination
        : document.getElementById("main-content");

      if (isAvailableFocusTarget(focusTarget)) {
        if (!focusTarget.hasAttribute("tabindex")) {
          focusTarget.setAttribute("tabindex", "-1");

          const removeTemporaryTabIndex = () => {
            focusTarget.removeAttribute("tabindex");
          };

          focusTarget.addEventListener(
            "blur",
            removeTemporaryTabIndex,
            { once: true },
          );
          focusTarget.focus({ preventScroll: true });

          if (document.activeElement !== focusTarget) {
            focusTarget.removeEventListener(
              "blur",
              removeTemporaryTabIndex,
            );
            removeTemporaryTabIndex();
          }
        } else {
          focusTarget.focus({ preventScroll: true });
        }
      }

      return;
    }

    if (!shouldRestoreFocus || !trigger?.isConnected) {
      return;
    }

    const isUnavailable =
      trigger.disabled ||
      trigger.getClientRects().length === 0 ||
      trigger.closest("[aria-hidden='true'], [inert]") !== null;

    const style = window.getComputedStyle(trigger);

    if (
      isUnavailable ||
      style.display === "none" ||
      style.visibility !== "visible"
    ) {
      return;
    }

    trigger.focus();
  }, [isOpen]);

  return (
    <div className="lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="clinic-mobile-menu"
        onClick={toggleMenu}
        className="relative z-[70] inline-flex h-11 w-11 items-center justify-center rounded-full border border-warmwhite/30 text-warmwhite transition-colors hover:bg-sage/30 focus-visible:outline-warmwhite"
      >
        {isOpen ? (
          <X
            size={21}
            aria-hidden="true"
          />
        ) : (
          <Menu
            size={21}
            aria-hidden="true"
          />
        )}
      </button>

      {isOpen &&
        createPortal(
          <div
            className="fixed inset-x-0 bottom-0 z-[70] overflow-hidden bg-transparent px-3 pb-4 sm:px-5"
            style={{ top: menuTop }}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                closeMenu(true);
              }
            }}
          >
            <div
              id="clinic-mobile-menu"
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              tabIndex={-1}
              className="glass-panel mobile-menu-panel focus-on-dark mx-auto w-full max-w-lg overflow-y-auto rounded-3xl p-5 sm:p-7"
              style={{ maxHeight: `calc(100dvh - ${menuTop}px - 0.5rem)` }}
            >
              <nav aria-label="Mobile main navigation">
                <ul className="space-y-1">
                  {clinic.nav.map((item) => {
                    if ("children" in item) {
                      return (
                        <li key={item.label} className="pt-4">
                          <p className="mb-2 px-4 text-xs font-bold uppercase tracking-[0.2em] text-lightsage">
                            {item.label}
                          </p>

                          <ul className="space-y-1">
                            {item.children.map((child) => {
                              const isActive =
                                child.href.slice(1) === activeSection;

                              return (
                                <li key={child.href}>
                                  <a
                                    href={child.href}
                                    aria-current={
                                      isActive ? "location" : undefined
                                    }
                                    onClick={() =>
                                      closeMenuForNavigation(child.href)
                                    }
                                    className={[
                                      "flex min-h-12 items-center rounded-xl px-4 py-3 text-lg font-medium text-warmwhite transition-colors hover:bg-sage/30",
                                      isActive ? "bg-sage/30" : "",
                                    ]
                                      .filter(Boolean)
                                      .join(" ")}
                                  >
                                    {child.label}
                                  </a>
                                </li>
                              );
                            })}
                          </ul>
                        </li>
                      );
                    }

                    const isActive =
                      item.href.slice(1) === activeSection;

                    return (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          aria-current={
                            isActive ? "location" : undefined
                          }
                          onClick={() =>
                            closeMenuForNavigation(item.href)
                          }
                          className={[
                            "flex min-h-12 items-center rounded-xl px-4 py-3 text-lg font-medium text-warmwhite transition-colors hover:bg-sage/30",
                            isActive ? "bg-sage/30" : "",
                          ]
                            .filter(Boolean)
                            .join(" ")}
                        >
                          {item.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="my-6 h-px bg-warmwhite/20" />

              <div className="flex flex-col gap-3">
                <Button
                  href={callHref}
                  variant="inverse-outline"
                  className="w-full"
                  ariaLabel={callLabel}
                >
                  <Phone
                    size={17}
                    aria-hidden="true"
                  />

                  <span>Call now</span>
                </Button>

                <Button
                  href="#contact"
                  variant="inverse"
                  className="w-full"
                  onClick={() =>
                    closeMenuForNavigation("#contact")
                  }
                >
                  Book appointment
                </Button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}