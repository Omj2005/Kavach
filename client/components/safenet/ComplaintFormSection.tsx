import { Button } from "@/components/ui/button";

import { Reveal } from "./Reveal";

const incidentTypes = ["Crime", "Fraud", "Weather", "Infrastructure", "Other"];

export function ComplaintFormSection() {
  return (
    <section id="complaint" className="relative py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-primary/10 to-secondary/10" />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-[minmax(0,_0.85fr)_minmax(0,_1.15fr)] md:items-start">
        <div className="space-y-6">
          <Reveal
            as="p"
            className="text-sm font-semibold uppercase tracking-[0.35em] text-primary/60"
          >
            Complaint Registration & Tracking
          </Reveal>
          <Reveal
            as="h2"
            className="text-3xl font-semibold text-foreground sm:text-4xl"
          >
            Register incidents securely and follow real-time resolution updates.
          </Reveal>
          <Reveal as="p" className="text-base text-foreground/65" delay={80}>
            Every submission synchronizes with Firebase for encrypted storage
            and dispatch to partner NGOs. KAVACH AI triages severity and routes
            responses to the fastest-available team.
          </Reveal>
          <Reveal
            as="div"
            className="rounded-3xl border border-primary/20 bg-primary/5 p-6 text-sm text-primary/80"
            delay={120}
          >
            <p className="font-semibold uppercase tracking-[0.3em]">Pro Tips</p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-primary/75">
              <li>Include precise location and time for accurate routing.</li>
              <li>
                Describe severity clearly to prioritize assistance levels.
              </li>
              <li>Keep sensitive personal information minimal and secure.</li>
            </ul>
          </Reveal>
        </div>

        <Reveal
          as="form"
          className="relative space-y-6 rounded-3xl border border-white/10 bg-card/95 p-8"
          delay={140}
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-foreground/55">
              Name
              <input
                type="text"
                placeholder="Full name"
                className="h-12 rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-foreground placeholder:text-foreground/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
            </label>
            <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-foreground/55">
              Email
              <input
                type="email"
                placeholder="you@kavach.ai"
                required
                className="h-12 rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-foreground placeholder:text-foreground/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
            </label>
          </div>
          <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-foreground/55">
            Location
            <input
              type="text"
              placeholder="City, district, or coordinates"
              required
              className="h-12 rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-foreground placeholder:text-foreground/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
          </label>
          <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-foreground/55">
            Incident Type
            <select
              className="h-12 rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
              required
              defaultValue=""
            >
              <option value="" disabled>
                Select category
              </option>
              {incidentTypes.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-foreground/55">
            Description
            <textarea
              rows={5}
              placeholder="Describe the event, people involved, and immediate needs."
              required
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground placeholder:text-foreground/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
          </label>
          <div className="grid gap-4 sm:grid-cols-[minmax(0,_0.65fr)_minmax(0,_0.35fr)] sm:items-center">
            <div className="flex flex-col gap-3">
              <Button type="submit" className="shadow-teal-glow">
                Submit Complaint
              </Button>
              <p className="text-xs uppercase tracking-[0.3em] text-foreground/45">
                Linked directly to Firebase secure data store.
              </p>
            </div>
            <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-foreground/55">
              Track Complaint Status
              <input
                type="text"
                placeholder="Enter Complaint ID"
                className="h-12 rounded-xl border border-dashed border-primary/40 bg-white/5 px-4 text-sm text-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
            </label>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
