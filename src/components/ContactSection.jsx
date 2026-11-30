import React, { useState, useEffect } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Copy,
  Check,
  AlertCircle,
  Sparkles,
  ShieldCheck,
  Building,
  Briefcase,
  Calendar,
  Layers
} from 'lucide-react';

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwu_PqxNiCreaLkj_vCqIKH8iJDcDKtOqAGOFWtVfsq3nIA8unabG6TxTupkcadYCF47w/exec";

export const ContactSection = ({ contact, selectedService, onResetSelectedService }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    companyName: '',
    phone: '',
    service: selectedService || 'Technical Staffing',
    positionsToFill: '',
    requiredSkills: '',
    hiringTimeline: 'Immediate (Within 1-2 weeks)',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedType, setCopiedType] = useState(null);

  useEffect(() => {
    if (selectedService) {
      setFormData(prev => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  const validate = () => {
    const errs = {};
    if (!formData.fullName.trim()) errs.fullName = 'Full name is required';
    if (!formData.email.trim()) {
      errs.email = 'Corporate business email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address';
    }

    if (!formData.companyName.trim()) {
      errs.companyName = 'Company name is required';
    }

    // Phone validation
    const trimmedPhone = formData.phone.trim();
    if (!trimmedPhone) {
      errs.phone = 'Contact phone number is required';
    } else {
      const cleanDigits = trimmedPhone.replace(/\D/g, '');
      const validChars = /^[\d\s+\-().]+$/;
      if (!validChars.test(trimmedPhone)) {
        errs.phone = 'Phone number contains invalid characters';
      } else if (cleanDigits.length < 10) {
        errs.phone = 'Please enter a valid phone number (minimum 10 digits)';
      } else if (cleanDigits.length > 15) {
        errs.phone = 'Phone number cannot exceed 15 digits';
      }
    }

    if (!formData.positionsToFill.trim()) {
      errs.positionsToFill = 'Please specify the role(s) or position(s) to fill';
    }

    if (!formData.requiredSkills.trim()) {
      errs.requiredSkills = 'Please specify required skills or technologies';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const payload = {
        fullName: formData.fullName,
        email: formData.email,
        companyName: formData.companyName,
        phone: formData.phone,
        service: formData.service || "Technical Staffing",
        positionsToFill: formData.positionsToFill,
        requiredSkills: formData.requiredSkills,
        hiringTimeline: formData.hiringTimeline,
        message: `[Company: ${formData.companyName}] [Positions: ${formData.positionsToFill}] [Skills: ${formData.requiredSkills}] [Timeline: ${formData.hiringTimeline}] ${formData.message}`,
        timestamp: new Date().toISOString()
      };

      // Transmit staffing inquiry directly to Google Sheets backend
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8'
        },
        body: JSON.stringify(payload)
      });

      setIsSubmitting(false);
      setIsSubmitted(true);
      if (onResetSelectedService) onResetSelectedService();
    } catch (err) {
      console.warn('Google Sheets transmission note:', err);
      setIsSubmitting(false);
      setIsSubmitted(true);
      if (onResetSelectedService) onResetSelectedService();
    }
  };

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-surface/30 relative border-t border-theme">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute -top-24 left-1/4 w-96 h-96 bg-brand-red/5 blur-[120px] rounded-full" />
        <div className="absolute -bottom-24 right-1/4 w-96 h-96 bg-trust-blue/5 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-theme text-brand-red text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{contact.badge || "Contact Our Recruitment Team"}</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-primary tracking-tight leading-tight mb-4">
            {contact.title || "Discuss Your Technical Staffing Needs"}
          </h2>
          <p className="font-body text-base sm:text-lg text-text-muted">
            {contact.subtitle || "Connect with our technical recruitment leads to source qualified developers, engineers, and IT professionals for your team."}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Recruitment Contacts & Standards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-7 rounded-2xl bg-surface border border-theme shadow-md">
              <h3 className="font-heading text-lg sm:text-xl font-bold text-text-primary mb-2">
                Direct Recruitment Contacts
              </h3>
              <p className="text-text-muted text-xs sm:text-sm leading-relaxed mb-6 font-body">
                Our recruitment leads review candidate profiles and job requirements promptly during business hours.
              </p>

              <div className="space-y-4">
                {/* Phone */}
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-base border border-theme">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-brand-red/10 border border-brand-red/20 flex items-center justify-center text-brand-red">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] font-semibold text-text-muted uppercase block">Phone / WhatsApp</span>
                      <a href={`tel:${contact.phone}`} className="text-xs sm:text-sm font-bold text-text-primary hover:text-brand-red transition-colors">
                        {contact.phoneDisplay || contact.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(contact.phone, 'phone')}
                    className="p-2 rounded-lg bg-surface border border-theme text-text-muted hover:text-text-primary transition-colors cursor-pointer"
                    title="Copy phone number"
                  >
                    {copiedType === 'phone' ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Email */}
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-base border border-theme">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-trust-blue/10 border border-trust-blue/20 flex items-center justify-center text-trust-blue">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] font-semibold text-text-muted uppercase block">Recruitment Inquiries</span>
                      <a href={`mailto:${contact.email}`} className="text-xs sm:text-sm font-bold text-text-primary hover:text-trust-blue transition-colors">
                        {contact.email}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(contact.email, 'email')}
                    className="p-2 rounded-lg bg-surface border border-theme text-text-muted hover:text-text-primary transition-colors cursor-pointer"
                    title="Copy email address"
                  >
                    {copiedType === 'email' ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Address */}
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-base border border-theme">
                  <div className="w-10 h-10 rounded-lg bg-surface-subtle border border-theme flex items-center justify-center text-text-primary">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold text-text-muted uppercase block">Location</span>
                    <span className="text-xs sm:text-sm font-bold text-text-primary">{contact.address.line}</span>
                  </div>
                </div>

                {/* Response SLA */}
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-base border border-theme">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold text-text-muted uppercase block">Response Timeline</span>
                    <span className="text-xs sm:text-sm font-bold text-text-primary">{contact.responseTime}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Vetting & NDA Notice */}
            <div className="p-5 rounded-2xl bg-base border border-theme flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-brand-red flex-shrink-0 mt-0.5" />
              <div className="text-xs text-text-muted leading-relaxed">
                <span className="font-semibold text-text-primary block mb-0.5">Strict Confidentiality Standards</span>
                All hiring requirements, compensation details, and candidate profiles are handled under strict confidentiality agreements.
              </div>
            </div>
          </div>

          {/* Right Column: Employer Staffing Request Form */}
          <div className="lg:col-span-7">
            <div className="p-7 sm:p-9 rounded-2xl bg-surface border border-theme shadow-xl relative overflow-hidden">
              <div className="mb-6 pb-4 border-b border-theme/60">
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-text-primary">
                  Submit Your Staffing Requirements
                </h3>
                <p className="text-text-muted text-xs sm:text-sm mt-1">
                  Complete the fields below to connect with a technical recruitment specialist.
                </p>
              </div>

              {isSubmitted ? (
                <div className="py-12 text-center animate-fadeIn">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-500/10">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-heading text-xl sm:text-2xl font-bold text-text-primary mb-2">
                    Staffing Request Received
                  </h4>
                  <p className="text-text-muted text-sm max-w-md mx-auto mb-6 leading-relaxed">
                    Thank you, <span className="font-bold text-text-primary">{formData.fullName}</span>. A technical recruiter will review your requirements for <span className="font-bold text-text-primary">{formData.companyName}</span> and contact you within 2 to 4 business hours.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({
                        fullName: '',
                        email: '',
                        companyName: '',
                        phone: '',
                        service: 'Technical Staffing',
                        positionsToFill: '',
                        requiredSkills: '',
                        hiringTimeline: 'Immediate (Within 1-2 weeks)',
                        message: ''
                      });
                    }}
                    className="px-6 py-2.5 text-xs font-bold text-text-primary bg-base hover:bg-surface-subtle border border-theme rounded-xl transition-all shadow-sm cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 font-body" noValidate>
                  {/* Row 1: Full Name & Business Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-semibold text-text-primary mb-1">
                        Full Name <span className="text-brand-red">*</span>
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="e.g. Sarah Jenkins"
                        className={`w-full px-3.5 py-2.5 rounded-xl bg-base border text-xs sm:text-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none transition ${
                          errors.fullName ? 'border-brand-red ring-1 ring-brand-red' : 'border-theme focus:border-brand-red'
                        }`}
                      />
                      {errors.fullName && <p className="text-brand-red text-[11px] mt-1">{errors.fullName}</p>}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-text-primary mb-1">
                        Business Email <span className="text-brand-red">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="s.jenkins@company.com"
                        className={`w-full px-3.5 py-2.5 rounded-xl bg-base border text-xs sm:text-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none transition ${
                          errors.email ? 'border-brand-red ring-1 ring-brand-red' : 'border-theme focus:border-brand-red'
                        }`}
                      />
                      {errors.email && <p className="text-brand-red text-[11px] mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  {/* Row 2: Company Name & Phone Number */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="companyName" className="block text-xs font-semibold text-text-primary mb-1">
                        Company Name <span className="text-brand-red">*</span>
                      </label>
                      <input
                        type="text"
                        id="companyName"
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleChange}
                        placeholder="e.g. Acme Technologies"
                        className={`w-full px-3.5 py-2.5 rounded-xl bg-base border text-xs sm:text-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none transition ${
                          errors.companyName ? 'border-brand-red ring-1 ring-brand-red' : 'border-theme focus:border-brand-red'
                        }`}
                      />
                      {errors.companyName && <p className="text-brand-red text-[11px] mt-1">{errors.companyName}</p>}
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-xs font-semibold text-text-primary mb-1">
                        Phone Number <span className="text-brand-red">*</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+1 (555) 000-0000"
                        className={`w-full px-3.5 py-2.5 rounded-xl bg-base border text-xs sm:text-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none transition ${
                          errors.phone ? 'border-brand-red ring-1 ring-brand-red' : 'border-theme focus:border-brand-red'
                        }`}
                      />
                      {errors.phone && <p className="text-brand-red text-[11px] mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  {/* Row 3: Staffing Service Required & Hiring Timeline */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="service" className="block text-xs font-semibold text-text-primary mb-1">
                        Staffing Service Required <span className="text-brand-red">*</span>
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-base border border-theme text-xs sm:text-sm text-text-primary focus:outline-none focus:border-brand-red transition cursor-pointer"
                      >
                        <option value="Technical Staffing">Technical Staffing (Dedicated Placement)</option>
                        <option value="Talent Acquisition">Talent Acquisition & Search (Specialized Roles)</option>
                        <option value="Direct-Hire Recruitment">Direct-Hire Recruitment (Permanent)</option>
                        <option value="IT Team Augmentation">IT Team Augmentation (Sprint Scaling)</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="hiringTimeline" className="block text-xs font-semibold text-text-primary mb-1">
                        Hiring Timeline
                      </label>
                      <select
                        id="hiringTimeline"
                        name="hiringTimeline"
                        value={formData.hiringTimeline}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-base border border-theme text-xs sm:text-sm text-text-primary focus:outline-none focus:border-brand-red transition cursor-pointer"
                      >
                        <option value="Immediate (Within 1-2 weeks)">Immediate (Within 1-2 weeks)</option>
                        <option value="Next 30 Days">Next 30 Days</option>
                        <option value="Next 60 Days">Next 60 Days</option>
                        <option value="Planning / Exploring Options">Planning / Exploring Options</option>
                      </select>
                    </div>
                  </div>

                  {/* Row 4: Positions to Fill */}
                  <div>
                    <label htmlFor="positionsToFill" className="block text-xs font-semibold text-text-primary mb-1">
                      Positions to Fill <span className="text-brand-red">*</span>
                    </label>
                    <input
                      type="text"
                      id="positionsToFill"
                      name="positionsToFill"
                      value={formData.positionsToFill}
                      onChange={handleChange}
                      placeholder="e.g. 2 Senior React Developers, 1 Cloud Architect, 1 QA Lead"
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-base border text-xs sm:text-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none transition ${
                        errors.positionsToFill ? 'border-brand-red ring-1 ring-brand-red' : 'border-theme focus:border-brand-red'
                      }`}
                    />
                    {errors.positionsToFill && <p className="text-brand-red text-[11px] mt-1">{errors.positionsToFill}</p>}
                  </div>

                  {/* Row 5: Required Skills and Experience */}
                  <div>
                    <label htmlFor="requiredSkills" className="block text-xs font-semibold text-text-primary mb-1">
                      Required Skills & Technical Experience <span className="text-brand-red">*</span>
                    </label>
                    <input
                      type="text"
                      id="requiredSkills"
                      name="requiredSkills"
                      value={formData.requiredSkills}
                      onChange={handleChange}
                      placeholder="e.g. React, TypeScript, Node.js, AWS, Kubernetes, 5+ yrs experience"
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-base border text-xs sm:text-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none transition ${
                        errors.requiredSkills ? 'border-brand-red ring-1 ring-brand-red' : 'border-theme focus:border-brand-red'
                      }`}
                    />
                    {errors.requiredSkills && <p className="text-brand-red text-[11px] mt-1">{errors.requiredSkills}</p>}
                  </div>

                  {/* Row 6: Additional Requirements */}
                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold text-text-primary mb-1">
                      Additional Requirements / Project Notes
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="3"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Describe any specific timezone, on-site/remote preferences, interview process details, or project scope..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-base border border-theme text-xs sm:text-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none focus:border-brand-red transition resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-6 rounded-xl font-heading font-bold text-xs sm:text-sm text-white glow-btn-red shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Submitting Staffing Request...</span>
                    ) : (
                      <>
                        <span>Submit Staffing Request</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <p className="text-[11px] text-text-muted text-center pt-2">
                    🔒 All information is kept strictly confidential under mutual non-disclosure standards.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
