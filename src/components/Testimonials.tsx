import { Star, Quote } from 'lucide-react';
import { testimonials } from '@/data/site';
import { useReveal } from '@/hooks/useReveal';

export default function Testimonials() {
  const { ref, visible } = useReveal();

  return (
    <section className="bg-ivory py-24 lg:py-32">
      <div
        ref={ref}
        className={`container-lux reveal ${visible ? 'is-visible' : ''}`}
      >
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="section-eyebrow">Kind Words</p>
          <h2 className="section-title">What Clients Say</h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure
              key={i}
              className="relative flex flex-col rounded-3xl bg-cream p-8 shadow-md shadow-brown/5"
            >
              <Quote className="h-10 w-10 text-gold/30" />
              <div className="mt-4 flex gap-1">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star
                    key={s}
                    className="h-4 w-4 fill-gold text-gold"
                    aria-hidden
                  />
                ))}
              </div>
              <blockquote className="mt-5 flex-1 text-brown/70 leading-relaxed">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 border-t border-brown/10 pt-4">
                <p className="font-serif text-lg font-semibold text-brown">
                  {t.name}
                </p>
                <p className="text-sm text-gold-dark">{t.service}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
