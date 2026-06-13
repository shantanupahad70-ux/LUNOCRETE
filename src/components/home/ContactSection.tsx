"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import type { ContactFormData } from "@/types";

const initialForm: ContactFormData = {
  fullName: "",
  company: "",
  role: "",
  email: "",
  phone: "",
  city: "",
  projectType: "",
  productInterest: "",
  timeline: "",
  message: "",
  sampleRequired: "",
  privacyConsent: false,
};

type FormStatus = "idle" | "submitting" | "success" | "error";

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });
  const [form, setForm] = useState<ContactFormData>(initialForm);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof ContactFormData, string>> = {};
    if (!form.fullName.trim()) newErrors.fullName = "Name is required";
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!form.message.trim()) newErrors.message = "Message is required";
    if (!form.privacyConsent) newErrors.privacyConsent = "Please accept the privacy notice";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name as keyof ContactFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("submitting");
    // Placeholder — wire to backend/email service when ready
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("success");
    setForm(initialForm);
  };

  return (
    <section className="section-padding bg-[#0A0A0A]" id="contact" aria-labelledby="contact-heading">
      <div className="container-site">
        <div ref={sectionRef}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Left */}
            <div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                className="label-track text-[#3A3A3A] mb-6"
              >
                09 — Contact
              </motion.p>
              <motion.h2
                id="contact-heading"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="heading-section text-[#E8E7E2] mb-8"
                style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
              >
                Begin a
                <br />
                Conversation
              </motion.h2>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="space-y-6"
              >
                <p className="body-copy text-sm text-[#5A5A5A]">
                  Whether you are specifying for a project, exploring a custom surface or
                  requesting material samples — we would like to hear from you.
                </p>
                <div className="space-y-4 pt-2">
                  {[
                    { label: "Request a Sample", href: "#" },
                    { label: "Request a Catalogue", href: "#" },
                    { label: "Discuss a Project", href: "#" },
                    { label: "Develop a Custom Surface", href: "#" },
                    { label: "Become a Partner", href: "#" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-3 border-b border-[#1A1A1A] pb-4">
                      <span className="w-1 h-1 rounded-full bg-[#3A3A3A]" />
                      <span className="text-[#4A4A4A] text-sm font-light">{item.label}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-4">
                  <p className="label-track text-[#3A3A3A] text-[0.62rem] mb-2">Email</p>
                  <a
                    href="mailto:hello@lunocrete.com"
                    className="text-[#7A7975] hover:text-[#AEADA8] transition-colors text-sm font-light"
                  >
                    hello@lunocrete.com
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Right — form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.9 }}
            >
              {status === "success" ? (
                <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
                  <div className="w-12 h-12 border border-[#AEADA8] rounded-full flex items-center justify-center mb-6">
                    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
                      <path d="M5 12l5 5L19 7" stroke="#AEADA8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h3 className="heading-section text-[#E8E7E2] text-xl mb-3">Message received</h3>
                  <p className="body-copy text-sm text-[#5A5A5A] max-w-xs">
                    Thank you for reaching out. We will respond within two working days.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="btn-ghost mt-8"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate aria-label="Contact form">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                    {/* Full name */}
                    <div>
                      <label htmlFor="fullName" className="label-track text-[0.6rem] text-[#3A3A3A] block mb-1">
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="input-field"
                        aria-required="true"
                        aria-invalid={!!errors.fullName}
                        aria-describedby={errors.fullName ? "fullName-error" : undefined}
                        autoComplete="name"
                      />
                      {errors.fullName && (
                        <p id="fullName-error" className="text-[#7A4A4A] text-[0.65rem] mt-1" role="alert">{errors.fullName}</p>
                      )}
                    </div>
                    {/* Company */}
                    <div>
                      <label htmlFor="company" className="label-track text-[0.6rem] text-[#3A3A3A] block mb-1">
                        Company
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Firm or organisation"
                        className="input-field"
                        autoComplete="organization"
                      />
                    </div>
                    {/* Role */}
                    <div>
                      <label htmlFor="role" className="label-track text-[0.6rem] text-[#3A3A3A] block mb-1">
                        Role
                      </label>
                      <input
                        id="role"
                        name="role"
                        type="text"
                        value={form.role}
                        onChange={handleChange}
                        placeholder="Architect, Designer, Developer…"
                        className="input-field"
                      />
                    </div>
                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="label-track text-[0.6rem] text-[#3A3A3A] block mb-1">
                        Email *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="input-field"
                        aria-required="true"
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        autoComplete="email"
                      />
                      {errors.email && (
                        <p id="email-error" className="text-[#7A4A4A] text-[0.65rem] mt-1" role="alert">{errors.email}</p>
                      )}
                    </div>
                    {/* Phone */}
                    <div>
                      <label htmlFor="phone" className="label-track text-[0.6rem] text-[#3A3A3A] block mb-1">
                        Phone
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 …"
                        className="input-field"
                        autoComplete="tel"
                      />
                    </div>
                    {/* City */}
                    <div>
                      <label htmlFor="city" className="label-track text-[0.6rem] text-[#3A3A3A] block mb-1">
                        City
                      </label>
                      <input
                        id="city"
                        name="city"
                        type="text"
                        value={form.city}
                        onChange={handleChange}
                        placeholder="City"
                        className="input-field"
                        autoComplete="address-level2"
                      />
                    </div>
                    {/* Project type */}
                    <div>
                      <label htmlFor="projectType" className="label-track text-[0.6rem] text-[#3A3A3A] block mb-1">
                        Project Type
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        value={form.projectType}
                        onChange={handleChange}
                        className="input-field"
                      >
                        <option value="">Select…</option>
                        <option value="residential">Residential</option>
                        <option value="hospitality">Hospitality</option>
                        <option value="commercial">Commercial</option>
                        <option value="landscape">Landscape</option>
                        <option value="urban">Urban / Public</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    {/* Product interest */}
                    <div>
                      <label htmlFor="productInterest" className="label-track text-[0.6rem] text-[#3A3A3A] block mb-1">
                        Product Interest
                      </label>
                      <select
                        id="productInterest"
                        name="productInterest"
                        value={form.productInterest}
                        onChange={handleChange}
                        className="input-field"
                      >
                        <option value="">Select…</option>
                        <option value="concrete-tiles">Concrete Tiles</option>
                        <option value="terrazzo">Terrazzo</option>
                        <option value="accessories">Architectural Accessories</option>
                        <option value="custom">Custom Design</option>
                        <option value="general">General Enquiry</option>
                      </select>
                    </div>
                    {/* Timeline */}
                    <div>
                      <label htmlFor="timeline" className="label-track text-[0.6rem] text-[#3A3A3A] block mb-1">
                        Estimated Timeline
                      </label>
                      <select
                        id="timeline"
                        name="timeline"
                        value={form.timeline}
                        onChange={handleChange}
                        className="input-field"
                      >
                        <option value="">Select…</option>
                        <option value="immediate">Immediate / Under way</option>
                        <option value="1-3months">1–3 months</option>
                        <option value="3-6months">3–6 months</option>
                        <option value="6-12months">6–12 months</option>
                        <option value="planning">Early planning stage</option>
                      </select>
                    </div>
                    {/* Sample required */}
                    <div>
                      <label htmlFor="sampleRequired" className="label-track text-[0.6rem] text-[#3A3A3A] block mb-1">
                        Sample Required
                      </label>
                      <select
                        id="sampleRequired"
                        name="sampleRequired"
                        value={form.sampleRequired}
                        onChange={handleChange}
                        className="input-field"
                      >
                        <option value="">Select…</option>
                        <option value="yes">Yes</option>
                        <option value="no">No</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="mb-6">
                    <label htmlFor="message" className="label-track text-[0.6rem] text-[#3A3A3A] block mb-1">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Tell us about your project or enquiry…"
                      className="input-field resize-none"
                      aria-required="true"
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? "message-error" : undefined}
                    />
                    {errors.message && (
                      <p id="message-error" className="text-[#7A4A4A] text-[0.65rem] mt-1" role="alert">{errors.message}</p>
                    )}
                  </div>

                  {/* Privacy consent */}
                  <div className="mb-8">
                    <label className="flex items-start gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        name="privacyConsent"
                        checked={form.privacyConsent}
                        onChange={handleChange}
                        className="mt-1 accent-[#AEADA8]"
                        aria-required="true"
                        aria-invalid={!!errors.privacyConsent}
                      />
                      <span className="text-[#3A3A3A] text-xs font-light leading-relaxed">
                        I agree to Lunocrete LLP processing my personal data as described in the{" "}
                        <a href="/privacy" className="text-[#5A5A5A] underline hover:text-[#AEADA8]">
                          Privacy Policy
                        </a>
                        . Your information will be used only to respond to this enquiry.
                      </span>
                    </label>
                    {errors.privacyConsent && (
                      <p className="text-[#7A4A4A] text-[0.65rem] mt-1 ml-6" role="alert">{errors.privacyConsent}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="btn-primary w-full sm:w-auto justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {status === "submitting" ? (
                      <>
                        <span className="inline-block w-3 h-3 border border-current border-t-transparent rounded-full animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        Send Enquiry
                        <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
                          <path d="M8.5 1L13 5M13 5L8.5 9M13 5H1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                        </svg>
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
