import { ContactForm } from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <main className="container page-stack narrow-page">
      <section className="page-hero">
        <p className="eyebrow">Contact</p>
        <h1>Let’s talk partnerships, reviews, and story ideas.</h1>
        <p>
          Reach the editorial team at <a href="mailto:hello@techverse.local">hello@techverse.local</a> for
          collaborations, press outreach, product review requests, or community questions.
        </p>
      </section>
      <ContactForm />
    </main>
  );
}
