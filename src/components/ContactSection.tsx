import React, { useEffect, useRef, useState } from 'react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

// Keep TypeScript happy about the global turnstile object
declare global {
  interface Window {
    turnstile?: any;
  }
}

export const ContactSection: React.FC = () => {
  const { t } = useLanguage();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const turnstileWidgetId = useRef<string | null>(null);
  const turnstileRef = useRef<HTMLDivElement | null>(null);

  // Turnstile erst laden, wenn das Formular in die Nähe des Bildschirms kommt –
  // spart beim Seitenaufruf ein großes Skript und einen iFrame.
  const sectionRef = useRef<HTMLElement | null>(null);
  const [nearViewport, setNearViewport] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setNearViewport(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNearViewport(true);
          io.disconnect();
        }
      },
      { rootMargin: '600px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Cloudflare Turnstile laden und rendern, sobald das Formular sichtbar ist.
  // Hängt an `submitted`, damit das Widget nach „Weitere Nachricht senden“ neu erscheint.
  useEffect(() => {
    if (submitted || !nearViewport) return;
    let cancelled = false;

    const renderWidget = () => {
      if (cancelled || !turnstileRef.current || !window.turnstile) return;
      turnstileWidgetId.current = window.turnstile.render(turnstileRef.current, {
        sitekey: '0x4AAAAAAEAF-oKh5yo_JFLx',
        callback: (token: string) => setTurnstileToken(token),
        'error-callback': () => setTurnstileToken(null),
        'expired-callback': () => setTurnstileToken(null),
      });
    };

    const scriptId = 'cf-turnstile-script';
    const existing = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (window.turnstile) {
      renderWidget();
    } else if (existing) {
      existing.addEventListener('load', renderWidget, { once: true });
    } else {
      const script = document.createElement('script');
      script.id = scriptId;
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
      script.async = true;
      script.addEventListener('load', renderWidget, { once: true });
      document.body.appendChild(script);
    }

    return () => {
      cancelled = true;
      if (window.turnstile && turnstileWidgetId.current) {
        try {
          window.turnstile.remove(turnstileWidgetId.current);
        } catch {
          // Widget war bereits entfernt
        }
      }
      turnstileWidgetId.current = null;
      setTurnstileToken(null);
    };
  }, [submitted, nearViewport]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage('');

    try {
      const response = await fetch('https://formspree.io/f/xykrlgvp', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      if (response.ok) {
        // Reset form and show success state
        setFormData({ name: '', email: '', message: '' });
        setSubmitted(true);
      } else {
        // Try to extract a helpful message from the response
        let errMsg = 'Fehler beim Senden der Nachricht.';
        try {
          const data = await response.json();
          if (data && (data.error || data.message)) errMsg = data.error || data.message;
        } catch (e) {
          // ignore json parse errors
        }
        setErrorMessage(errMsg);
      }
    } catch (err) {
      setErrorMessage('Verbindungsfehler. Bitte versuch es später noch einmal.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section ref={sectionRef} id="kontakt" className="py-20 sm:py-28 bg-[#FFF9F3] text-[#4a382c] border-t-2 border-[#a49075]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="border-b-2 border-[#ffcc00] pb-6 space-y-3">
          {t.contact.intro && (
            <p className="text-lg sm:text-xl font-medium text-[#5c4a38]">
              {t.contact.intro}
            </p>
          )}
          <h2 className="font-display text-3xl sm:text-5xl font-black text-[#4a382c] uppercase tracking-tight">
            {t.contact.title}
          </h2>
        </div>

        {submitted ? (
          <div className="p-8 bg-[#4a382c] text-white border-2 border-[#4a382c] space-y-4">
            <div className="flex items-center gap-3 text-[#ffcc00]">
              <CheckCircle2 className="w-8 h-8" />
              <h3 className="font-display text-2xl font-black uppercase">{t.contact.successTitle}</h3>
            </div>
            <p className="text-sm sm:text-base text-white/95 font-sans">
              {t.contact.successDesc}
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setFormData({ name: '', email: '', message: '' });
              }}
              className="bg-[#ffcc00] text-[#4a382c] font-black text-xs uppercase px-6 py-3 transition-colors cursor-pointer border border-[#4a382c]"
            >
              {t.contact.sendAnother}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 font-sans">
            {errorMessage && (
              <div className="p-4 bg-rose-950 text-rose-200 border border-rose-500 text-xs font-bold uppercase flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="contact-name" className="text-xs font-black uppercase tracking-wider text-[#4a382c] block">
                  {t.contact.labelName}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={t.contact.placeholderName}
                  className="w-full bg-white border-2 border-[#4a382c] px-4 py-3 text-sm focus:outline-none focus:border-[#a49075]"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-email" className="text-xs font-black uppercase tracking-wider text-[#4a382c] block">
                  {t.contact.labelEmail}
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder={t.contact.placeholderEmail}
                  className="w-full bg-white border-2 border-[#4a382c] px-4 py-3 text-sm focus:outline-none focus:border-[#a49075]"
                />
              </div>
            </div>

            <div className="space-y-2">
                <label htmlFor="contact-message" className="text-xs font-black uppercase tracking-wider text-[#4a382c] block">
                  {t.contact.labelMessage}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  minLength={10}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={t.contact.placeholderMessage}
                  className="w-full bg-white border-2 border-[#4a382c] p-4 text-sm focus:outline-none focus:border-[#a49075]"
                />
            </div>

            {/* Cloudflare Turnstile widget - placed above the submit button as requested */}
            <div className="pt-2 min-h-[73px]">
              <div ref={turnstileRef} />
            </div>

            <div>
              <button
                type="submit"
                disabled={submitting || !turnstileToken}
                className="bg-[#4a382c] hover:bg-[#36281e] text-white font-black text-xs uppercase px-8 py-4 transition-colors cursor-pointer inline-flex items-center gap-2 border border-[#4a382c]"
              >
                {submitting ? (
                  <span>{t.contact.submitting}</span>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-[#ffcc00]" />
                    <span>{t.contact.submit}</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}

      </div>
    </section>
  );
};

