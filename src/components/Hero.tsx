import { ArrowRight, CalendarHeart, Star } from 'lucide-react';
import { heroImage, business } from '@/data/site';

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-cream pt-20">
      {/* soft decorative blobs */}
      <div className="pointer-events-none absolute -right-32 -top-24 h-96 w-96 rounded-full bg-blush/40 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />

      <div className="container-lux relative grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
        {/* Text */}
        <div className="animate-fade-up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-ivory/70 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-gold-dark ring-1 ring-gold/20">
            <Star className="h-3.5 w-3.5 fill-gold text-gold" />
            Luxury Beauty Studio
          </div>

          <h1 className="font-serif text-5xl font-semibold leading-[1.05] text-brown sm:text-6xl lg:text-7xl">
            Beauty Begins
            <br />
            <span className="italic text-gold-dark">With You.</span>
          </h1>

          <p className="mt-6 max-w-md text-lg leading-relaxed text-brown/70">
            Beautiful braids. Stunning hairstyles. Flawless nails. Your beauty,
            our passion.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <button
              onClick={() =>
                document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="btn-primary"
            >
              Explore Our Services
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={() =>
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="btn-outline"
            >
              <CalendarHeart className="h-4 w-4" />
              Book Your Appointment
            </button>
          </div>

          {/* trust row */}
          <div className="mt-12 flex items-center gap-8">
            <div>
              <p className="font-serif text-3xl font-semibold text-gold-dark">3</p>
              <p className="text-xs uppercase tracking-widest text-brown/50">Signature Services</p>
            </div>
            <div className="h-10 w-px bg-brown/15" />
            <div>
              <p className="font-serif text-3xl font-semibold text-gold-dark">100%</p>
              <p className="text-xs uppercase tracking-widest text-brown/50">Tailored to You</p>
            </div>
            <div className="h-10 w-px bg-brown/15" />
            <div>
              <p className="font-serif text-3xl font-semibold text-gold-dark">By Appointment</p>
              <p className="text-xs uppercase tracking-widest text-brown/50">{business.name}</p>
            </div>
          </div>
        </div>

        {/* Image */}
        <div className="relative animate-scale-in">
          <div className="relative overflow-hidden rounded-[2rem] rounded-tl-[5rem] rounded-br-[5rem] shadow-2xl shadow-brown/20">
            <img
              src={heroImage}
              alt="Woman wearing an intricate braided hairstyle"
              className="h-[420px] w-full object-cover sm:h-[520px] lg:h-[600px]"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brown/30 via-transparent to-transparent" />
          </div>

          {/* floating card */}
          <div className="absolute -bottom-6 -left-4 hidden rounded-2xl bg-ivory/95 px-6 py-5 shadow-xl shadow-brown/15 backdrop-blur sm:block lg:-left-10">
            <p className="font-serif text-lg font-semibold text-brown">Braids · Hair · Nails</p>
            <p className="mt-1 text-sm text-brown/60">All your beauty, one studio.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
