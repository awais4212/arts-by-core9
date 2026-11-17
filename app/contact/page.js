import { PageHero, Section, Eyebrow, Heading } from "@/components/ui";
import ContactForm from "@/components/ContactForm";
import SocialIcons from "@/components/SocialIcons";
import { EMAIL } from "@/lib/data";

export const metadata = { title: "Contact — Arts by Core9" };

// Opens Gmail's compose window with the "To" address already filled in
const GMAIL_COMPOSE = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent(
  "New project enquiry"
)}`;

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="LET'S CREATE TOGETHER"
        lines={["Have a project", "in mind?"]}
        text="Tell us what you are imagining. We would love to hear about it and help bring it to life."
      />

      <Section>
        <Eyebrow>START A CONVERSATION</Eyebrow>
        <Heading>Let&apos;s make something extraordinary.</Heading>
        <div className="mt-10 grid gap-12 md:grid-cols-[1.4fr_1fr]">
          <ContactForm />
          <div className="space-y-10">
            <div>
              <p className="text-sm text-white/55">Prefer email?</p>
              <a
                href={GMAIL_COMPOSE}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block text-lg font-semibold text-[#E4001B] hover:underline"
              >
                {EMAIL}
              </a>
            </div>
            <div>
              <p className="text-sm text-white/55">Follow the studio</p>
              <SocialIcons className="mt-3" only={["Instagram", "Behance", "LinkedIn"]} />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}