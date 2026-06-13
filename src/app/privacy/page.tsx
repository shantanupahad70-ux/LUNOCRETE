import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#080808] pt-24">
      <div className="container-narrow section-padding">
        <p className="label-track text-[#3A3A3A] mb-5">Legal</p>
        <h1 className="heading-section text-[#E8E7E2] mb-8" style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}>
          Privacy Policy
        </h1>
        <div className="prose prose-invert max-w-none space-y-6">
          <p className="body-copy text-sm text-[#5A5A5A]">Last updated: {new Date().getFullYear()}</p>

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
            <div key={section.title} className="border-t border-[#1C1C1C] pt-6">
              <h2 className="heading-section text-[#E8E7E2] text-lg mb-3">{section.title}</h2>
              <p className="body-copy text-sm text-[#5A5A5A]">{section.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
