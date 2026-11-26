import React, { useId, useRef, useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Github,
  Linkedin,
  Instagram,
  Twitter,
  Ghost,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { CONTACT } from "../data/portfolioData";
import SectionHeader from "./ui/SectionHeader";
import AnimatedContent from "./animations/AnimatedContent";
import MagneticButton from "./ui/MagneticButton";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(name, value) {
  const trimmed = value.trim();
  if (name === "name" && !trimmed) {
    return "Please enter your name.";
  }
  if (name === "email") {
    if (!trimmed) return "Please enter your email address.";
    if (!EMAIL_RE.test(trimmed)) return "Enter an email address in the format you@example.com.";
  }
  if (name === "message" && !trimmed) {
    return "Please enter a brief message.";
  }
  return "";
}

export default function Contact() {
  const formId = useId();
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [touched, setTouched] = useState({ name: false, email: false, message: false });
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);

  const errors = {
    name: touched.name || submitAttempted ? validateField("name", formData.name) : "",
    email: touched.email || submitAttempted ? validateField("email", formData.email) : "",
    message: touched.message || submitAttempted ? validateField("message", formData.message) : "",
  };

  const handleChange = (field) => (e) => {
    const val = e.target.value;
    setFormData((prev) => ({ ...prev, [field]: val }));
  };

  const handleBlur = (field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitAttempted(true);

    const nameErr = validateField("name", formData.name);
    const emailErr = validateField("email", formData.email);
    const msgErr = validateField("message", formData.message);

    if (nameErr) {
      nameRef.current?.focus();
      setStatusMessage(nameErr);
      return;
    }
    if (emailErr) {
      emailRef.current?.focus();
      setStatusMessage(emailErr);
      return;
    }
    if (msgErr) {
      messageRef.current?.focus();
      setStatusMessage(msgErr);
      return;
    }

    const subject = encodeURIComponent(
      formData.subject.trim() || `Inquiry from ${formData.name.trim() || "Portfolio Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\nMessage:\n${formData.message.trim()}`
    );

    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setStatusMessage("Email client launched with your message draft.");
    window.setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section
      id="contact"
      tabIndex={-1}
      className="dark-feature-section section-space relative outline-none border-b border-[var(--border-hairline)]"
    >
      <div className="gutter-x space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 min-w-0">
            <SectionHeader
              index="08"
              eyebrow="Get In Touch & Hire Me"
              title="Let's build something"
              accentTitle="meaningful."
              dark={true}
              animation="float"
            />
          </div>
          <div className="lg:col-span-4 min-w-0">
            <p className="text-base text-[#D1D5DB] leading-[1.7] max-w-[44ch]">
              Available for full-time Software Engineering roles, full-stack web builds, Drupal &amp; Python Django projects, and cloud automation.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start border-t border-[var(--border-hairline)] pt-12">
          {/* Left Column: Open Contact Info & Location Map */}
          <AnimatedContent distance={18} duration={0.5} trigger="scroll" className="lg:col-span-5 min-w-0 space-y-8">
            <div className="divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)]">
              <a
                href={`mailto:${CONTACT.email}`}
                className="group flex items-start gap-4 py-5 first:pt-0 transition-colors"
              >
                <Mail size={18} className="mt-0.5 text-[#93C5FD] shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <div className="text-xs font-mono uppercase tracking-wider text-[#9CA3AF]">
                    Email
                  </div>
                  <div className="mt-0.5 text-base font-semibold text-[#F8FAFC] group-hover:text-[#93C5FD] transition-colors truncate">
                    {CONTACT.email}
                  </div>
                </div>
              </a>

              <div className="flex items-start gap-4 py-5">
                <Phone size={18} className="mt-0.5 text-[#93C5FD] shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-[#9CA3AF]">
                    Phone
                  </div>
                  <div className="mt-0.5 text-base font-semibold text-[#F8FAFC]">
                    {CONTACT.phone}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <MapPin size={18} className="mt-0.5 text-[#93C5FD] shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-[#9CA3AF]">
                    Location
                  </div>
                  <div className="mt-0.5 text-base font-semibold text-[#F8FAFC]">
                    {CONTACT.location}
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-[#9CA3AF]">
                Social Channels
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-3">
                {[
                  { icon: Github, label: "GitHub", href: CONTACT.github },
                  { icon: Linkedin, label: "LinkedIn", href: CONTACT.linkedin },
                  { icon: Instagram, label: "Instagram", href: CONTACT.instagram },
                  { icon: Twitter, label: "X", href: CONTACT.x },
                  { icon: Ghost, label: "Snapchat", href: CONTACT.snapchat },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#D1D5DB] hover:text-[#93C5FD] transition-colors"
                  >
                    <s.icon size={16} aria-hidden="true" />
                    <span>{s.label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Clean Border-Framed Map */}
            <div className="w-full h-48 rounded-md overflow-hidden border border-[var(--border-hairline)] bg-[#162033]">
              <iframe
                title="Hyderabad, Telangana location map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d243647.31604169542!2d78.26795793081155!3d17.412299801869818!2m3!1f0!0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99daeaebd2c7%3A0xae93b783995bc2f2!2sHyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="600"
                height="200"
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>
          </AnimatedContent>

          {/* Right Column: Clean Unboxed Contact Form */}
          <AnimatedContent
            distance={18}
            duration={0.55}
            delay={0.06}
            trigger="scroll"
            className="lg:col-span-7 min-w-0 lg:border-l lg:border-[var(--border-hairline)] lg:pl-14"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-labelledby={`${formId}-heading`}
              className="space-y-6"
            >
              <h3 id={`${formId}-heading`} className="text-xl sm:text-2xl font-display font-bold text-[#F8FAFC]">
                Send a Direct Message
              </h3>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor={`${formId}-name`} className="block text-xs font-mono font-semibold uppercase tracking-wider text-[#D1D5DB]">
                    Your Name <span aria-hidden="true" className="text-[#93C5FD]">*</span>
                  </label>
                  <input
                    ref={nameRef}
                    id={`${formId}-name`}
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange("name")}
                    onBlur={handleBlur("name")}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? `${formId}-name-error` : undefined}
                    placeholder="John Doe"
                    className={`contact-input w-full px-4 py-3 rounded-md bg-[#162033] border text-sm text-[#F8FAFC] placeholder:text-[#9CA3AF] transition-colors focus:outline-none focus:border-[#93C5FD] ${
                      errors.name ? "border-red-400" : "border-white/20"
                    }`}
                  />
                  {errors.name && (
                    <p id={`${formId}-name-error`} className="flex items-center gap-1.5 text-xs text-red-400 pt-0.5">
                      <AlertCircle size={13} aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label htmlFor={`${formId}-email`} className="block text-xs font-mono font-semibold uppercase tracking-wider text-[#D1D5DB]">
                    Your Email <span aria-hidden="true" className="text-[#93C5FD]">*</span>
                  </label>
                  <input
                    ref={emailRef}
                    id={`${formId}-email`}
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    value={formData.email}
                    onChange={handleChange("email")}
                    onBlur={handleBlur("email")}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? `${formId}-email-error` : undefined}
                    placeholder="john@example.com"
                    className={`contact-input w-full px-4 py-3 rounded-md bg-[#162033] border text-sm text-[#F8FAFC] placeholder:text-[#9CA3AF] transition-colors focus:outline-none focus:border-[#93C5FD] ${
                      errors.email ? "border-red-400" : "border-white/20"
                    }`}
                  />
                  {errors.email && (
                    <p id={`${formId}-email-error`} className="flex items-center gap-1.5 text-xs text-red-400 pt-0.5">
                      <AlertCircle size={13} aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor={`${formId}-subject`} className="block text-xs font-mono font-semibold uppercase tracking-wider text-[#D1D5DB]">
                  Subject
                </label>
                <input
                  id={`${formId}-subject`}
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange("subject")}
                  placeholder="Software Engineer / Full Stack Opportunity"
                  className="w-full px-4 py-3 rounded-md bg-[#162033] border border-white/20 text-sm text-[#F8FAFC] placeholder:text-[#9CA3AF] transition-colors focus:outline-none focus:border-[#93C5FD]"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor={`${formId}-message`} className="block text-xs font-mono font-semibold uppercase tracking-wider text-[#D1D5DB]">
                  Message <span aria-hidden="true" className="text-[#93C5FD]">*</span>
                </label>
                <textarea
                  ref={messageRef}
                  id={`${formId}-message`}
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange("message")}
                  onBlur={handleBlur("message")}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? `${formId}-message-error` : undefined}
                  placeholder="Hi Rithwik, I would like to discuss..."
                  className={`contact-input w-full px-4 py-3 rounded-md bg-[#162033] border text-sm text-[#F8FAFC] placeholder:text-[#9CA3AF] transition-colors focus:outline-none focus:border-[#93C5FD] ${
                    errors.message ? "border-red-400" : "border-white/20"
                  }`}
                />
                {errors.message && (
                  <p id={`${formId}-message-error`} className="flex items-center gap-1.5 text-xs text-red-400 pt-0.5">
                    <AlertCircle size={13} aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <MagneticButton
                as="button"
                type="submit"
                strength={3}
                className="w-full sm:w-auto px-8 py-3.5 rounded-md font-semibold text-sm text-white bg-[#2563EB] hover:bg-[#1D4ED8] flex items-center justify-center gap-2 transition-colors"
              >
                {submitted ? (
                  <>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>Email App Launched!</span>
                  </>
                ) : (
                  <>
                    <Send size={16} aria-hidden="true" />
                    <span>Send Message via Email</span>
                  </>
                )}
              </MagneticButton>

              <div role="status" aria-live="polite" className="text-xs font-mono text-[#D1D5DB] min-h-[1rem]">
                {statusMessage}
              </div>
            </form>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}
