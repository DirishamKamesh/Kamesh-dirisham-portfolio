'use client';

import React, { useState } from 'react';
import { Mail, Copy, Check, ArrowUpRight, Send } from 'lucide-react';
import { profileData } from '@/data/profile';
import {
  InquiryCategory,
  InquiryFormPayload,
  InquiryValidationErrors,
  validateInquiryForm,
  buildFormattedInquiryBody,
} from '@/lib/contact';
import { Magnetic } from '@/components/ui/MagneticButton';
import { soundController } from '@/lib/sound';

const INQUIRY_TYPES: InquiryCategory[] = [
  'Internship Opportunity',
  'Technical Collaboration',
  'General Inquiry',
];

export function ContactSection() {
  const [formState, setFormState] = useState<InquiryFormPayload>({
    name: '',
    email: '',
    inquiryType: 'Internship Opportunity',
    organizationOrRole: '',
    message: '',
  });

  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [preparedMail, setPreparedMail] = useState<{
    subject: string;
    bodyText: string;
    mailtoHref: string;
  } | null>(null);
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

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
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
      className="bg-[var(--bg-canvas)] py-20 sm:py-28 scroll-mt-20 transition-colors duration-300"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Contact Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-mono font-semibold text-[#E63946] tracking-wide">
                05. CONTACT &amp; INTERNSHIP INQUIRY
              </p>
              <h2
                id="contact-heading"
                className="font-display text-3xl sm:text-5xl font-bold text-[var(--text-primary)] tracking-tight leading-[1.08] text-balance"
              >
                Looking for a frontend developer intern?
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                Reach out regarding paid Frontend Developer Internship roles,
                codebase discussions, or collaborative student engineering
                projects via email or LinkedIn.
              </p>
            </div>

            {/* Verified Primary Email Card */}
            <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 space-y-4 card-elevation">
              <p className="text-xs font-mono text-[var(--accent-technical)]">
                PRIMARY EMAIL ADDRESS
              </p>
              <a
                href={`mailto:${profileData.contact.email}`}
                className="block font-mono text-base sm:text-lg font-bold text-[var(--text-accent)] hover:underline underline-offset-4 break-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
              >
                {profileData.contact.email}
              </a>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={`mailto:${profileData.contact.email}`}
                  onClick={() => soundController.playSubtleTick(580)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#E63946] text-[#F1FAEE] hover:bg-[var(--accent-primary)] hover:text-[var(--accent-primary-fg)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Open Email App</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono bg-[var(--bg-canvas)] text-[var(--text-primary)] border border-[var(--border-strong)] hover:border-[var(--focus-ring)] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                >
                  {emailCopied ? (
                    <>
                      <Check
                        className="w-3.5 h-3.5 text-[var(--text-accent)]"
                        aria-hidden="true"
                      />
                      <span className="text-[var(--text-accent)] font-semibold">
                        Copied Address
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Verified Social Profiles */}
            <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] divide-y divide-[var(--border-subtle)] card-elevation">
              <a
                href={profileData.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 flex items-center justify-between gap-3 hover:bg-[var(--bg-elevated)] transition-colors group"
              >
                <div className="min-w-0">
                  <p className="text-xs font-mono text-[var(--accent-technical)]">
                    GITHUB
                  </p>
                  <p className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--text-accent)] transition-colors mt-0.5 truncate">
                    github.com/DirishamKamesh
                  </p>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-[var(--text-secondary)] group-hover:text-[var(--text-accent)] shrink-0"
                  aria-hidden="true"
                />
              </a>

              <a
                href={profileData.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 flex items-center justify-between gap-3 hover:bg-[var(--bg-elevated)] transition-colors group"
              >
                <div className="min-w-0">
                  <p className="text-xs font-mono text-[var(--accent-technical)]">
                    LINKEDIN
                  </p>
                  <p className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--text-accent)] transition-colors mt-0.5 truncate">
                    linkedin.com/in/dirishamkamesh
                  </p>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-[var(--text-secondary)] group-hover:text-[var(--text-accent)] shrink-0"
                  aria-hidden="true"
                />
              </a>

              <a
                href={profileData.contact.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 flex items-center justify-between gap-3 hover:bg-[var(--bg-elevated)] transition-colors group"
              >
                <div className="min-w-0">
                  <p className="text-xs font-mono text-[var(--accent-technical)]">
                    LEETCODE (@{profileData.contact.leetcodeHandle})
                  </p>
                  <p className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--text-accent)] transition-colors mt-0.5 truncate">
                    leetcode.com/u/{profileData.contact.leetcodeHandle}
                  </p>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-[var(--text-secondary)] group-hover:text-[var(--text-accent)] shrink-0"
                  aria-hidden="true"
                />
              </a>

              <a
                href={profileData.contact.codechefUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 flex items-center justify-between gap-3 hover:bg-[var(--bg-elevated)] transition-colors group"
              >
                <div className="min-w-0">
                  <p className="text-xs font-mono text-[var(--accent-technical)]">
                    CODECHEF (@{profileData.contact.codechefHandle})
                  </p>
                  <p className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--text-accent)] transition-colors mt-0.5 truncate">
                    codechef.com/users/{profileData.contact.codechefHandle}
                  </p>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-[var(--text-secondary)] group-hover:text-[var(--text-accent)] shrink-0"
                  aria-hidden="true"
                />
              </a>

              <a
                href={profileData.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 flex items-center justify-between gap-3 hover:bg-[var(--bg-elevated)] transition-colors group"
              >
                <div className="min-w-0">
                  <p className="text-xs font-mono text-[var(--accent-technical)]">
                    INSTAGRAM (@{profileData.contact.instagramHandle})
                  </p>
                  <p className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--text-accent)] transition-colors mt-0.5 truncate">
                    instagram.com/{profileData.contact.instagramHandle}
                  </p>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-[var(--text-secondary)] group-hover:text-[var(--text-accent)] shrink-0"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right Column: Validated Inquiry Composer */}
          <div className="lg:col-span-7 bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 sm:p-10 space-y-6 card-elevation-strong">
            <div className="border-b border-[var(--border-subtle)] pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                  Send a direct message
                </h3>
                <p className="text-xs text-[var(--text-secondary)] mt-1">
                  Validates your details and prepares a formatted email draft for{' '}
                  <span className="font-mono font-semibold text-[var(--text-accent)] break-all">
                    {profileData.contact.email}
                  </span>
                  .
                </p>
              </div>
              <span className="text-xs font-mono font-semibold text-[var(--accent-technical)] shrink-0">
                MAILTO COMPOSER
              </span>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Inquiry Type Selector */}
              <div className="space-y-2">
                <label className="block text-xs font-mono font-semibold text-[var(--text-primary)]">
                  INQUIRY CATEGORY
                </label>
                <div
                  role="group"
                  aria-label="Select inquiry category"
                  className="grid grid-cols-1 sm:grid-cols-3 gap-2"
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
                        className={`py-2.5 px-3.5 text-left text-xs font-medium border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
                          active
                            ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] border-[var(--accent-primary)] font-semibold'
                            : 'bg-[var(--bg-canvas)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Name and Email Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-mono font-semibold text-[var(--text-primary)]"
                  >
                    YOUR NAME <span className="text-[#E63946]">*</span>
                  </label>
                  <input
                    id="inquiry-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={formState.name}
                    onChange={(e) => {
                      setFormState((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name)
                        setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="e.g. Priya Sharma"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name ? 'inquiry-name-error' : undefined
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-[var(--bg-canvas)] border border-[var(--border-strong)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--focus-ring)] focus:outline-none"
                  />
                  {errors.name && (
                    <p
                      id="inquiry-name-error"
                      role="alert"
                      className="text-xs font-medium text-[var(--text-danger)]"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="inquiry-email"
                    className="block text-xs font-mono font-semibold text-[var(--text-primary)]"
                  >
                    YOUR EMAIL <span className="text-[#E63946]">*</span>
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
                      if (errors.email)
                        setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="name@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? 'inquiry-email-error' : undefined
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-[var(--bg-canvas)] border border-[var(--border-strong)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--focus-ring)] focus:outline-none"
                  />
                  {errors.email && (
                    <p
                      id="inquiry-email-error"
                      role="alert"
                      className="text-xs font-medium text-[var(--text-danger)]"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Optional Company / Role */}
              <div className="space-y-1.5">
                <label
                  htmlFor="inquiry-org"
                  className="block text-xs font-mono text-[var(--text-secondary)]"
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
                  className="w-full px-3.5 py-2.5 text-sm bg-[var(--bg-canvas)] border border-[var(--border-strong)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--focus-ring)] focus:outline-none"
                />
              </div>

              {/* Message Body */}
              <div className="space-y-1.5">
                <label
                  htmlFor="inquiry-message"
                  className="block text-xs font-mono font-semibold text-[var(--text-primary)]"
                >
                  ROLE DETAILS OR MESSAGE <span className="text-[#E63946]">*</span>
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
                    if (errors.message)
                      setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Share context on the internship role, team, timeline, or collaboration idea..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? 'inquiry-message-error' : undefined
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-[var(--bg-canvas)] border border-[var(--border-strong)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--focus-ring)] focus:outline-none resize-y"
                />
                {errors.message && (
                  <p
                    id="inquiry-message-error"
                    role="alert"
                    className="text-xs font-medium text-[var(--text-danger)]"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <Magnetic strength={0.22}>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold bg-[#E63946] text-[#F1FAEE] hover:bg-[var(--accent-primary)] hover:text-[var(--accent-primary-fg)] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                  >
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Prepare &amp; Open in Email App</span>
                  </button>
                </Magnetic>

                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  Opens your email client with a pre-addressed draft to{' '}
                  <span className="font-semibold text-[var(--text-primary)] break-all">
                    {profileData.contact.email}
                  </span>
                  .
                </p>
              </div>
            </form>

            {/* Live Confirmation & Clipboard Backup Panel */}
            {preparedMail && (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 p-5 bg-[var(--bg-canvas)] border-2 border-[var(--text-accent)] space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-mono font-semibold text-[var(--text-accent)]">
                    EMAIL DRAFT PREPARED · READY TO SEND
                  </p>
                  <a
                    href={preparedMail.mailtoHref}
                    className="text-xs font-mono font-semibold text-[#E63946] underline underline-offset-4 hover:text-[var(--text-accent)]"
                  >
                    Re-open mailto link
                  </a>
                </div>

                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  If your browser does not have a default mail handler, copy the
                  message below and email{' '}
                  <span className="font-mono font-semibold text-[var(--text-primary)] break-all">
                    {profileData.contact.email}
                  </span>
                  .
                </p>

                <pre className="p-3 bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-primary)] overflow-x-auto whitespace-pre-wrap">
                  {`Subject: ${preparedMail.subject}\n\n${preparedMail.bodyText}`}
                </pre>

                <button
                  type="button"
                  onClick={handleCopyFormattedDraft}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hover:border-[var(--focus-ring)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                >
                  {messageCopied ? (
                    <>
                      <Check
                        className="w-3.5 h-3.5 text-[var(--text-accent)]"
                        aria-hidden="true"
                      />
                      <span className="text-[var(--text-accent)] font-semibold">
                        Copied Full Message
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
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
