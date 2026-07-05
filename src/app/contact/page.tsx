import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a maternity or portrait session with Where Light Becomes Life.",
};

export default function ContactPage() {
  return (
    <PageShell
      kicker="Contact"
      title={
        <>
          Say <span className="text-gold-bright italic">hello</span>
        </>
      }
      intro="Tell me about your story and the season you're in — I'll reply within two business days with availability and a session guide."
    >
      <div className="grid gap-16 md:grid-cols-[1.2fr_1fr] lg:gap-24">
        <Reveal>
          {/* Placeholder form — wire to your form service or email backend. */}
          <form
            className="space-y-8"
            action={`mailto:${site.email}`}
            method="post"
            encType="text/plain"
          >
            <Field label="Your name" name="name" type="text" />
            <Field label="Email address" name="email" type="email" />
            <div>
              <label htmlFor="session" className="kicker mb-3 block">
                Session type
              </label>
              <select
                id="session"
                name="session"
                suppressHydrationWarning
                className="w-full border-b border-line bg-transparent py-3 text-sm font-light text-cream outline-none transition-colors focus:border-gold"
                defaultValue="maternity"
              >
                <option value="maternity" className="bg-ink">
                  Maternity
                </option>
                <option value="portrait" className="bg-ink">
                  Portrait
                </option>
                <option value="other" className="bg-ink">
                  Something else
                </option>
              </select>
            </div>
            <div>
              <label htmlFor="message" className="kicker mb-3 block">
                Your story
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                suppressHydrationWarning
                placeholder="Due dates, dreams, questions — all welcome."
                className="w-full resize-none border-b border-line bg-transparent py-3 text-sm font-light text-cream placeholder:text-cream-dim/50 outline-none transition-colors focus:border-gold"
              />
            </div>
            <button
              type="submit"
              className="inline-block cursor-pointer border border-gold/70 px-11 py-4 text-[0.7rem] tracking-[0.32em] text-gold-bright uppercase transition-all duration-500 hover:bg-gold hover:text-ink"
            >
              Send Inquiry
            </button>
          </form>
        </Reveal>

        <Reveal delay={150}>
          <div className="space-y-10 border-l border-line/50 pl-10">
            <div>
              <p className="kicker mb-3">Email</p>
              <a
                href={`mailto:${site.email}`}
                className="font-display text-xl font-light text-cream transition-colors hover:text-gold-bright"
              >
                {site.email}
              </a>
            </div>
            <div>
              <p className="kicker mb-3">Studio</p>
              <p className="text-sm leading-relaxed font-light text-cream-dim">
                Natural-light studio sessions and
                <br />
                golden-hour locations, by appointment.
              </p>
            </div>
            <div>
              <p className="kicker mb-3">Follow</p>
              <a
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-light text-cream-dim transition-colors hover:text-gold-bright"
              >
                Instagram
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </PageShell>
  );
}

function Field({
  label,
  name,
  type,
}: {
  label: string;
  name: string;
  type: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="kicker mb-3 block">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        suppressHydrationWarning
        className="w-full border-b border-line bg-transparent py-3 text-sm font-light text-cream outline-none transition-colors focus:border-gold"
      />
    </div>
  );
}
