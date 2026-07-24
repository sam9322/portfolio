import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Copy, Check, Sparkles, Clock, ShieldCheck, AlertCircle, CheckCircle2, Building, User, MessageSquare, Tag } from './Icons';
import { personalInfo } from '../data/portfolioData';
import { sendContactEmail, isValidEmail } from '../utils/emailService';

export default function Contact({ onToast }) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    subject: '',
    message: '',
    captchaInput: '',
    honeypot: '' // Anti-spam bot field
  });

  // Math CAPTCHA challenge generator
  const [captchaNum1] = useState(Math.floor(Math.random() * 8) + 2);
  const [captchaNum2] = useState(Math.floor(Math.random() * 8) + 2);
  const expectedCaptcha = captchaNum1 + captchaNum2;

  const [errors, setErrors] = useState({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null); // { type: 'success' | 'error', text: '' }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email Address is required';
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    if (parseInt(formData.captchaInput) !== expectedCaptcha) {
      newErrors.captchaInput = `Incorrect security math answer (${captchaNum1} + ${captchaNum2} = ${expectedCaptcha})`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    if (onToast) onToast('Email copied to clipboard!');
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(personalInfo.phone);
    setCopiedPhone(true);
    if (onToast) onToast('Phone number copied to clipboard!');
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage(null);

    if (!validateForm()) {
      if (onToast) onToast('Please fix errors in the form.');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await sendContactEmail(formData);
      
      setStatusMessage({
        type: 'success',
        text: response.simulated
          ? 'Thank you! Your message has been sent successfully. (Demo Mode: Add EmailJS keys in .env for real inbox routing).'
          : 'Thank you! Your message has been sent successfully.'
      });

      if (onToast) {
        onToast('Thank you! Your message has been sent successfully.');
      }

      // Reset Form fields after successful send
      setFormData({
        name: '',
        company: '',
        email: '',
        subject: '',
        message: '',
        captchaInput: '',
        honeypot: ''
      });
      setErrors({});
    } catch (err) {
      console.error('Contact Form Submission Error:', err);
      setStatusMessage({
        type: 'error',
        text: err.message || 'Failed to send message. Please try again later.'
      });
      if (onToast) onToast(err.message || 'Failed to send message.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-slate-100/60 dark:bg-slate-950/60 border-t border-slate-200 dark:border-slate-900">
      
      {/* Ambient background glow */}
      <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-200 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-400 text-xs font-mono mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>DIRECT INBOX CONNECT</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Contact <span className="gradient-text">Samiksha Walbe</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base max-w-2xl mt-4">
            Recruiters, HRs, and collaborators are welcome to send direct messages for software engineering, AI/ML roles, or web development inquiries.
          </p>
          <div className="w-20 h-1.5 bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full mt-4"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Contact Details & Quick Copy Info (Left 5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-8 rounded-3xl bg-white/80 dark:bg-slate-900/60 border border-slate-200/90 dark:border-slate-800/80 backdrop-blur-xl shadow-lg dark:shadow-xl">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                Let's discuss job & project opportunities
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
                Seeking a Software Developer or Web Developer role to utilize my skills in Python, C++, React.js, MySQL, Machine Learning, Deep Learning, and Generative AI.
              </p>

              {/* Direct email card */}
              <div className="p-4 rounded-2xl bg-slate-100/80 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 flex items-center justify-between mb-4 shadow-xs">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-500/30">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-500 block font-semibold">Direct Email</span>
                    <span className="text-sm font-semibold text-slate-900 dark:text-white">{personalInfo.email}</span>
                  </div>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 transition-all shadow-sm"
                  title="Copy email"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Direct phone card */}
              <div className="p-4 rounded-2xl bg-slate-100/80 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 flex items-center justify-between mb-4 shadow-xs">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-cyan-50 dark:bg-cyan-950/80 text-cyan-600 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-500/30">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-500 block font-semibold">Phone / WhatsApp</span>
                    <span className="text-sm font-semibold text-slate-900 dark:text-white">{personalInfo.phone}</span>
                  </div>
                </div>
                <button
                  onClick={handleCopyPhone}
                  className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 transition-all shadow-sm"
                  title="Copy phone"
                >
                  {copiedPhone ? <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Location card */}
              <div className="p-4 rounded-2xl bg-slate-100/80 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 flex items-center gap-3 shadow-xs">
                <div className="p-3 rounded-xl bg-purple-50 dark:bg-purple-950/80 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-500/30">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-500 block font-semibold">Location</span>
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">{personalInfo.location}</span>
                </div>
              </div>

            </div>

            {/* Response Guarantee & Spam Shield Badge */}
            <div className="p-4 rounded-2xl bg-white/80 dark:bg-slate-900/40 border border-slate-200/90 dark:border-slate-800 flex flex-wrap items-center justify-between text-xs text-slate-600 dark:text-slate-400 font-mono gap-2 shadow-sm dark:shadow-none">
              <span className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-semibold">
                <Clock className="w-4 h-4" /> Response Time: &lt; 12 Hours
              </span>
              <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
                <ShieldCheck className="w-4 h-4" /> EmailJS Anti-Spam Encrypted
              </span>
            </div>

          </div>

          {/* Contact Interactive Form (Right 7 Cols) */}
          <div className="lg:col-span-7">
            
            {/* Status Alert Banners */}
            {statusMessage && (
              <div className={`p-4 rounded-2xl mb-6 border flex items-start gap-3 transition-all ${
                statusMessage.type === 'success'
                  ? 'bg-emerald-50 dark:bg-emerald-950/80 border-emerald-300 dark:border-emerald-500/50 text-emerald-900 dark:text-emerald-200'
                  : 'bg-rose-50 dark:bg-rose-950/80 border-rose-300 dark:border-rose-500/50 text-rose-900 dark:text-rose-200'
              }`}>
                {statusMessage.type === 'success' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                )}
                <div className="text-sm leading-relaxed font-medium">
                  {statusMessage.text}
                </div>
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-8 sm:p-10 rounded-3xl bg-white/80 dark:bg-slate-900/60 border border-slate-200/90 dark:border-slate-800/80 backdrop-blur-xl shadow-lg dark:shadow-xl space-y-6"
            >
              {/* Hidden Anti-Spam Honeypot Field */}
              <input
                type="text"
                name="honeypot"
                value={formData.honeypot}
                onChange={handleChange}
                className="hidden"
                tabIndex="-1"
                autoComplete="off"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-400 mb-2 flex items-center gap-1.5 font-semibold">
                    <User className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                    <span>Full Name</span> <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Sarah Jenkins"
                    className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none transition-all text-sm ${
                      errors.name ? 'border-rose-500 focus:ring-1 focus:ring-rose-500' : 'border-slate-200 dark:border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500'
                    }`}
                    required
                  />
                  {errors.name && (
                    <span className="text-xs text-rose-600 dark:text-rose-400 mt-1 block font-mono font-semibold">{errors.name}</span>
                  )}
                </div>

                {/* Company Name (Optional) */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-400 mb-2 flex items-center gap-1.5 font-semibold">
                    <Building className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                    <span>Company / Organization</span> <span className="text-slate-400 dark:text-slate-500">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="e.g. Google / Acme Corp"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-sm"
                  />
                </div>

              </div>

              {/* Email Address */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-400 mb-2 flex items-center gap-1.5 font-semibold">
                  <Mail className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                  <span>Email Address</span> <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="sarah.jenkins@company.com"
                  className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none transition-all text-sm ${
                    errors.email ? 'border-rose-500 focus:ring-1 focus:ring-rose-500' : 'border-slate-200 dark:border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500'
                  }`}
                  required
                />
                {errors.email && (
                  <span className="text-xs text-rose-600 dark:text-rose-400 mt-1 block font-mono font-semibold">{errors.email}</span>
                )}
              </div>

              {/* Subject */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-400 mb-2 flex items-center gap-1.5 font-semibold">
                  <Tag className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                  <span>Subject</span> <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g. Job Offer / Software Engineering Project"
                  className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none transition-all text-sm ${
                    errors.subject ? 'border-rose-500 focus:ring-1 focus:ring-rose-500' : 'border-slate-200 dark:border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500'
                  }`}
                  required
                />
                {errors.subject && (
                  <span className="text-xs text-rose-600 dark:text-rose-400 mt-1 block font-mono font-semibold">{errors.subject}</span>
                )}
              </div>

              {/* Message Box */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-400 flex items-center gap-1.5 font-semibold">
                    <MessageSquare className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                    <span>Message</span> <span className="text-rose-500">*</span>
                  </label>
                  <span className="text-[11px] font-mono text-slate-500">
                    {formData.message.length}/500 chars
                  </span>
                </div>
                <textarea
                  name="message"
                  rows="5"
                  maxLength="500"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Hi Samiksha, we reviewed your portfolio and would love to connect..."
                  className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none transition-all text-sm resize-none ${
                    errors.message ? 'border-rose-500 focus:ring-1 focus:ring-rose-500' : 'border-slate-200 dark:border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500'
                  }`}
                  required
                ></textarea>
                {errors.message && (
                  <span className="text-xs text-rose-600 dark:text-rose-400 mt-1 block font-mono font-semibold">{errors.message}</span>
                )}
              </div>

              {/* Anti-Spam Security Math Challenge */}
              <div className="p-4 rounded-2xl bg-slate-100/80 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800">
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-800 dark:text-slate-300 mb-2 flex items-center justify-between font-semibold">
                  <span>Security Verification: What is {captchaNum1} + {captchaNum2}? <span className="text-rose-500">*</span></span>
                  <span className="text-[10px] text-slate-500">(Spam Protection)</span>
                </label>
                <input
                  type="number"
                  name="captchaInput"
                  value={formData.captchaInput}
                  onChange={handleChange}
                  placeholder="Enter number answer"
                  className={`w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none transition-all text-sm ${
                    errors.captchaInput ? 'border-rose-500 focus:ring-1 focus:ring-rose-500' : 'border-slate-200 dark:border-slate-800 focus:border-indigo-500'
                  }`}
                  required
                />
                {errors.captchaInput && (
                  <span className="text-xs text-rose-600 dark:text-rose-400 mt-1 block font-mono font-semibold">{errors.captchaInput}</span>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 text-white font-bold text-base shadow-xl shadow-indigo-600/30 hover:shadow-indigo-600/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shimmer-btn"
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Sending Message via EmailJS...</span>
                  </div>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
