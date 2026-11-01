import { ArrowRight } from 'lucide-react';
import { serviceCategories, whatsappLink, business } from '@/data/site';
import { useReveal } from '@/hooks/useReveal';

export default function Services() {
  const { ref, visible } = useReveal();

  return (
    <section id="services" className="bg-cream py-24 lg:py-32">
      <div
        ref={ref}
        className={`container-lux reveal ${visible ? 'is-visible' : ''}`}
      >
        {/* heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="section-eyebrow">What We Offer</p>
          <h2 className="section-title">Our Signature Services</h2>
          <p className="mt-5 text-lg leading-relaxed text-brown/60">
            Three dedicated areas of expertise, each delivered with care,
            precision and a personal touch.
          </p>
        </div>

        {/* cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {serviceCategories.map((cat) => (
            <article
              key={cat.id}
              className="group flex flex-col overflow-hidden rounded-3xl bg-ivory shadow-md shadow-brown/5 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-brown/10"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brown/40 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-40" />
                <div className="absolute bottom-0 left-0 p-6">
                  <h3 className="font-serif text-2xl font-semibold text-ivory drop-shadow">
                    {cat.title}
                  </h3>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-7">
                <p className="text-sm leading-relaxed text-brown/70">{cat.blurb}</p>

                <ul className="mt-6 space-y-3">
                  {cat.services.map((s) => (
                    <li key={s.name} className="flex items-start gap-3">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                      <div>
                        <p className="text-sm font-medium text-brown">{s.name}</p>
                        <p className="text-sm text-brown/55">{s.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>

                <a
                  href={whatsappLink(
                    `Hello ${business.name}! I'm interested in your ${cat.title} services. Could you share more details and availability?`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp mt-7 w-full"
                >
                  Enquire on WhatsApp
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
