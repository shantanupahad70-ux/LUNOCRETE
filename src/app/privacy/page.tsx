import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#F5F3EE] pt-24">
      <div className="container-narrow section-padding">
        <p className="label-track mb-5">Legal</p>
        <h1 className="heading-section text-[#1A1816] mb-8" style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}>
          Privacy Policy
        </h1>
        <div className="space-y-6">
          <p className="body-copy text-sm text-[#9A9692]">Last updated: {new Date().getFullYear()}</p>

          {[
            {
              title: "Data we collect",
              body: "When you submit an enquiry through our contact form, we collect your name, company, role, email address, phone number, city and the content of your message. We may also collect basic analytics data such as page views.",
            },
            {
              title: "How we use your data",
              body: "Your personal data is used solely to respond to your enquiry and to communicate with you about Lunocrete products and services. We do not sell, trade or rent your personal data to third parties.",
            },
            {
              title: "Data retention",
              body: "We retain your contact data only as long as necessary to respond to your enquiry and fulfil any ongoing business relationship. You may request deletion of your data at any time.",
            },
            {
              title: "Your rights",
              body: "You have the right to access, correct or delete any personal data we hold about you. To exercise these rights, contact us at hello@lunocrete.com.",
            },
            {
              title: "Contact",
              body: "For any privacy-related queries, contact Lunocrete LLP at hello@lunocrete.com.",
            },
          ].map((section) => (
            <div key={section.title} className="border-t border-[#D5D1C8] pt-6">
              <h2 className="heading-section text-[#1A1816] text-lg mb-3">{section.title}</h2>
              <p className="body-copy text-sm">{section.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
