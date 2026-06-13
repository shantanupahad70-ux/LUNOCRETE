import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#080808] pt-24">
      <div className="container-narrow section-padding">
        <p className="label-track text-[#3A3A3A] mb-5">Legal</p>
        <h1 className="heading-section text-[#E8E7E2] mb-8" style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}>
          Terms of Use
        </h1>
        <div className="space-y-6">
          <p className="body-copy text-sm text-[#5A5A5A]">Last updated: {new Date().getFullYear()}</p>

          {[
            {
              title: "Website use",
              body: "This website is provided by Lunocrete LLP for informational purposes. All content, product descriptions and imagery are subject to change without notice.",
            },
            {
              title: "Intellectual property",
              body: "All content on this website — including text, graphics, logos and product imagery — is the property of Lunocrete LLP and may not be reproduced without written permission.",
            },
            {
              title: "Product information",
              body: "Product specifications, dimensions and performance characteristics shown on this website are indicative and subject to confirmation. Specifications marked as 'Specification to be confirmed' are placeholder values only.",
            },
            {
              title: "Limitation of liability",
              body: "Lunocrete LLP makes no warranties regarding the accuracy or completeness of information on this website. Use of this website is at your own risk.",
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
