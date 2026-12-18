'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SubaLogo } from '@/components/icons/SubaLogo';
import { CONTACT_EMAIL } from '@/lib/site';
import { navLinks } from '@/lib/nav';

export function Header() {
  const pathname = usePathname();
  // Remember which page the menu was opened on. Navigating to another page
  // therefore closes it automatically, with no effect needed.
  const [openPath, setOpenPath] = useState<string | null>(null);
  const mobileOpen = openPath === pathname;
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // While the mobile menu is open: lock page scroll, move focus into it, keep
  // Tab inside it, and let Escape close it.
  useEffect(() => {
    if (!mobileOpen) return;
    const panel = panelRef.current;
    if (!panel) return;
    const toggle = toggleRef.current;
    const focusable = () => Array.from(panel.querySelectorAll<HTMLElement>('a[href], button'));

    document.body.style.overflow = 'hidden';
    focusable()[0]?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpenPath(null);
        toggle?.focus();
        return;
      }
      if (event.key !== 'Tab') return;
      const items = focusable();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const closeMenu = () => setOpenPath(null);
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-ink/15 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between lg:h-[4.5rem]">
            <Link href="/" className="flex items-center gap-2.5" aria-label="SUBA home">
              <SubaLogo size={38} alt="" />
              <span className="font-display text-xl font-extrabold tracking-tight text-ink">SUBA</span>
            </Link>

            <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  className={`px-3 py-1.5 text-[0.95rem] transition-colors hover:text-green-ink ${
                    isActive(link.href) ? 'font-semibold underline decoration-2 underline-offset-[10px]' : 'font-medium'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                aria-current={pathname === '/contact' ? 'page' : undefined}
                className="ml-3 border border-forest bg-forest px-4 py-1.5 text-[0.95rem] font-semibold text-white transition-colors hover:border-ink hover:bg-ink"
              >
                Contact
              </Link>
            </nav>

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpenPath(mobileOpen ? null : pathname)}
              className="p-2 lg:hidden"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              <div className="flex w-6 flex-col gap-[5px]">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className={`block h-[2px] bg-ink transition-all duration-200 ${
                      mobileOpen ? (i === 0 ? 'translate-y-[7px] rotate-45' : i === 1 ? 'opacity-0' : '-translate-y-[7px] -rotate-45') : ''
                    }`}
                  />
                ))}
              </div>
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && <div className="fixed inset-0 z-40 bg-ink/50 lg:hidden" onClick={closeMenu} aria-hidden="true" />}

      {/* `inert` while closed keeps the menu out of the tab order and the
          accessibility tree, so keyboard users never land on hidden links. */}
      <div
        id="mobile-menu"
        ref={panelRef}
        inert={!mobileOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`fixed bottom-0 right-0 top-0 z-50 w-[290px] bg-white transition-transform duration-200 ease-out lg:hidden ${
          mobileOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-ink/15 p-5">
            <Link href="/" className="flex items-center gap-2" onClick={closeMenu}>
              <SubaLogo size={32} alt="" />
              <span className="font-display text-lg font-extrabold tracking-tight">SUBA</span>
            </Link>
            <button type="button" onClick={closeMenu} className="p-1" aria-label="Close menu">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M4 4L16 16M16 4L4 16" stroke="currentColor" strokeWidth="2" />
              </svg>
            </button>
          </div>

          <nav className="flex flex-1 flex-col overflow-y-auto p-5" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                aria-current={isActive(link.href) ? 'page' : undefined}
                className={`border-b border-ink/15 px-1 py-3.5 font-display text-xl ${isActive(link.href) ? 'font-extrabold text-green-ink' : 'font-bold text-ink'}`}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/contact" onClick={closeMenu} className="mt-5 border border-forest bg-forest px-4 py-3 text-center text-[0.95rem] font-semibold text-white">
              Contact
            </Link>
          </nav>

          <div className="border-t border-ink/15 p-5">
            <p className="meta">Shillong, Meghalaya</p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="meta mt-1 block break-all underline">
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
