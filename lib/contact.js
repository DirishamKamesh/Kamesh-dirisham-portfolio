import { profileData } from '@/data/profile';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateInquiryForm(payload) {
  const errors = {};

  const trimmedName = payload.name.trim();
  if (!trimmedName) {
    errors.name = 'Please enter your name so I know who is reaching out.';
  } else if (trimmedName.length < 2) {
    errors.name = 'Name must be at least 2 characters long.';
  }

  const trimmedEmail = payload.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Please provide a valid email address for replies.';
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email =
      'Please enter a valid email format (for example, name@company.com).';
  }

  const trimmedMessage = payload.message.trim();
  if (!trimmedMessage) {
    errors.message =
      'Please include a short summary of the internship role, team, or question.';
  } else if (trimmedMessage.length < 15) {
    errors.message = 'Please share a bit more detail (at least 15 characters).';
  }

  return errors;
}

export function buildFormattedInquiryBody(payload) {
  const subjectPrefix =
    payload.inquiryType === 'Internship Opportunity'
      ? '[Frontend Internship Inquiry]'
      : `[${payload.inquiryType}]`;

  const org = payload.organizationOrRole ? payload.organizationOrRole.trim() : '';
  const subject = `${subjectPrefix} ${payload.name.trim()}${
    org ? ` — ${org}` : ''
  }`;

  const lines = [
    'Hello Dirisham,',
    '',
    payload.message.trim(),
    '',
    '---',
    'Sender Details:',
    `Name: ${payload.name.trim()}`,
    `Email: ${payload.email.trim()}`,
    `Inquiry Type: ${payload.inquiryType}`,
    ...(org ? [`Company / Team / Role: ${org}`] : []),
  ];

  const bodyText = lines.join('\n');
  const mailtoHref = `mailto:${profileData.contact.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(bodyText)}`;

  return {
    subject,
    bodyText,
    mailtoHref,
  };
}
