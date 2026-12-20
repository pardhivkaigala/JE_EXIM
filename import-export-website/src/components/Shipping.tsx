import { Clock, Globe2, PackageCheck, Plane, ShieldCheck, Thermometer, Wind } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const features = [
  { icon: Clock, title: "24–72 hr Transit", desc: "Express airport-to-airport delivery on confirmed schedules." },
  { icon: Thermometer, title: "Temperature Controlled", desc: "Pre-cooled cargo holds protect freshness from pickup to arrival." },
  { icon: Globe2, title: "Global Hub Network", desc: "Direct connections to the UK, Canada, Singapore, UAE and beyond." },
  { icon: PackageCheck, title: "Export-Grade Packing", desc: "Air-optimised cartons that cut weight without compromising protection." },
  { icon: ShieldCheck, title: "Full Documentation", desc: "Phytosanitary, origin, invoice and air waybill prepared for you." },
  { icon: Wind, title: "Zero Sea Transit Risk", desc: "No weeks at sea — perishables spend hours, not months, in transit." },
];

const destinations = [
  "United Kingdom",
  "Canada",
  "Singapore",
  "UAE",
  "Qatar",
  "Saudi Arabia",
  "Malaysia",
];

export default function Shipping() {
  return (
    <section id="shipping" className="bg-sand py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Exclusively Air Cargo"
          title={
            <>
              We Ship Only by Air,{" "}
              <span className="font-light italic text-gold">So Nothing Waits at Sea.</span>
            </>
          }
          sub="Jahnavi Enterprises exports 100% by air cargo. No sea freight, no long ocean transit — your spices, pulses, rice and fresh produce arrive faster, fresher and fully traceable."
        />

        {/* Exclusivity highlight */}
        <Reveal delay={0.1}>
          <div className="mx-auto mt-10 flex max-w-2xl flex-col items-center gap-3 rounded-2xl border-2 border-gold/50 bg-forest px-6 py-5 text-center shadow-xl shadow-forest/15 sm:flex-row sm:text-left">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold">
              <Plane className="h-6 w-6 text-forest" />
            </span>
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-goldlight">
                Air Cargo Only · No Sea Freight
              </p>
              <p className="mt-1 text-sm font-semibold leading-relaxed text-cream">
                Every consignment we handle travels by air — guaranteed.
              </p>
            </div>
            <span className="ml-auto hidden shrink-0 rounded-full bg-gold px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-forest sm:inline-block">
              100% Air
            </span>
          </div>
        </Reveal>

        {/* Main air cargo feature */}
        <div className="mt-14 grid items-stretch gap-8 lg:grid-cols-2">
          <Reveal>
            <article className="group relative h-full overflow-hidden rounded-3xl bg-forest shadow-xl shadow-forest/15">
              <div className="relative h-full min-h-[380px] overflow-hidden">
                <img
                  src="/images/air-cargo.jpg"
                  alt="Air cargo aircraft being loaded with fresh export produce"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/40 to-transparent" />
                <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-gold px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.25em] text-forest shadow-lg">
                  <Plane className="h-3.5 w-3.5" />
                  Air Cargo
                </div>
                <div className="absolute inset-x-0 bottom-0 p-7 md:p-9">
                  <h3 className="font-display text-3xl font-medium leading-tight text-cream md:text-4xl">
                    Fast. Fresh. Flown Worldwide.
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-cream/70">
                    Perishable-priority air freight for premium spices, pulses, basmati rice, coconuts
                    and fresh fruits and vegetables — reaching buyers in 24–72 hours.
                  </p>
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="grid h-full gap-4 sm:grid-cols-2">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="group rounded-2xl border border-forest/10 bg-cream p-5 transition hover:-translate-y-1 hover:border-gold/50 hover:shadow-lg hover:shadow-forest/10"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest transition group-hover:bg-gold">
                    <f.icon className="h-5 w-5 text-goldlight transition group-hover:text-forest" />
                  </span>
                  <h4 className="mt-4 font-display text-lg font-semibold text-forest">{f.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink/60">{f.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Destinations strip */}
        <Reveal delay={0.2}>
          <div className="mt-10 rounded-2xl border border-forest/10 bg-cream p-6 md:p-8">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-3">
                <Globe2 className="h-5 w-5 text-gold" />
                <p className="text-[11px] font-extrabold uppercase tracking-[0.3em] text-forest/70">
                  Air Routes To
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {destinations.map((d) => (
                  <span
                    key={d}
                    className="rounded-full bg-forest/5 px-3.5 py-1.5 text-xs font-semibold text-forest/75 ring-1 ring-inset ring-forest/10"
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* CTA */}
        <Reveal delay={0.3}>
          <div className="mt-10 flex flex-col items-center justify-between gap-6 rounded-2xl border border-forest/10 bg-cream p-6 md:flex-row md:p-8">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-forest">
                <Plane className="h-5 w-5 text-goldlight" />
              </div>
              <p className="max-w-md text-sm leading-relaxed text-ink/70">
                Need air cargo rates or an urgent shipment plan?{" "}
                <span className="font-bold text-forest">Talk to our air logistics desk.</span>
              </p>
            </div>
            <a
              href="https://wa.me/919949955119?text=Hello%20Jahnavi%20Enterprises%2C%20I%27d%20like%20to%20discuss%20air%20cargo%20export%20rates."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#25D366]/25 transition hover:-translate-y-0.5 hover:bg-[#1ebe57]"
            >
              <svg viewBox="0 0 32 32" className="h-4 w-4 fill-current">
                <path d="M16 3C9 3 3.5 8.5 3.5 15.4c0 2.5.7 4.9 2 7L3 29l6.9-2.2c2 1.1 4.3 1.7 6.6 1.7 6.9 0 12.5-5.5 12.5-12.4C29 8.5 23.4 3 16 3zm0 22.7c-2 0-4-.5-5.7-1.6l-.4-.2-4.1 1.3 1.3-4-.3-.4a10.4 10.4 0 0 1-1.6-5.5c0-5.8 4.8-10.5 10.7-10.5S26.6 9.6 26.6 15.3c0 5.8-4.8 10.4-10.6 10.4z" />
              </svg>
              Chat on WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
