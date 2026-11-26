'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

const TEXT = 'Shree216events';
const STEP = 160;
const TOTAL = (TEXT.length - 1) * STEP + 1100;

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '#footer-contact', label: 'Contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === '/';

  // intro starts visible only on the home page, so there is no flash of content
  const [state, setState] = useState(isHome ? 'show' : 'hide'); // 'show' | 'out' | 'hide'
  const [run, setRun] = useState(0);
  const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
  const timers = useRef([]);

  const schedule = useCallback(() => {
    timers.current.forEach(clearTimeout);
    const t1 = setTimeout(() => setState('out'), TOTAL);
    const t2 = setTimeout(() => setState('hide'), TOTAL + 750);
    timers.current = [t1, t2];
  }, []);

  // logo click: always replay the intro
  const play = useCallback(() => {
    setRun((r) => r + 1);
    setState('show');
    schedule();
  }, [schedule]);

  // page load: only the home page runs the intro
  useEffect(() => {
    if (isHome) schedule();
    return () => timers.current.forEach(clearTimeout);
  }, [isHome, schedule]);

  // close menu on Escape and when the screen becomes wide
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.innerWidth > 820 && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, []);

    useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <>
      <div id="intro" className={state === 'hide' ? 'hide' : state === 'out' ? 'out' : ''} aria-hidden="true">
        <div className="w" key={run}>
          {state !== 'hide' &&
            TEXT.split('').map((c, i) => (
              <span key={i} style={{ animationDelay: `${i * 0.16}s` }}>{c}</span>
            ))}
        </div>
      </div>

      {open && <div className="m-scrim" onClick={close} aria-hidden="true" />}

     <nav className={`${open ? 'is-open' : ''} ${scrolled ? 'is-scrolled' : ''}`}>
        <button
          className="logo"
          id="logo"
          aria-label="shree216events home"
          onClick={() => { close(); play(); }}
        >
          <span className="brand">shree216events</span>
        </button>

       

           <div className="links">
          {LINKS.map((l) => (
            <a key={l.label} href={l.href} className={pathname === l.href ? 'is-active' : ''}>{l.label}</a>
          ))}
        </div>

        <div className="nav-right">
          <button
            className={`burger${open ? ' on' : ''}`}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="m-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span /><span /><span />
          </button>
        </div>

             <div id="m-menu" className={`m-menu${open ? ' open' : ''}`}>
          {LINKS.map((l) => (
            <a key={l.label} href={l.href} className={pathname === l.href ? 'is-active' : ''} onClick={close}>{l.label}</a>
          ))}
        </div>
      </nav>
    </>
  );
}