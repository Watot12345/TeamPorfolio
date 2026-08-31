import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { SketchBox } from '../ui/SketchBox';
import { Send, CheckCircle } from 'lucide-react';

export function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    // Placeholder: replace with real backend (e.g. Resend) when ready
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1200);
  };

  return (
    <section className="section" id="contact">
      <div className="container container--narrow">
        <SectionHeading
          eyebrow="// Get In Touch"
          heading="Let's build something great."
          body="Tell us about your project. We read every message and respond within 24 hours."
          center
        />

        <AnimatePresence mode="wait">
          {sent ? (
            <motion.div
              key="success"
              className="contact-success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              <CheckCircle size={48} strokeWidth={1.5} />
              <h3>Message received!</h3>
              <p>We'll be in touch within 24 hours. Talk soon.</p>
            </motion.div>
          ) : (
            <motion.div key="form" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <SketchBox variant="line" seed={80} className="contact-form-box">
                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="contact-name">Name</label>
                      <input
                        id="contact-name"
                        type="text"
                        placeholder="Your name"
                        required
                        autoComplete="name"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="contact-email">Email</label>
                      <input
                        id="contact-email"
                        type="email"
                        placeholder="you@example.com"
                        required
                        autoComplete="email"
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-subject">Subject</label>
                    <input
                      id="contact-subject"
                      type="text"
                      placeholder="What's this about?"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-message">Message</label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      placeholder="Tell us about your project, budget, and timeline..."
                      required
                    />
                  </div>
                  <button type="submit" className="form-submit" disabled={loading}>
                    {loading ? (
                      <span className="form-submit-loading">Sending…</span>
                    ) : (
                      <>
                        <Send size={16} />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              </SketchBox>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
