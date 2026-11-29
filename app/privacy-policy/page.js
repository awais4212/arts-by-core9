import LegalPage from "@/components/LegalPage";
import { EMAIL } from "@/lib/data";

export const metadata = {
  title: "Privacy Policy | Arts by Core9",
  description: "How Arts by Core9 collects, uses and protects your information.",
};

const SECTIONS = [
  {
    title: "Who we are",
    body: [
      "Arts by Core9 (also called Core9 Digital, “we”, “us”) is a design studio based in San José, California. We create logos, stream banners, Twitch panels, book covers and related artwork. This policy explains what information we collect through our website and services, and how we use it.",
    ],
  },
  {
    title: "Information we collect",
    body: ["We collect only what we need to respond to you and deliver your project:"],
    list: [
      "Contact details you give us, such as your name, email address, phone number and company name.",
      "Project details you send us, such as briefs, references, files, logos and written feedback.",
      "Messages you send through our contact form, email or website chatbot.",
      "Basic technical data, such as browser type, device, pages visited and approximate location, collected automatically when you use the site.",
    ],
  },
  {
    title: "How we use your information",
    list: [
      "To reply to enquiries and provide quotes.",
      "To design, revise and deliver your project.",
      "To send invoices, receipts and project updates.",
      "To improve our website, services and chatbot.",
      "To meet legal and tax obligations and to prevent fraud or abuse.",
    ],
  },
  {
    title: "Website chatbot",
    body: [
      "Our website includes an AI chatbot. What you type into it is sent to our AI service provider so it can generate a reply. Please do not enter passwords, payment card numbers or other sensitive information into the chatbot. If you ask for a human, we may direct you to our team by email or social media.",
    ],
  },
  {
    title: "Payments",
    body: [
      "Payments are handled by third-party providers such as PayPal, Stripe, Wise and Payoneer. We do not see or store your full card or bank details. Your payment information is processed under the privacy policy of the provider you choose.",
    ],
  },
  {
    title: "Cookies and analytics",
    body: [
      "We may use cookies and similar technologies to keep the site working and to understand how it is used. You can block or delete cookies in your browser settings, though some parts of the site may not work as expected.",
    ],
  },
  {
    title: "Sharing your information",
    body: [
      "We do not sell your personal information. We share it only with service providers who help us run our business (for example hosting, email, payment and AI providers), when the law requires it, or to protect our rights. These providers may only use your data to perform services for us.",
    ],
  },
  {
    title: "Your work and files",
    body: [
      "Files and materials you send us are used only to complete your project. Unless you tell us otherwise, we may show the finished work in our portfolio. If you do not want your project shown publicly, tell us before delivery and we will keep it private.",
    ],
  },
  {
    title: "How long we keep data",
    body: [
      "We keep your information for as long as needed to provide our services, keep business and tax records, and resolve disputes. After that we delete or anonymise it.",
    ],
  },
  {
    title: "Your rights",
    body: [
      `Depending on where you live (including California under the CCPA/CPRA), you may have the right to ask what personal information we hold about you, to correct or delete it, and to opt out of the sale or sharing of personal information. We do not sell personal information. To make a request, email us at ${EMAIL}.`,
    ],
  },
  {
    title: "Children",
    body: [
      "Our services are not directed to children under 13, and we do not knowingly collect their personal information. If you believe a child has sent us information, contact us and we will delete it.",
    ],
  },
  {
    title: "Security",
    body: [
      "We take reasonable steps to protect your information, but no website or online service can be completely secure.",
    ],
  },
  {
    title: "Changes to this policy",
    body: [
      "We may update this policy from time to time. The date at the top shows when it was last changed. Continued use of our website or services means you accept the updated policy.",
    ],
  },
  {
    title: "Contact us",
    body: [
      `Questions about this policy? Email ${EMAIL} or write to us at 2150 N First St #95131 Ste 400 3004, San Jose, CA 95131, United States.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="How we collect, use and protect your information when you visit our website or work with us."
      updated="November 29, 2026"
      sections={SECTIONS}
    />
  );
}