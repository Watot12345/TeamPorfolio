import { useRef, useState } from 'react';
import { SectionHeading } from '../ui/SectionHeading';
import { SketchBox } from '../ui/SketchBox';
import { Mail, Send, ExternalLink } from 'lucide-react';
import { GitHubIcon } from '../ui/BrandIcons';

const CONTACT_EMAIL = 'joshuaarncel@gmail.com';
const KRYPTON_FB_URL = 'https://www.facebook.com/profile.php?id=61593412577165';
const TEAM_GITHUB_URL = 'https://github.com/Watot12345';

type FieldName = 'name' | 'email' | 'subject' | 'message';

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [invalidFields, setInvalidFields] = useState<Partial<Record<FieldName, boolean>>>({});

  const syncFieldAria = (el: HTMLInputElement | HTMLTextAreaElement) => {
    const fieldName = el.name as FieldName;
    if (!fieldName) return;
    const isInvalid = el.matches(':user-invalid') || !el.validity.valid;
    setInvalidFields((prev) =>
      prev[fieldName] === isInvalid ? prev : { ...prev, [fieldName]: isInvalid }
    );
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    if (!form.checkValidity()) {
      const nextInvalid: Partial<Record<FieldName, boolean>> = {};
      const controls = Array.from(
        form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea')
      );
      let firstBad: HTMLInputElement | HTMLTextAreaElement | undefined;
      for (const ctrl of controls) {
        const bad = !ctrl.validity.valid;
        nextInvalid[ctrl.name as FieldName] = bad;
        if (bad && !firstBad) firstBad = ctrl;
      }
      setInvalidFields(nextInvalid);
      firstBad?.focus();
      return;
    }

    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const subject = String(data.get('subject') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    const body = `From: ${name} (${email})\n\n${message}`;
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  };

  return (
    <section className="section" id="contact">
      <div className="container container--narrow">
        <SectionHeading
          eyebrow="// Get In Touch"
          heading="Let's build something real."
          body="Reach out directly by email or draft a message below — submitting opens your email app pre-filled so nothing gets lost."
          center
        />

        {/* Direct channels */}
        <div className="contact-channels">
          <a href={`mailto:${CONTACT_EMAIL}`} className="contact-channel-link">
            <Mail size={16} aria-hidden="true" />
            <span>{CONTACT_EMAIL}</span>
          </a>
          <a
            href={KRYPTON_FB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-channel-link"
          >
            <ExternalLink size={16} aria-hidden="true" />
            <span>Krypton Dev on Facebook</span>
          </a>
          <a
            href={TEAM_GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-channel-link"
          >
            <GitHubIcon size={16} />
            <span>GitHub</span>
          </a>
        </div>

        <SketchBox variant="line" seed={80} className="contact-form-box">
          <form ref={formRef} className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  required
                  autoComplete="name"
                  aria-invalid={invalidFields.name ? 'true' : 'false'}
                  aria-describedby={invalidFields.name ? 'contact-name-error' : undefined}
                  onBlur={(e) => syncFieldAria(e.currentTarget)}
                  onChange={(e) => {
                    if (invalidFields.name) syncFieldAria(e.currentTarget);
                  }}
                />
                <p id="contact-name-error" className="form-error">
                  Please enter your name.
                </p>
              </div>
              <div className="form-group">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                  aria-invalid={invalidFields.email ? 'true' : 'false'}
                  aria-describedby={invalidFields.email ? 'contact-email-error' : undefined}
                  onBlur={(e) => syncFieldAria(e.currentTarget)}
                  onChange={(e) => {
                    if (invalidFields.email) syncFieldAria(e.currentTarget);
                  }}
                />
                <p id="contact-email-error" className="form-error">
                  Enter an email address in the format you@example.com.
                </p>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="What's this about?"
                required
                aria-invalid={invalidFields.subject ? 'true' : 'false'}
                aria-describedby={invalidFields.subject ? 'contact-subject-error' : undefined}
                onBlur={(e) => syncFieldAria(e.currentTarget)}
                onChange={(e) => {
                  if (invalidFields.subject) syncFieldAria(e.currentTarget);
                }}
              />
              <p id="contact-subject-error" className="form-error">
                Please add a short subject.
              </p>
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Tell us about your project, scope, and timeline..."
                required
                aria-invalid={invalidFields.message ? 'true' : 'false'}
                aria-describedby={invalidFields.message ? 'contact-message-error' : undefined}
                onBlur={(e) => syncFieldAria(e.currentTarget)}
                onChange={(e) => {
                  if (invalidFields.message) syncFieldAria(e.currentTarget);
                }}
              />
              <p id="contact-message-error" className="form-error">
                Please include a message about your project.
              </p>
            </div>

            <button type="submit" className="form-submit">
              <Send size={16} aria-hidden="true" />
              Open Email Draft
            </button>
          </form>
        </SketchBox>
      </div>
    </section>
  );
}
