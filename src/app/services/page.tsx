import type { Metadata } from "next";
import servicesData from "@/data/services.json";
import type { Service } from "@/lib/types";
import { ContactBand } from "@/components/layout/ContactBand";
import { CheckIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { PageHeader } from "@/components/ui/PageHeader";
import { waLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Services | Awais Associates Islamabad",
  description:
    "Buying, selling, investment advice, file verification, site visits and construction guidance for Islamabad property.",
};

const services = servicesData as Service[];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Help with every part of a property deal"
        intro="Use Awais for the whole journey, or only for the part you need, such as checking a file or planning a site visit."
      />
      <div className="wrap py-2 sm:py-14">
        {services.map((s) => (
          <section
            key={s.id}
            id={s.id}
            className="border-b border-line py-8 last:border-0 lg:py-14"
          >
            <Reveal stagger className="grid gap-6 lg:grid-cols-2 lg:gap-16">
              <div>
                <h2 className="text-2xl sm:text-3xl">{s.name}</h2>
                <p className="mt-2 max-w-lg text-muted sm:mt-3 sm:text-lg">
                  {s.description}
                </p>
                <a
                  href={waLink(
                    `Hi Awais Associates, I want to discuss: ${s.name}.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link mt-3 inline-block"
                >
                  Ask about this on WhatsApp
                </a>
              </div>
              <ul className="grid content-start gap-3.5">
                {s.bullets.map((b) => (
                  <li key={b} className="flex gap-3">
                    <CheckIcon className="mt-0.5 size-5 shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
            </Reveal>
          </section>
        ))}
      </div>
      <ContactBand />
    </>
  );
}
