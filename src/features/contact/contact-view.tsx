import { ContactForm } from "./contact-form";

/** The whole enquiry fits on one screen. */
export function ContactView() {
  return (
    <section className="aurora grain relative flex min-h-svh items-center pt-20 pb-4">
      <div className="shell hero-copy relative z-10 max-w-6xl">
        <ContactForm />
      </div>
    </section>
  );
}
