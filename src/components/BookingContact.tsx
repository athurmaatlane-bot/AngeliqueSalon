import { useState, type FormEvent } from 'react';
import {
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  Instagram,
  Music2,
  CalendarHeart,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import {
  business,
  hours,
  serviceCategories,
  whatsappLink,
  defaultWhatsAppMessage,
} from '@/data/site';
import { supabase } from '@/lib/supabase';

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  preferredDate: string;
  message: string;
};

type Status = 'idle' | 'submitting' | 'success' | 'error';

const initialForm: FormState = {
  fullName: '',
  email: '',
  phone: '',
  service: '',
  preferredDate: '',
  message: '',
};

export default function BookingContact() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.service) next.service = 'Please choose a service.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (
    field: keyof FormState,
    value: string,
  ) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    const { error } = await supabase.from('enquiries').insert({
      full_name: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim() || null,
      service: form.service,
      preferred_date: form.preferredDate || null,
      message: form.message.trim() || null,
    });

    if (error) {
      setStatus('error');
      return;
    }

    setStatus('success');
    setForm(initialForm);
  };

  return (
    <section id="contact" className="bg-cream py-24 lg:py-32">
      <div className="container-lux">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="section-eyebrow">Booking & Contact</p>
          <h2 className="section-title">Ready for Your Beauty Appointment?</h2>
          <p className="mt-5 text-lg leading-relaxed text-brown/60">
            Send us a message or reach out directly on WhatsApp — we&apos;ll get
            back to you to confirm your appointment.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-5">
          {/* Contact info */}
          <div className="lg:col-span-2">
            <div className="flex flex-col gap-4">
              <ContactCard
                icon={MessageCircle}
                title="WhatsApp"
                value="Chat with us directly"
                href={whatsappLink(defaultWhatsAppMessage)}
                accent
              />
              <ContactCard
                icon={Mail}
                title="Email"
                value={business.email}
                href={`mailto:${business.email}`}
              />
              <ContactCard
                icon={MapPin}
                title="Location"
                value={business.location}
                href={business.mapsUrl}
              />
              <ContactCard
                icon={Instagram}
                title="Instagram"
                value={`@${business.instagram}`}
                href={business.instagramUrl}
              />
              <ContactCard
                icon={Music2}
                title="TikTok"
                value={`@${business.tiktok}`}
                href={business.tiktokUrl}
              />
            </div>

            {/* Business hours */}
            <div className="mt-6 rounded-3xl bg-ivory p-7 shadow-sm">
              <div className="flex items-center gap-2 text-brown">
                <Clock className="h-5 w-5 text-gold-dark" />
                <h3 className="font-serif text-xl font-semibold">Business Hours</h3>
              </div>
              <ul className="mt-4 space-y-2.5">
                {hours.map((h) => (
                  <li
                    key={h.day}
                    className="flex items-baseline justify-between gap-4 border-b border-brown/10 pb-2 last:border-0 last:pb-0"
                  >
                    <span className="text-sm font-medium text-brown/80">
                      {h.day}
                    </span>
                    <span
                      className={`text-sm ${
                        h.time === 'Closed'
                          ? 'text-brown/40'
                          : 'text-brown/70'
                      }`}
                    >
                      {h.time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl bg-ivory p-8 shadow-md shadow-brown/5 sm:p-10"
            >
              {status === 'success' && (
                <div
                  className="mb-6 flex items-start gap-3 rounded-2xl bg-blush/40 p-4 text-brown"
                  role="status"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
                  <div>
                    <p className="font-medium">
                      Thank you — your enquiry has been received.
                    </p>
                    <p className="mt-1 text-sm text-brown/70">
                      We&apos;ll be in touch soon. For a faster response, message
                      us on WhatsApp.
                    </p>
                  </div>
                </div>
              )}

              {status === 'error' && (
                <div
                  className="mb-6 flex items-start gap-3 rounded-2xl bg-red-50 p-4 text-red-700"
                  role="alert"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                  <div>
                    <p className="font-medium">Something went wrong.</p>
                    <p className="mt-1 text-sm">
                      Your enquiry couldn&apos;t be submitted right now. Please
                      try again or reach us on WhatsApp.
                    </p>
                  </div>
                </div>
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  label="Full name"
                  required
                  error={errors.fullName}
                >
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    className="input"
                    placeholder="Jane Doe"
                    aria-invalid={!!errors.fullName}
                  />
                </Field>

                <Field label="Email address" required error={errors.email}>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    className="input"
                    placeholder="jane@email.com"
                    aria-invalid={!!errors.email}
                  />
                </Field>

                <Field label="Phone number">
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    className="input"
                    placeholder="+44 7700 900000"
                  />
                </Field>

                <Field label="Service interested in" required error={errors.service}>
                  <select
                    value={form.service}
                    onChange={(e) => handleChange('service', e.target.value)}
                    className="input"
                    aria-invalid={!!errors.service}
                  >
                    <option value="">Select a service</option>
                    {serviceCategories.map((cat) =>
                      cat.services.map((s) => (
                        <option key={s.name} value={`${cat.title} — ${s.name}`}>
                          {cat.title} — {s.name}
                        </option>
                      )),
                    )}
                  </select>
                </Field>

                <Field label="Preferred appointment date">
                  <input
                    type="date"
                    value={form.preferredDate}
                    onChange={(e) =>
                      handleChange('preferredDate', e.target.value)
                    }
                    className="input"
                  />
                </Field>

                <div className="sm:col-span-2">
                  <Field label="Additional message">
                    <textarea
                      value={form.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      rows={4}
                      className="input resize-none"
                      placeholder="Tell us a little about what you're looking for…"
                    />
                  </Field>
                </div>
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="btn-primary mt-6 w-full disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending…
                  </>
                ) : (
                  <>
                    <CalendarHeart className="h-4 w-4" />
                    Send Enquiry
                  </>
                )}
              </button>

              <p className="mt-4 text-center text-xs text-brown/50">
                Your details are only used to respond to your enquiry.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactCard({
  icon: Icon,
  title,
  value,
  href,
  accent,
}: {
  icon: typeof MessageCircle;
  title: string;
  value: string;
  href: string;
  accent?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group flex items-center gap-4 rounded-2xl p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${
        accent
          ? 'bg-[#25D366]/10 ring-1 ring-[#25D366]/30 hover:bg-[#25D366]/15'
          : 'bg-ivory hover:bg-blush/30'
      }`}
    >
      <span
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
          accent ? 'bg-[#25D366] text-white' : 'bg-cream text-gold-dark'
        }`}
      >
        <Icon className="h-5 w-5" />
      </span>
      <span>
        <span className="block text-xs uppercase tracking-widest text-brown/50">
          {title}
        </span>
        <span className="block font-medium text-brown group-hover:text-gold-dark">
          {value}
        </span>
      </span>
    </a>
  );
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-brown/80">
        {label}
        {required && <span className="ml-0.5 text-gold-dark">*</span>}
      </span>
      {children}
      {error && (
        <span className="mt-1 block text-xs text-red-600">{error}</span>
      )}
    </label>
  );
}
