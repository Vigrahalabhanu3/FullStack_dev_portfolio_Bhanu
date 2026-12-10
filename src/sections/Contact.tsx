import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import SectionTitle from '../components/SectionTitle';
import { ArrowRight, Github, Linkedin, Mail, MapPin, Phone, Send, Twitter } from 'lucide-react';
import ContactSubmissionTracker, { SubmissionPhase } from '../components/ContactSubmissionTracker';

const WEBHOOK_URL = 'https://hook.eu1.make.com/4lqtnlc1yq7hlfvmdc76udlop9hrt48y';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<'name' | 'email' | 'subject' | 'message', string>>>({});
  const [sending, setSending] = useState(false);
  const [phase, setPhase] = useState<SubmissionPhase>('idle');
  const [lastSenderName, setLastSenderName] = useState('');
  const [serverMessage, setServerMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (phase === 'completed' || phase === 'error') {
      setPhase('idle');
    }
  };

  const validate = () => {
    const nextErrors: Partial<Record<'name' | 'email' | 'subject' | 'message', string>> = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) nextErrors.subject = 'Please enter a subject.';
    if (!formData.message.trim()) nextErrors.message = 'Please enter a message.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const sendPayload = async (payload: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }) => {
    setSending(true);
    setErrorMessage('');
    setServerMessage('');
    setLastSenderName(payload.name);
    setPhase('step1');

    const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

    try {
      await wait(350);
      setPhase('step2');

      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const rawText = await response.text();
      let parsed: { success?: boolean; message?: string; error?: string } | null = null;
      try {
        parsed = JSON.parse(rawText);
      } catch {
        parsed = null;
      }

      if (response.status !== 200) {
        const apiError =
          parsed?.message ||
          parsed?.error ||
          (rawText ? rawText.slice(0, 140) : '') ||
          `Server returned status ${response.status}`;
        throw new Error(`Request failed (${response.status}): ${apiError}`);
      }

      if (!parsed || parsed.success !== true) {
        throw new Error(
          parsed?.message ||
            parsed?.error ||
            'Unexpected response from server. Message delivery could not be confirmed.',
        );
      }

      setServerMessage(
        parsed.message || 'Your message has been sent successfully. Thank you for contacting me!',
      );
      setPhase('step3');
      await wait(400);

      // Clear the form only after confirmed 200 + success: true
      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
      setPhase('completed');
    } catch (err) {
      setErrorMessage(
        err instanceof Error && err.message
          ? err.message
          : 'Could not reach the server. Please check your connection and retry.',
      );
      setPhase('error');
    } finally {
      setSending(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    await sendPayload({
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    });
  };

  const handleRetry = async () => {
    if (!validate()) return;
    await sendPayload({
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    });
  };

  const contactInfo = [
    {
      icon: <Mail className="h-4 w-4 text-blue-600" />,
      title: 'Email',
      content: 'banuvigrahala@gmail.com',
      link: 'mailto:banuvigrahala@gmail.com',
    },
    {
      icon: <Phone className="h-4 w-4 text-blue-600" />,
      title: 'Phone',
      content: '+91 76719 88410',
      link: 'tel:+917671988410',
    },
    {
      icon: <MapPin className="h-4 w-4 text-blue-600" />,
      title: 'Location',
      content: 'Jangareddy Gudem, Andhra Pradesh, India',
      link: null,
    },
  ];

  const socials = [
    { label: 'GitHub', href: 'https://github.com/Vigrahalabhanu3', icon: Github },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/bhanu-prasad-848003289', icon: Linkedin },
    { label: 'Twitter / X', href: 'https://x.com/bhanu7671988410', icon: Twitter },
  ];

  const fields = [
    { id: 'name', label: 'Name', type: 'text', placeholder: 'Your full name' },
    { id: 'email', label: 'Email', type: 'email', placeholder: 'your@email.com' },
    { id: 'subject', label: 'Subject', type: 'text', placeholder: "What's this about?" },
  ];

  return (
    <div className="section-container" ref={ref}>
      <SectionTitle
        title="Get in Touch"
        highlight="Touch"
        subtitle="Have a project in mind or want to collaborate? Let's talk."
      />

      <div className="contact-modern-shell">
        {/* Contact form */}
        <motion.div
          className="contact-modern-form"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-6">
            <p className="section-label mb-2">
              <Send className="h-3.5 w-3.5" />
              Send a message
            </p>
            <h3 className="text-2xl font-bold tracking-tight text-slate-900">Let’s build something great.</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">Share your idea, a role, or just say hello.</p>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              {fields.map((field, index) => {
                const fieldError = errors[field.id as keyof typeof errors];
                return (
                  <motion.div
                    key={field.id}
                    className={field.id === 'subject' ? 'sm:col-span-2' : ''}
                    initial={{ opacity: 0, y: 12 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: index * 0.07 + 0.1, duration: 0.4 }}
                  >
                    <label htmlFor={field.id} className="mb-1.5 block text-sm font-medium text-slate-700">
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      id={field.id}
                      name={field.id}
                      value={formData[field.id as keyof typeof formData]}
                      onChange={handleChange}
                      required
                      aria-invalid={Boolean(fieldError)}
                      aria-describedby={fieldError ? `${field.id}-error` : undefined}
                      className={`contact-input ${fieldError ? 'border-red-400 focus:border-red-500' : ''}`}
                      placeholder={field.placeholder}
                      autoComplete={field.id === 'email' ? 'email' : field.id === 'name' ? 'name' : 'off'}
                    />
                    {fieldError && (
                      <p id={`${field.id}-error`} className="mt-1 text-xs font-medium text-red-600">{fieldError}</p>
                    )}
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              className="mt-4"
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.28, duration: 0.4 }}
            >
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-slate-700">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
                className={`contact-input resize-none ${errors.message ? 'border-red-400 focus:border-red-500' : ''}`}
                placeholder="Tell me about your project or idea..."
              />
              {errors.message && (
                <p id="message-error" className="mt-1 text-xs font-medium text-red-600">{errors.message}</p>
              )}
            </motion.div>

            <button
              type="submit"
              className="blue-button mt-5 w-full disabled:cursor-not-allowed disabled:opacity-60"
              disabled={sending}
            >
              {sending ? 'Sending Message...' : 'Send Message'}
              <ArrowRight className="h-4 w-4" />
            </button>

            <ContactSubmissionTracker
              phase={phase}
              senderName={lastSenderName}
              serverMessage={serverMessage}
              errorMessage={errorMessage}
              onClose={() => setPhase('idle')}
              onRetry={handleRetry}
            />
          </form>
        </motion.div>

        {/* Contact info */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="contact-modern-aside"
        >
          <div className="contact-modern-details">
            <span className="contact-status"><span />Open to opportunities</span>
            <h3 className="mb-3 mt-7 text-2xl font-bold tracking-tight text-slate-900">Let’s connect.</h3>
            <p className="mb-8 text-sm leading-relaxed text-slate-500">Have a project in mind? Reach out through the form or connect with me directly.</p>
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.title}
                  className="contact-modern-detail"
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: index * 0.07 + 0.2, duration: 0.4 }}
                >
                  <div className="contact-detail-icon">
                    {info.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                      {info.title}
                    </p>
                    {info.link ? (
                      <a
                        href={info.link}
                        className="mt-1 block break-words text-sm font-medium text-slate-700 transition-colors hover:text-blue-600"
                      >
                        {info.content}
                      </a>
                    ) : (
                      <p className="mt-1 text-sm leading-relaxed text-slate-700">{info.content}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Socials */}
          <div className="contact-modern-socials">
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-400">Find me online</h4>
            <div className="flex gap-3">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-social-link"
                  aria-label={label}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
