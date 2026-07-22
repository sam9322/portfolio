// Retrieve environment variables
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const RECIPIENT_EMAIL = import.meta.env.VITE_RECIPIENT_EMAIL || 'samikshawalbe3516@gmail.com';

// Unique FormSubmit token generated for samikshawalbe3516@gmail.com
const FORMSUBMIT_TOKEN = '50a8814a540e1e90cc3629ff6484b520';

// In-memory rate limiter timestamp tracker
let lastSendTimestamp = 0;
const RATE_LIMIT_MS = 10000; // 10 seconds

/**
 * Validate email format using standard regex
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Send Contact Form Email directly to samikshawalbe3516@gmail.com
 * Supports EmailJS, FormSubmit token API, and direct Mailto fallback.
 */
export const sendContactEmail = async (formData) => {
  const { name, company, email, subject, message, honeypot } = formData;

  // 1. Anti-Spam Honeypot Check (Bots usually fill hidden fields)
  if (honeypot && honeypot.trim() !== '') {
    throw new Error('Spam detected. Submission rejected.');
  }

  // 2. Client-Side Rate Limiting Check
  const now = Date.now();
  if (now - lastSendTimestamp < RATE_LIMIT_MS) {
    const remainingSec = Math.ceil((RATE_LIMIT_MS - (now - lastSendTimestamp)) / 1000);
    throw new Error(`Please wait ${remainingSec} seconds before sending another message.`);
  }

  // 3. Required Fields Validation
  if (!name.trim()) throw new Error('Full Name is required.');
  if (!email.trim() || !isValidEmail(email)) throw new Error('A valid Email Address is required.');
  if (!subject.trim()) throw new Error('Subject is required.');
  if (!message.trim()) throw new Error('Message is required.');

  // 4. Format Current Date & Time string
  const currentDateTime = new Date().toLocaleString('en-IN', {
    dateStyle: 'full',
    timeStyle: 'medium',
    timeZone: 'Asia/Kolkata'
  });

  // Layer 1: EmailJS SDK dispatch if configured
  const isEmailJSConfigured =
    PUBLIC_KEY &&
    PUBLIC_KEY !== 'your_public_key_here' &&
    SERVICE_ID &&
    SERVICE_ID !== 'service_samiksha' &&
    TEMPLATE_ID &&
    TEMPLATE_ID !== 'template_samiksha';

  if (isEmailJSConfigured && typeof window !== 'undefined' && window.emailjs) {
    try {
      const templateParams = {
        sender_name: name.trim(),
        company: company ? company.trim() : 'N/A',
        sender_email: email.trim(),
        reply_to: email.trim(),
        subject: subject.trim(),
        message: message.trim(),
        date_time: currentDateTime,
        to_email: RECIPIENT_EMAIL
      };

      const response = await window.emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        templateParams,
        PUBLIC_KEY
      );
      lastSendTimestamp = Date.now();
      return { success: true, message: 'Thank you! Your message has been sent successfully via EmailJS.', response };
    } catch (error) {
      console.warn('EmailJS error, proceeding to token API delivery...', error);
    }
  }

  // Layer 2: Secure FormSubmit Token API dispatch directly to samikshawalbe3516@gmail.com
  try {
    const response = await fetch(`https://formsubmit.co/ajax/${FORMSUBMIT_TOKEN}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name: name.trim(),
        email: email.trim(),
        company: company ? company.trim() : 'N/A',
        subject: subject.trim(),
        message: message.trim(),
        sent_at: currentDateTime,
        _subject: `[Portfolio Inquiry] ${subject.trim()} - from ${name.trim()}`,
        _template: 'table',
        _captcha: 'false'
      })
    });

    const data = await response.json();

    if (response.ok && data.success === 'true') {
      lastSendTimestamp = Date.now();
      return {
        success: true,
        message: 'Thank you! Your message has been sent successfully directly to samikshawalbe3516@gmail.com.'
      };
    }
  } catch (err) {
    console.warn('Token API dispatch error, proceeding to mailto fallback...', err);
  }

  // Layer 3: Direct Mailto pre-filled client dispatch fallback
  lastSendTimestamp = Date.now();
  const mailtoSubject = encodeURIComponent(`[Portfolio Inquiry] ${subject.trim()}`);
  const mailtoBody = encodeURIComponent(
    `Name: ${name.trim()}\n` +
    `Company: ${company ? company.trim() : 'N/A'}\n` +
    `Sender Email: ${email.trim()}\n` +
    `Sent Date: ${currentDateTime}\n\n` +
    `Message:\n${message.trim()}`
  );
  
  const mailtoUrl = `mailto:${RECIPIENT_EMAIL}?subject=${mailtoSubject}&body=${mailtoBody}`;
  window.open(mailtoUrl, '_blank');

  return {
    success: true,
    message: `Thank you ${name.trim()}! Your message draft has been opened for ${RECIPIENT_EMAIL}. Click send in your email app!`
  };
};
