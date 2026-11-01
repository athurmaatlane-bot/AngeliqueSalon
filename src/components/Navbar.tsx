import { useEffect, useState } from 'react';
import { Menu, X, CalendarHeart } from 'lucide-react';
import { nav, business } from '@/data/site';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const handleNav = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-ivory/90 backdrop-blur-md shadow-sm shadow-brown/5'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-lux flex h-20 items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleNav('#home')}
          className="group flex items-center gap-2.5 focus-visible:outline-none"
          aria-label={`${business.name} — home`}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-cream font-serif text-xl font-semibold text-gold-dark transition-colors duration-300 group-hover:border-gold group-hover:text-brown">
            A
          </span>
          <span className="font-serif text-xl font-semibold tracking-wide text-brown">
            {business.name}
          </span>
        </button>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-9 lg:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <button
                onClick={() => handleNav(item.href)}
                className="relative text-sm font-medium tracking-wide text-brown/80 transition-colors duration-300 hover:text-gold-dark after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button
          onClick={() => handleNav('#contact')}
          className="btn-primary hidden lg:inline-flex"
        >
          <CalendarHeart className="h-4 w-4" />
          Book an Appointment
        </button>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center rounded-full text-brown transition-colors hover:bg-cream lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 top-20 z-40 bg-ivory/98 backdrop-blur-md transition-all duration-300 lg:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="container-lux flex flex-col gap-2 pt-8">
          {nav.map((item) => (
            <button
              key={item.href}
              onClick={() => handleNav(item.href)}
              className="border-b border-brown/10 py-4 text-left font-serif text-2xl font-medium text-brown transition-colors hover:text-gold-dark"
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => handleNav('#contact')}
            className="btn-primary mt-6 w-full"
          >
            <CalendarHeart className="h-4 w-4" />
            Book an Appointment
          </button>
        </div>
      </div>
    </header>
  );
}
