import { Instagram, Music2, Mail, MapPin, MessageCircle } from 'lucide-react';
import { nav, business, whatsappLink, defaultWhatsAppMessage } from '@/data/site';

export default function Footer() {
  const year = new Date().getFullYear();

  const onNav = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="bg-brown-dark text-ivory/80">
      <div className="container-lux py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 font-serif text-xl font-semibold text-gold-light">
                A
              </span>
              <span className="font-serif text-xl font-semibold text-ivory">
                {business.name}
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ivory/60">
              {business.tagline}. Your beauty, our passion.
            </p>

            <div className="mt-6 flex gap-3">
              <a
                href={whatsappLink(defaultWhatsAppMessage)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-ivory/10 text-ivory transition-colors hover:bg-[#25D366]"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href={business.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-ivory/10 text-ivory transition-colors hover:bg-gold"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={business.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-ivory/10 text-ivory transition-colors hover:bg-gold"
              >
                <Music2 className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${business.email}`}
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-ivory/10 text-ivory transition-colors hover:bg-gold"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-ivory">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <button
                    onClick={() => onNav(item.href)}
                    className="text-sm text-ivory/60 transition-colors hover:text-gold-light"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-ivory">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-ivory/60">
              <li>
                <a
                  href={whatsappLink(defaultWhatsAppMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-gold-light"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={business.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-gold-light"
                >
                  @{business.instagram}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${business.email}`}
                  className="transition-colors hover:text-gold-light"
                >
                  {business.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Location */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-ivory">
              Location
            </h3>
            <a
              href={business.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-start gap-2.5 text-sm text-ivory/60 transition-colors hover:text-gold-light"
            >
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
              <span>{business.location}</span>
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-ivory/10 pt-6">
          <p className="text-center text-xs text-ivory/50">
            © {year} {business.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
