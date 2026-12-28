"use client";

import { ArrowRight, CircleCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { Heading } from "@/components/ui/heading";
import { Icon } from "@/components/ui/icon";
import { topics } from "@/content/contact";
import { site } from "@/content/site";

const inputs = [
  { name: "name", label: "Name", type: "text", autoComplete: "name", placeholder: "Your name", required: true },
  { name: "organization", label: "Organization", type: "text", autoComplete: "organization", placeholder: "Club name", required: false },
  { name: "email", label: "Email", type: "email", autoComplete: "email", placeholder: "you@example.com", required: true },
  { name: "phone", label: "Mobile", type: "tel", autoComplete: "tel", placeholder: "+91", required: false },
];

const field =
  "mt-1.5 w-full rounded-xl border border-line bg-mist px-2.5 py-2.5 sm:px-3.5 font-medium text-ink transition-colors placeholder:text-slate/60 max-sm:placeholder:text-xs focus:border-azure focus:bg-white lg:py-3 [&:user-invalid]:border-flame";

/**
 * The site is static, so sending opens the visitor's email app with the enquiry filled in.
 * Swap the submit handler for an API call when a backend exists.
 */
export function ContactForm() {
  const [topic, setTopic] = useState("general");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("topic");
    if (wanted && topics.some((t) => t.id === wanted)) setTopic(wanted);
  }, []);

  function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const label = topics.find((t) => t.id === topic)?.label ?? "";
    const body = [...inputs.map((i) => [i.label, i.name]), ["Message", "message"]]
      .map(([title, key]) => `${title}: ${data.get(key) ?? ""}`)
      .join("\n");
    window.location.href = `mailto:${site.contactEmail}?subject=${encodeURIComponent(`${site.name} enquiry: ${label}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={send} className="grid overflow-hidden rounded-[2rem] bg-white shadow-[0_40px_80px_-40px_rgb(6_27_80/0.45)] lg:grid-cols-[0.85fr_1.15fr]">
      <div className="night grain relative p-5 lg:p-8">
        <div className="relative z-10">
          <Heading as="h1" lead="Let's build " accent="your season." size="lg" className="!text-[clamp(1.7rem,6svh,3rem)]" />
          <fieldset className="mt-4 lg:mt-6">
            <legend className="sr-only">What are you interested in?</legend>
            <div className="flex flex-wrap gap-2 lg:flex-col">
              {topics.map((t) => (
                <label
                  key={t.id}
                  className="flex cursor-pointer items-center gap-3 rounded-full border border-white/15 px-3.5 py-2 text-sm font-bold transition-colors hover:bg-white/10 has-checked:border-orange has-checked:bg-orange has-focus-visible:outline-3 has-focus-visible:outline-white lg:rounded-xl lg:px-4 lg:py-2.5 lg:text-base"
                >
                  <input type="radio" name="topic" value={t.id} checked={topic === t.id} onChange={() => setTopic(t.id)} className="peer sr-only" />
                  <Icon name={t.icon} className="hidden size-5 lg:block" />
                  {t.label}
                  <CircleCheck aria-hidden className="ml-auto hidden size-5 opacity-0 peer-checked:opacity-100 lg:block" />
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      </div>

      <div className="flex flex-col p-5 lg:p-8">
        <div className="grid grid-cols-2 gap-x-3 gap-y-3 lg:gap-x-5 lg:gap-y-5">
          {inputs.map(({ label, ...input }) => (
            <label key={input.name} className="text-sm font-bold text-navy">
              {label}
              {!input.required && <span className="hidden font-medium text-slate sm:inline"> (optional)</span>}
              <input {...input} className={field} />
            </label>
          ))}
        </div>
        <label className="mt-3 flex flex-1 flex-col text-sm font-bold text-navy lg:mt-5">
          Message
          <textarea name="message" rows={2} required placeholder="Tell us about your team or event" className={`${field} min-h-16 flex-1 resize-none`} />
        </label>

        <button type="submit" className="btn-crease mt-4 flex min-h-12 items-center justify-center gap-2 rounded-lg font-bold text-white lg:mt-6">
          Send enquiry
          <ArrowRight aria-hidden className="size-5" />
        </button>
        <p role="status" className="mt-2 text-center text-sm font-bold text-navy empty:hidden">
          {sent && `Your email app should open. If it doesn't, write to ${site.contactEmail}`}
        </p>
      </div>
    </form>
  );
}
