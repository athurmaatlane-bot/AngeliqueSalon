import { MessageCircle } from 'lucide-react';
import { priceCategories, whatsappLink, business } from '@/data/site';
import { useReveal } from '@/hooks/useReveal';

export default function Pricing() {
  const { ref, visible } = useReveal();

  return (
    <section id="pricing" className="bg-cream py-24 lg:py-32">
      <div
        ref={ref}
        className={`container-lux reveal ${visible ? 'is-visible' : ''}`}
      >
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="section-eyebrow">Pricing</p>
          <h2 className="section-title">Service Price List</h2>
          <p className="mt-5 text-lg leading-relaxed text-brown/60">
            Prices are tailored to each client&apos;s hair, length and design.
            Reach out for an accurate quote.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {priceCategories.map((cat) => (
            <div
              key={cat.id}
              className="flex flex-col rounded-3xl bg-ivory p-8 shadow-md shadow-brown/5 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-brown/10"
            >
              <h3 className="border-b border-brown/10 pb-4 font-serif text-2xl font-semibold text-brown">
                {cat.title}
              </h3>
              <ul className="mt-6 flex-1 space-y-4">
                {cat.rows.map((row) => (
                  <li
                    key={row.name}
                    className="flex items-baseline justify-between gap-4"
                  >
                    <span className="text-sm text-brown/70">{row.name}</span>
                    <span className="flex-1 border-b border-dotted border-brown/20" />
                    <span className="text-sm font-medium text-brown/80">
                      {row.price}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href={whatsappLink(
                  `Hello ${business.name}! I'd like a price quote for your ${cat.title} services. Could you share the current price list?`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp mt-8 w-full"
              >
                <MessageCircle className="h-4 w-4" />
                Enquire on WhatsApp
              </a>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-brown/50">
          Final pricing depends on length, complexity and styling preferences.
          A confirmed quote is provided after consultation.
        </p>
      </div>
    </section>
  );
}
