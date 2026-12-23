'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { SAANVI_CONTACT } from '../types/site';
import { utmLine } from '../lib/utm';
import { WhatsAppLink } from './WhatsAppButton';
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
      <WhatsAppLink text={`Hi, I’m interested in ${projectName}`} label={`WhatsApp us about ${projectName}`} />
    </>
  );
}
