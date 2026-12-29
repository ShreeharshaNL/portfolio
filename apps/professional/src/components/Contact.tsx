import React, { useState } from 'react';
import { personalInfo } from '../config/portfolio';

const ArrowUpRightIcon: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="square"
    aria-hidden="true"
  >
    <path d="M6.5 17.5 17.5 6.5M8.5 6.5h9v9" />
  </svg>
);

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; text: string }>({
    type: null,
    text: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: null, text: '' });

    if (formData.name.trim().length < 2) {
      setStatus({ type: 'error', text: 'Please enter your name.' });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setStatus({ type: 'error', text: 'Please enter a valid email.' });
      return;
    }

    if (formData.message.trim().length < 5) {
      setStatus({ type: 'error', text: 'Please write a short message.' });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = (await response.json().catch(() => ({}))) as { success?: boolean; error?: string };
      if (response.ok && data.success !== false) {
        setStatus({ type: 'success', text: 'Sent. Thanks for reaching out.' });
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus({
          type: 'error',
          text: data.error || `Could not send. Email ${personalInfo.social.email} directly.`,
        });
      }
    } catch {
      try {
        const stored = JSON.parse(localStorage.getItem('shreeharsha_offline_inquiries') || '[]');
        stored.push({ ...formData, timestamp: new Date().toISOString() });
        localStorage.setItem('shreeharsha_offline_inquiries', JSON.stringify(stored));
      } catch {}

      setStatus({
        type: 'success',
        text: `Saved locally. You can also email ${personalInfo.social.email}.`,
      });
      setFormData({ name: '', email: '', message: '' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form" noValidate>
      <label className="field">
        <span className="t-small">Name</span>
        <input
          name="name"
          type="text"
          placeholder="Your name"
          autoComplete="name"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
      </label>

      <label className="field">
        <span className="t-small">Email</span>
        <input
          name="email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
      </label>

      <label className="field">
        <span className="t-small">Message</span>
        <textarea
          name="message"
          placeholder="Internship, project, or question"
          required
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
        />
      </label>

      <div className="flex flex-col items-start gap-3">
        <button className="btn btn--dark" type="submit" disabled={loading}>
          <span>{loading ? 'Sending…' : 'Send message'}</span>
          <ArrowUpRightIcon />
        </button>

        <p
          className="t-small form-status"
          role="status"
          aria-live="polite"
          style={{
            color: status.type === 'error' ? 'var(--signal)' : 'var(--stone)',
          }}
        >
          {status.text}
        </p>
      </div>
    </form>
  );
};
