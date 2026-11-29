import LegalPage from "@/components/LegalPage";
import { EMAIL } from "@/lib/data";

export const metadata = {
  title: "Terms of Service | Arts by Core9",
  description: "The terms that apply when you use our website or hire Arts by Core9.",
};

const SECTIONS = [
  {
    title: "Acceptance of these terms",
    body: [
      "By using our website or hiring Arts by Core9 (also called Core9 Digital, “we”, “us”), you agree to these terms. If you do not agree, please do not use the site or our services.",
    ],
  },
  {
    title: "Our services",
    body: [
      "We provide creative design services, including logo design, stream banners and overlays, Twitch panels, book covers, illustration and related digital graphics. The exact scope, deliverables, price and timeline for each project are agreed with you in writing (for example in a quote, invoice or message) before work begins.",
    ],
  },
  {
    title: "Orders and payment",
    list: [
      "Prices are quoted per project and shown in US dollars unless we agree otherwise.",
      "Payment is made through the methods listed on our website, such as PayPal, Stripe, Wise or Payoneer.",
      "Work may start once the agreed deposit or payment is received.",
      "You are responsible for any fees charged by your payment provider or bank.",
    ],
  },
  {
    title: "What you provide",
    body: [
      "You agree to give us accurate information, clear feedback and any files or text we need in good time. Delays in your replies may delay delivery. You confirm that you own, or have permission to use, everything you send us, including logos, images, fonts and text.",
    ],
  },
  {
    title: "Revisions and delivery",
    body: [
      "We share drafts for your review and make revisions as agreed for your project. Final files are delivered online once payment is complete. Additional work beyond the agreed scope may be quoted separately.",
    ],
  },
  {
    title: "Ownership and licence",
    body: [
      "When your project is paid for in full, you receive the rights to use the final delivered artwork for its intended purpose. Until then, all drafts, concepts and unused ideas remain our property. We keep the right to use unused concepts and our general techniques for other clients.",
    ],
  },
  {
    title: "Portfolio use",
    body: [
      "Unless you ask us in writing not to, we may show the finished work in our portfolio, website and social media to promote our studio. Tell us before delivery if you want your project kept private.",
    ],
  },
  {
    title: "Refunds and cancellations",
    body: [
      "Refund and cancellation terms are agreed per project. If you cancel after work has started, you are responsible for the work completed up to that point.",
    ],
  },
  {
    title: "Acceptable use of the website",
    body: ["When using our website you agree not to:"],
    list: [
      "Copy, scrape or resell our artwork or content without permission.",
      "Try to break, overload or gain unauthorised access to the site or its systems.",
      "Use the contact form or chatbot to send spam, malicious content or anything unlawful.",
    ],
  },
  {
    title: "Website chatbot",
    body: [
      "Our chatbot uses AI and may sometimes give incomplete or incorrect answers. It does not create a contract or a binding quote. Prices and project terms are only confirmed by us in writing.",
    ],
  },
  {
    title: "Third-party services",
    body: [
      "Our site may link to or rely on third-party services (such as payment providers and social platforms). We are not responsible for their content, availability or policies.",
    ],
  },
  {
    title: "Disclaimer and limit of liability",
    body: [
      "Our services and website are provided “as is”. We work hard to deliver quality results, but we do not guarantee that the artwork will meet any particular commercial outcome, or that it will be free of similarity to existing marks. To the fullest extent permitted by law, our total liability for any claim is limited to the amount you paid us for the project in question, and we are not liable for indirect or consequential losses.",
    ],
  },
  {
    title: "Governing law",
    body: [
      "These terms are governed by the laws of the State of California, United States, without regard to its conflict-of-law rules.",
    ],
  },
  {
    title: "Changes to these terms",
    body: [
      "We may update these terms from time to time. The date at the top shows the latest version. Continued use of our website or services means you accept the updated terms.",
    ],
  },
  {
    title: "Contact us",
    body: [
      `Questions about these terms? Email ${EMAIL} or write to us at 2150 N First St #95131 Ste 400 3004, San Jose, CA 95131, United States.`,
    ],
  },
];

export default function TermsOfServicePage() {
  return (
    <LegalPage
      title="Terms of Service"
      intro="The terms that apply when you use our website or hire us for a design project."
      updated="November 29, 2026"
      sections={SECTIONS}
    />
  );
}