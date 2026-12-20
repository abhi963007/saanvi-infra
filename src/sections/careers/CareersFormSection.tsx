'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SAANVI_CONTACT } from '../../types/site';
import '../contact/contact-cards.css';
import { useRouter } from 'next/navigation';
import { utmLine } from '../../lib/utm';

type FieldKey = 'firstName' | 'lastName' | 'email' | 'phone' | 'role' | 'experience' | 'consent';
type FieldErrors = Partial<Record<FieldKey, string>>;

interface TextFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
}

function TextField({ id, label, value, onChange, error, placeholder, type = 'text', autoComplete, required = true }: TextFieldProps) {
  return (
    <div className="contact-field">
      <label htmlFor={id} className="contact-field-label">
        {label}
        {!required && <span style={{ opacity: 0.6 }}> (optional)</span>}
      </label>
      <input
        className={`contact-input w-input${error ? ' is-error' : ''}`}
        maxLength={200}
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {error && (
        <p id={`${id}-error`} className="contact-field-error">
          {error}
        </p>
      )}
    </div>
  );
}

const ROLES = [
  'Sales & Customer Relations',
  'Site / Civil Engineering',
  'Architecture & Design',
  'Accounts & Finance',
  'Marketing',
  'Administration',
  'Other',
];

export function CareersFormSection() {
  const router = useRouter();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('');
  const [experience, setExperience] = useState('');
  const [resumeLink, setResumeLink] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const clearError = (key: FieldKey) =>
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const copy = { ...prev };
      delete copy[key];
      return copy;
    });

  const bind = (key: FieldKey, setter: (v: string) => void) => (v: string) => {
    setter(v);
    clearError(key);
  };

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (!firstName.trim()) next.firstName = 'Please enter your first name.';
    if (!lastName.trim()) next.lastName = 'Please enter your last name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = 'Please enter a valid email address.';
    if (phone.replace(/\D/g, '').length < 7) next.phone = 'Please enter a valid phone number.';
    if (!role) next.role = 'Please choose the role you are applying for.';
    if (!experience.trim()) next.experience = 'Please enter your years of experience.';
    if (!consent) next.consent = 'Please confirm consent before submitting.';
    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (submitting) return;
    const website = String(new FormData(e.currentTarget).get('website') || '');

    const found = validate();
    if (Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }

    setErrors({});
    setSubmitting(true);
    setStatus('idle');
    try {
      const res = await fetch('/api/careers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName, lastName, email, phone, role, experience, resumeLink,
          message: `${message}${utmLine() ? `\n\n[Source: ${utmLine()}]` : ''}`,
          consent, website,
        }),
      });
      if (!res.ok) {
        setStatus('error');
      } else {
        setStatus('success');
        router.push('/thank-you?form=careers');
        setFirstName('');
        setLastName('');
        setEmail('');
        setPhone('');
        setRole('');
        setExperience('');
        setResumeLink('');
        setMessage('');
        setConsent(false);
      }
    } catch {
      setStatus('error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="section contact-page-section is-in-view">
      <div className="contact-section-container">
        <div className="contact-shell contact-reveal" style={{ '--reveal-delay': '0ms' } as React.CSSProperties}>
          <div className="contact-aside">
            <div>
              <div className="contact-pill">
                <span className="contact-pill-dot" aria-hidden="true" />
                <span className="contact-pill-text">Careers at Saanvi</span>
              </div>
              <h2 className="contact-aside-title">Build Homes That Families Trust</h2>
              <p className="contact-aside-desc">
                Since 2012, Saanvi Infra Properties has delivered 20+ residential projects across Kokapet, Narsingi &amp;
                Manchirevula. If you care about quality and want to grow with a focused team, send us your details and
                our team will contact you when a suitable role opens.
              </p>
            </div>

            <div className="contact-aside-highlights">
              <div className="contact-aside-item">
                <span className="contact-aside-kicker">Call Us</span>
                <div className="contact-aside-links">
                  <a href={SAANVI_CONTACT.phoneSecondaryHref} className="contact-aside-link">
                    +91 9000 111 485
                  </a>
                </div>
              </div>
              <div className="contact-aside-item">
                <span className="contact-aside-kicker">Email Your Resume</span>
                <div className="contact-aside-links">
                  <a href={`mailto:${SAANVI_CONTACT.email}?subject=Job%20Application`} className="contact-aside-link">
                    {SAANVI_CONTACT.email}
                  </a>
                </div>
              </div>
              <div className="contact-aside-item">
                <span className="contact-aside-kicker">Office</span>
                <div className="contact-aside-links">
                  <span className="contact-aside-link">Beside Allu Studios, Kokapet, Hyderabad</span>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-panel w-form">
            <form id="careers-form" className="contact-form" onSubmit={handleSubmit} noValidate>
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
              />
              <div className="contact-form-grid">
                <TextField id="CR-First-Name" label="First Name" placeholder="e.g. Ravi" autoComplete="given-name" value={firstName} onChange={bind('firstName', setFirstName)} error={errors.firstName} />
                <TextField id="CR-Last-Name" label="Last Name" placeholder="e.g. Reddy" autoComplete="family-name" value={lastName} onChange={bind('lastName', setLastName)} error={errors.lastName} />
                <TextField id="CR-Email" label="Email Address" type="email" placeholder="you@example.com" autoComplete="email" value={email} onChange={bind('email', setEmail)} error={errors.email} />
                <TextField id="CR-Phone" label="Phone Number" type="tel" placeholder="+91 98765 43210" autoComplete="tel" value={phone} onChange={bind('phone', setPhone)} error={errors.phone} />
                <div className="contact-field">
                  <label htmlFor="CR-Role" className="contact-field-label">Role Applying For</label>
                  <select
                    id="CR-Role"
                    name="CR-Role"
                    className={`contact-input w-input${errors.role ? ' is-error' : ''}`}
                    aria-invalid={Boolean(errors.role)}
                    aria-describedby={errors.role ? 'CR-Role-error' : undefined}
                    value={role}
                    onChange={(e) => bind('role', setRole)(e.target.value)}
                  >
                    <option value="">Select a role</option>
                    {ROLES.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                  {errors.role && (
                    <p id="CR-Role-error" className="contact-field-error">
                      {errors.role}
                    </p>
                  )}
                </div>
                <TextField id="CR-Experience" label="Experience (Years)" placeholder="e.g. 3" value={experience} onChange={bind('experience', setExperience)} error={errors.experience} />
              </div>

              <TextField id="CR-Resume" label="Resume / LinkedIn Link" type="url" placeholder="Google Drive or LinkedIn link" required={false} value={resumeLink} onChange={setResumeLink} />

              <div className="contact-field">
                <label htmlFor="CR-Message" className="contact-field-label">
                  About You<span style={{ opacity: 0.6 }}> (optional)</span>
                </label>
                <textarea
                  id="CR-Message"
                  name="CR-Message"
                  rows={4}
                  maxLength={2000}
                  placeholder="Current role, key skills, and why you'd like to join Saanvi..."
                  className="contact-input textarea w-input"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <div className="contact-form-footer">
                <div className="contact-consent-wrap">
                  <label className="w-checkbox checkbox-field">
                    <input
                      type="checkbox"
                      id="CR-Consent"
                      required
                      className="w-checkbox-input checkbox"
                      aria-invalid={Boolean(errors.consent)}
                      aria-describedby={errors.consent ? 'CR-Consent-error' : undefined}
                      checked={consent}
                      onChange={(e) => {
                        setConsent(e.target.checked);
                        clearError('consent');
                      }}
                    />
                    <span className="checkbox-label w-form-label">
                      I agree to be contacted about this application. See our <Link href="/privacy-policy" className="consent-privacy-link">Privacy Policy</Link>.
                    </span>
                  </label>
                  {errors.consent && (
                    <p id="CR-Consent-error" className="contact-field-error">
                      {errors.consent}
                    </p>
                  )}
                </div>

                <button type="submit" className="contact-submit-btn" disabled={submitting}>
                  {submitting && <span className="contact-btn-spinner" aria-hidden="true" />}
                  <span>{submitting ? 'Sending...' : 'Submit Application'}</span>
                  {!submitting && <ArrowRight className="contact-link-arrow" size={15} strokeWidth={1.6} aria-hidden="true" />}
                </button>
              </div>
            </form>

            <div className="form-success w-form-done" role="status" style={{ display: status === 'success' ? 'block' : undefined }}>
              <div>Thank you! Your application has been received. Our team will contact you if your profile matches an opening.</div>
            </div>
            <div className="form-error w-form-fail" role="alert" style={{ display: status === 'error' ? 'block' : undefined }}>
              <div className="text-block">
                Something went wrong while submitting the form. Please email your resume to {SAANVI_CONTACT.email}.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
