import { CheckCircle2, Heart, Sparkles, HandHeart } from 'lucide-react';
import { aboutImage, aboutImageAlt, business } from '@/data/site';
import { useReveal } from '@/hooks/useReveal';

const values = [
  {
    icon: Heart,
    title: 'Passion for Beauty',
    text: 'A genuine love for braiding, hairstyling and nail artistry in every appointment.',
  },
  {
    icon: Sparkles,
    title: 'Quality Craftsmanship',
    text: 'Every braid, style and nail set is finished with meticulous attention to detail.',
  },
  {
    icon: HandHeart,
    title: 'Customer Care',
    text: 'A welcoming, comfortable experience where your preferences always come first.',
  },
];

export default function About() {
  const { ref, visible } = useReveal();

  return (
    <section id="about" className="bg-ivory py-24 lg:py-32">
      <div
        ref={ref}
        className={`container-lux reveal ${visible ? 'is-visible' : ''}`}
      >
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Image side */}
          <div className="relative order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-[2rem] rounded-tr-[5rem] rounded-bl-[5rem] shadow-xl shadow-brown/15">
              <img
                src={aboutImage}
                alt={aboutImageAlt}
                className="h-[460px] w-full object-cover sm:h-[540px]"
                loading="lazy"
              />
            </div>
            {/* decorative ring */}
            <div className="pointer-events-none absolute -right-6 -top-6 -z-10 h-40 w-40 rounded-full border border-gold/30" />
            <div className="pointer-events-none absolute -bottom-6 -left-6 -z-10 h-28 w-28 rounded-full bg-blush/50 blur-xl" />
          </div>

          {/* Text side */}
          <div className="order-1 lg:order-2">
            <p className="section-eyebrow">About {business.name}</p>
            <h2 className="section-title">Your Beauty, Our Passion.</h2>
            <p className="mt-6 text-lg leading-relaxed text-brown/70">
              Welcome to {business.name} — a space where beauty is personal. We
              specialise in hair braiding, hairstyling and nail services, creating
              looks that celebrate you and your natural beauty.
            </p>
            <p className="mt-4 leading-relaxed text-brown/60">
              From the moment you sit in our chair, your comfort and confidence are
              the priority. Every style is tailored to your hair, your features and
              your vision — finished with care, precision and a genuine love for the
              craft.
            </p>

            <div className="mt-10 space-y-5">
              {values.map((v) => (
                <div key={v.title} className="flex items-start gap-4">
                  <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cream text-gold-dark ring-1 ring-gold/20">
                    <v.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="flex items-center gap-2 font-serif text-lg font-semibold text-brown">
                      {v.title}
                      <CheckCircle2 className="h-4 w-4 text-gold" />
                    </h3>
                    <p className="mt-0.5 text-sm text-brown/60">{v.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
