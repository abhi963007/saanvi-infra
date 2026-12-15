'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { SAANVI_CONTACT } from '../types/site';
import { utmLine } from '../lib/utm';
import './project-enquiry.css';

/** Short callback form for a project page, plus a sticky "Enquire Now" bar and a floating WhatsApp button. */
export function ProjectEnquiry({ projectName }: { projectName: string }) {
  const router = useRouter();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [formInView, setFormInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Hide the sticky "Enquire Now" button while the form itself is on screen.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setFormInView(entry.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const waText = encodeURIComponent(`Hi, I’m interested in ${projectName}`);
  const waHref = `https://wa.me/919000111485?text=${waText}`;

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const website = String(new FormData(e.currentTarget).get('website') || '');
    if (!name.trim()) return setError('Please enter your name.');
    if (phone.replace(/\D/g, '').length < 10) return setError('Please enter a valid 10-digit phone number.');
    if (!consent) return setError('Please confirm consent before submitting.');
    setError('');
    setSending(true);
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, project: projectName, consent, website, source: utmLine() }),
      });
      if (!res.ok) throw new Error('failed');
      router.push('/thank-you?form=project');
    } catch {
      setError(`Something went wrong. Please call ${SAANVI_CONTACT.phoneSecondary}.`);
      setSending(false);
    }
  };

  return (
    <>
      <section ref={sectionRef} id="project-enquiry" className="proj-enq" aria-labelledby="proj-enq-title">
        <div className="proj-enq__text">
          <h3 id="proj-enq-title" className="proj-enq__title">Enquire about {projectName}</h3>
          <p className="proj-enq__sub">Leave your name and number and our team will call you back.</p>
        </div>
        <form className="proj-enq__form" onSubmit={submit} noValidate>
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="proj-enq__hp" />
          <label className="proj-enq__field">
            <span>Name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Your name" />
          </label>
          <label className="proj-enq__field">
            <span>Phone</span>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" autoComplete="tel" placeholder="+91 98765 43210" />
          </label>
          <label className="proj-enq__consent">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
            <span>
              I agree to be contacted about this enquiry. See our{' '}
              <Link href="/privacy-policy" className="consent-privacy-link">Privacy Policy</Link>.
            </span>
          </label>
          {error && <p className="proj-enq__error" role="alert">{error}</p>}
          <button type="submit" className="proj-enq__btn" disabled={sending}>
            {sending ? 'Sending…' : 'Request a Callback'}
          </button>
        </form>
      </section>

      {!formInView && (
        <a href="#project-enquiry" className="proj-enq__sticky">
          Enquire Now
        </a>
      )}
      <a href={waHref} target="_blank" rel="noreferrer" className="proj-enq__wa" aria-label={`WhatsApp us about ${projectName}`}>
        <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true" fill="currentColor">
          <path d="M16.04 3C8.86 3 3.03 8.82 3.03 16c0 2.3.6 4.53 1.74 6.5L3 29l6.68-1.75A12.96 12.96 0 0 0 16.04 29C23.2 29 29 23.18 29 16S23.2 3 16.04 3zm0 23.62c-2.02 0-3.99-.54-5.71-1.57l-.41-.24-3.96 1.04 1.06-3.86-.27-.4A10.6 10.6 0 0 1 5.4 16c0-5.86 4.77-10.63 10.64-10.63 5.86 0 10.6 4.77 10.6 10.63 0 5.87-4.76 10.62-10.6 10.62zm5.83-7.96c-.32-.16-1.9-.94-2.19-1.04-.3-.11-.51-.16-.72.16-.21.32-.83 1.04-1.02 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.74-.99-2.38-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.15 3.09 1.31 3.3c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.83.68.77.24 1.47.21 2.02.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.39.19-1.53-.08-.13-.29-.21-.61-.37z" />
        </svg>
      </a>
    </>
  );
}
