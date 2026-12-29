'use client';

import React, { useState } from 'react';
import { Mail, Copy, Check, ArrowUpRight, Send } from 'lucide-react';
import { profileData } from '@/data/profile';
import {
  validateInquiryForm,
  buildFormattedInquiryBody,
} from '@/lib/contact';
import { Magnetic } from '@/components/ui/MagneticButton';
import { soundController } from '@/lib/sound';
import { cn } from '@/lib/utils';

const INQUIRY_TYPES = [
  'Internship Opportunity',
  'Technical Collaboration',
  'General Inquiry',
];

export function ContactSection() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    inquiryType: 'Internship Opportunity',
    organizationOrRole: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [preparedMail, setPreparedMail] = useState(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const [messageCopied, setMessageCopied] = useState(false);

  const handleCopyEmail = async () => {
    soundController.playSubtleTick(600);
    try {
      await navigator.clipboard.writeText(profileData.contact.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleCopyFormattedDraft = async () => {
    if (!preparedMail) return;
    soundController.playSubtleTick(620);
    try {
      await navigator.clipboard.writeText(
        `To: ${profileData.contact.email}\nSubject: ${preparedMail.subject}\n\n${preparedMail.bodyText}`
      );
      setMessageCopied(true);
      setTimeout(() => setMessageCopied(false), 3000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateInquiryForm(formState);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      soundController.playSubtleTick(320);
      setPreparedMail(null);
      return;
    }

    soundController.playSubtleTick(680);
    const formatted = buildFormattedInquiryBody(formState);
    setPreparedMail(formatted);

    window.location.href = formatted.mailtoHref;
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="contact-section"
    >
      <div className="container">
        <div className="contact-grid">
          <div className="contact-left">
            <div className="section-header-copy">
              <p className="section-kicker">
                05. CONTACT &amp; INTERNSHIP INQUIRY
              </p>
              <h2 id="contact-heading" className="contact-heading">
                Looking for a frontend developer intern?
              </h2>
              <p className="section-subtitle">
                Reach out regarding paid Frontend Developer Internship roles,
                codebase discussions, or collaborative student engineering
                projects via email or LinkedIn.
              </p>
            </div>

            <div className="contact-email-card">
              <p className="about-meta-label">PRIMARY EMAIL ADDRESS</p>
              <a
                href={`mailto:${profileData.contact.email}`}
                className="contact-email-link focus-ring"
              >
                {profileData.contact.email}
              </a>

              <div className="flex-row-wrap-3">
                <a
                  href={`mailto:${profileData.contact.email}`}
                  onClick={() => soundController.playSubtleTick(580)}
                  className="docs-btn-red focus-ring"
                >
                  <Mail className="icon-35" aria-hidden="true" />
                  <span>Open Email App</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="docs-btn-outline focus-ring"
                >
                  {emailCopied ? (
                    <>
                      <Check
                        className="icon-35 text-accent"
                        aria-hidden="true"
                      />
                      <span className="text-accent fw-semibold">
                        Copied Address
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="icon-35" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="contact-socials-card">
              <a
                href={profileData.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-row"
              >
                <div className="min-w-0">
                  <p className="about-meta-label">GITHUB</p>
                  <p className="contact-social-val">github.com/DirishamKamesh</p>
                </div>
                <ArrowUpRight
                  className="icon-4 text-secondary"
                  aria-hidden="true"
                />
              </a>

              <a
                href={profileData.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-row"
              >
                <div className="min-w-0">
                  <p className="about-meta-label">LINKEDIN</p>
                  <p className="contact-social-val">
                    linkedin.com/in/dirishamkamesh
                  </p>
                </div>
                <ArrowUpRight
                  className="icon-4 text-secondary"
                  aria-hidden="true"
                />
              </a>

              <a
                href={profileData.contact.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-row"
              >
                <div className="min-w-0">
                  <p className="about-meta-label">
                    LEETCODE (@{profileData.contact.leetcodeHandle})
                  </p>
                  <p className="contact-social-val">
                    leetcode.com/u/{profileData.contact.leetcodeHandle}
                  </p>
                </div>
                <ArrowUpRight
                  className="icon-4 text-secondary"
                  aria-hidden="true"
                />
              </a>

              <a
                href={profileData.contact.codechefUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-row"
              >
                <div className="min-w-0">
                  <p className="about-meta-label">
                    CODECHEF (@{profileData.contact.codechefHandle})
                  </p>
                  <p className="contact-social-val">
                    codechef.com/users/{profileData.contact.codechefHandle}
                  </p>
                </div>
                <ArrowUpRight
                  className="icon-4 text-secondary"
                  aria-hidden="true"
                />
              </a>

              <a
                href={profileData.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-row"
              >
                <div className="min-w-0">
                  <p className="about-meta-label">
                    INSTAGRAM (@{profileData.contact.instagramHandle})
                  </p>
                  <p className="contact-social-val">
                    instagram.com/{profileData.contact.instagramHandle}
                  </p>
                </div>
                <ArrowUpRight
                  className="icon-4 text-secondary"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <div className="contact-right contact-form-card">
            <div className="contact-form-head">
              <div>
                <h3 className="font-display text-2xl fw-bold text-primary">
                  Send a direct message
                </h3>
                <p className="text-xs text-secondary">
                  Validates your details and prepares a formatted email draft
                  for{' '}
                  <span className="font-mono fw-semibold text-accent break-all">
                    {profileData.contact.email}
                  </span>
                  .
                </p>
              </div>
              <span className="font-mono text-xs fw-semibold text-tech">
                MAILTO COMPOSER
              </span>
            </div>

            <form onSubmit={handleSubmit} noValidate className="contact-form">
              <div className="contact-field">
                <label className="contact-label">INQUIRY CATEGORY</label>
                <div
                  role="group"
                  aria-label="Select inquiry category"
                  className="contact-cat-grid"
                >
                  {INQUIRY_TYPES.map((type) => {
                    const active = formState.inquiryType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          soundController.playSubtleTick(520);
                          setFormState((prev) => ({
                            ...prev,
                            inquiryType: type,
                          }));
                        }}
                        className={cn(
                          'contact-cat-btn focus-ring',
                          active && 'is-active'
                        )}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="contact-row-2">
                <div className="contact-field">
                  <label htmlFor="inquiry-name" className="contact-label">
                    YOUR NAME <span className="text-red">*</span>
                  </label>
                  <input
                    id="inquiry-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={formState.name}
                    onChange={(e) => {
                      setFormState((prev) => ({
                        ...prev,
                        name: e.target.value,
                      }));
                      if (errors.name) {
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }
                    }}
                    placeholder="e.g. Priya Sharma"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name ? 'inquiry-name-error' : undefined
                    }
                    className="contact-input"
                  />
                  {errors.name && (
                    <p
                      id="inquiry-name-error"
                      role="alert"
                      className="contact-error"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="contact-field">
                  <label htmlFor="inquiry-email" className="contact-label">
                    YOUR EMAIL <span className="text-red">*</span>
                  </label>
                  <input
                    id="inquiry-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={formState.email}
                    onChange={(e) => {
                      setFormState((prev) => ({
                        ...prev,
                        email: e.target.value,
                      }));
                      if (errors.email) {
                        setErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    placeholder="name@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? 'inquiry-email-error' : undefined
                    }
                    className="contact-input"
                  />
                  {errors.email && (
                    <p
                      id="inquiry-email-error"
                      role="alert"
                      className="contact-error"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="contact-field">
                <label
                  htmlFor="inquiry-org"
                  className="contact-label is-optional"
                >
                  COMPANY / TEAM / ROLE (OPTIONAL)
                </label>
                <input
                  id="inquiry-org"
                  name="organizationOrRole"
                  type="text"
                  autoComplete="organization"
                  value={formState.organizationOrRole}
                  onChange={(e) =>
                    setFormState((prev) => ({
                      ...prev,
                      organizationOrRole: e.target.value,
                    }))
                  }
                  placeholder="Company name or internship role"
                  className="contact-input"
                />
              </div>

              <div className="contact-field">
                <label htmlFor="inquiry-message" className="contact-label">
                  ROLE DETAILS OR MESSAGE <span className="text-red">*</span>
                </label>
                <textarea
                  id="inquiry-message"
                  name="message"
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => {
                    setFormState((prev) => ({
                      ...prev,
                      message: e.target.value,
                    }));
                    if (errors.message) {
                      setErrors((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                  placeholder="Share context on the internship role, team, timeline, or collaboration idea..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? 'inquiry-message-error' : undefined
                  }
                  className="contact-textarea"
                />
                {errors.message && (
                  <p
                    id="inquiry-message-error"
                    role="alert"
                    className="contact-error"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="contact-submit-row">
                <Magnetic strength={0.22}>
                  <button
                    type="submit"
                    className="contact-submit-btn focus-ring"
                  >
                    <Send className="icon-35" aria-hidden="true" />
                    <span>Prepare &amp; Open in Email App</span>
                  </button>
                </Magnetic>

                <p className="text-xs text-secondary leading-relaxed">
                  Opens your email client with a pre-addressed draft to{' '}
                  <span className="fw-semibold text-primary break-all">
                    {profileData.contact.email}
                  </span>
                  .
                </p>
              </div>
            </form>

            {preparedMail && (
              <div
                role="status"
                aria-live="polite"
                className="contact-prepared-box"
              >
                <div className="flex-row-wrap flex-between">
                  <p className="font-mono text-xs fw-semibold text-accent">
                    EMAIL DRAFT PREPARED · READY TO SEND
                  </p>
                  <a
                    href={preparedMail.mailtoHref}
                    className="font-mono text-xs fw-semibold text-red hover-underline"
                  >
                    Re-open mailto link
                  </a>
                </div>

                <p className="text-xs text-secondary leading-relaxed">
                  If your browser does not have a default mail handler, copy the
                  message below and email{' '}
                  <span className="font-mono fw-semibold text-primary break-all">
                    {profileData.contact.email}
                  </span>
                  .
                </p>

                <pre className="contact-prepared-pre">
                  {`Subject: ${preparedMail.subject}\n\n${preparedMail.bodyText}`}
                </pre>

                <button
                  type="button"
                  onClick={handleCopyFormattedDraft}
                  className="docs-btn-outline focus-ring"
                  style={{ alignSelf: 'flex-start' }}
                >
                  {messageCopied ? (
                    <>
                      <Check
                        className="icon-35 text-accent"
                        aria-hidden="true"
                      />
                      <span className="text-accent fw-semibold">
                        Copied Full Message
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="icon-35" aria-hidden="true" />
                      <span>Copy Formatted Message</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
