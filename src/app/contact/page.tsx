import type { Metadata } from "next";
import ContactSection from "@/components/home/ContactSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Lunocrete LLP — request a sample, discuss a project or develop a custom surface.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#080808] pt-24">
      <div className="container-site section-padding-sm">
        <p className="label-track text-[#3A3A3A] mb-5">Contact</p>
        <h1 className="heading-section text-[#E8E7E2] mb-4" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
          Begin a<br />Conversation
        </h1>
      </div>
      <hr className="rule-line mx-[clamp(1.5rem,5vw,5rem)] mb-0" />
      <ContactSection />
    </div>
  );
}
