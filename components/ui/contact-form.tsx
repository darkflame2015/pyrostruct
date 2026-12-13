'use client';

import React, { useState } from 'react';
import styles from './contact-form.module.css';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setSubmitted(false);
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) {
        throw new Error('Failed to send message');
      }

      setSubmitted(true);

      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      console.error(err);
      setErrorMsg('Your message could not be sent. Please try again or email ');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} method="post" action="/api/contact">
      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="contact-name" className="input-label">Name</label>
          <input
            id="contact-name"
            className="input"
            autoComplete="name"
            name="name"
            type="text"
            placeholder="Your name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="contact-email" className="input-label">Email</label>
          <input
            id="contact-email"
            className="input"
            autoComplete="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-subject" className="input-label">Subject</label>
        <div className={styles.selectWrapper}>
          <select
            id="contact-subject"
            name="subject"
            className={`input ${styles.selectInput}`}
            value={formData.subject}
            onChange={handleChange}
            required
          >
            <option value="" disabled style={{ color: '#000', background: '#fff' }}>Select a topic</option>
            <option value="Website Development" style={{ color: '#000', background: '#fff' }}>Website Development</option>
            <option value="SaaS Application" style={{ color: '#000', background: '#fff' }}>SaaS Application</option>
            <option value="UI/UX Design" style={{ color: '#000', background: '#fff' }}>UI/UX Design</option>
            <option value="Performance Audit" style={{ color: '#000', background: '#fff' }}>Performance Audit</option>
            <option value="General Inquiry" style={{ color: '#000', background: '#fff' }}>General Inquiry</option>
          </select>
          <svg className={styles.selectIcon} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-message" className="input-label">Message</label>
        <textarea
          id="contact-message"
          className="input"
          name="message"
          placeholder="What would you like to build?"
          value={formData.message}
          onChange={handleChange}
          required
          rows={5}
        />
      </div>

      {errorMsg && (
        <div role="alert" style={{ color: '#ffb899', marginTop: '10px', fontSize: '0.9rem' }}>
          {errorMsg}<a className="text-link" href="mailto:sagnik@pyrostruct.in">sagnik@pyrostruct.in</a>.
        </div>
      )}

      <button
        type="submit"
        aria-live="polite"
        className={`btn btn-primary ${styles.submitBtn}`}
        disabled={submitted || isSubmitting}
        style={{ marginTop: '16px' }}
      >
        {submitted ? (
          <>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            Message sent
          </>
        ) : isSubmitting ? (
          <>
            Sending…
          </>
        ) : (
          <>
            Send message
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </>
        )}
      </button>
    </form>
  );
}
