import type { Metadata } from "next";
import Image from "next/image";
import { ContactBand } from "@/components/layout/ContactBand";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { waLink } from "@/lib/whatsapp";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "CDA Sectors | Awais Associates Islamabad",
  description:
    "Ready homes and apartments in Islamabad's CDA sectors, including E-11, F-11, G-13, G-14 and I-8.",
};

const sectors = ["E-11", "F-11", "G-13", "G-14", "I-8"];

const reasons = [
  {
    title: "Ready to live in",
    text: "Houses and apartments in established neighbourhoods, with possession available.",
  },
  {
    title: "Steady rental demand",
    text: "Working professionals and families look for homes here all year.",
  },
  {
    title: "Close to everything",
    text: "Direct access to Islamabad's main business and commercial areas.",
  },
];

export default function CdaSectorsPage() {
  return (
    <>
      <section className="relative isolate bg-ink text-white">
        <Image
          src="/photos/constitution-avenue.jpg"
          alt="Islamabad's green sectors and main avenue seen from the Margalla Hills"
          fill
          preload
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink/90 to-ink/45" />
        <div className="wrap py-14 sm:py-36">
          <h1 className="h1 rise max-w-3xl">Ready homes in the CDA sectors</h1>
          <p className="rise rise-2 mt-5 max-w-xl text-lg">
            For families and investors who want to be in Islamabad itself, not
            on its edge.
          </p>
          <WhatsAppButton
            className="btn-ember mt-8"
            message="Hi Awais Associates, I want to explore homes in the CDA sectors."
          >
            Ask what&apos;s available
          </WhatsAppButton>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="h2">Pick a sector to ask about</h2>
          <Reveal
            as="ul"
            stagger
            className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
          >
            {sectors.map((s) => (
              <li key={s} className="last:max-sm:col-span-2">
                <a
                  href={waLink(
                    `Hi Awais Associates, what homes or apartments are available in ${s}, Islamabad?`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-lg bg-ash p-5 transition-colors hover:bg-ink hover:text-white sm:p-6"
                >
                  <span className="block text-4xl font-bold tracking-tight">
                    {s}
                  </span>
                  <span className="mt-3 block text-sm text-muted sm:mt-6 sm:text-base group-hover:text-on-ink">
                    Ask on WhatsApp
                  </span>
                </a>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section bg-ash">
        <div className="wrap">
          <h2 className="h2 max-w-xl">Why people choose a CDA sector</h2>
          <Reveal stagger className="mt-9 grid gap-8 md:grid-cols-3 lg:gap-14">
            {reasons.map((r) => (
              <div key={r.title} className="border-t-2 border-ink pt-5">
                <h3 className="text-2xl">{r.title}</h3>
                <p className="mt-2 text-lg text-muted">{r.text}</p>
              </div>
            ))}
          </Reveal>
          <p className="mt-10 max-w-2xl text-muted">
            Supply is limited, and documentation is usually more structured than
            in many private schemes. Awais still checks every file before you
            pay.
          </p>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
