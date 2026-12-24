import type { Metadata } from "next";
import Image from "next/image";
import { ContactBand } from "@/components/layout/ContactBand";
import { CheckIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About Awais | Awais Associates Islamabad",
  description:
    "Awais Associates helps families, investors and overseas Pakistanis buy and sell property in Islamabad with documented, transparent deals.",
};

const principles = [
  "Shortlists built on your budget, risk and timeline",
  "The pros and cons of every option, not only the sales pitch",
  "Documents checked before token and bayana",
  "Reachable on WhatsApp and by phone throughout",
];

const clients = [
  {
    title: "Families",
    text: "Upgrading a home or building a first house, in an area that suits daily life.",
  },
  {
    title: "Investors",
    text: "Building a small portfolio with a clear holding period and a way to exit.",
  },
  {
    title: "Overseas Pakistanis",
    text: "Buying from abroad with photos, video and regular updates from the ground.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-ink text-white">
        <div className="wrap grid md:grid-cols-[7fr_5fr] md:gap-14">
          <div className="self-center py-9 sm:py-20">
            <h1 className="h1 rise">Straight advice on Islamabad property</h1>
            <p className="rise rise-2 mt-5 max-w-xl text-lg text-on-ink">
              Awais has spent more than five years working in Islamabad real
              estate and has guided over 50 families through a sale or purchase.
            </p>
          </div>
          <Image
            src="/awais-portrait.jpg"
            alt="Awais of Awais Associates"
            width={768}
            height={1024}
            preload
            sizes="(min-width: 768px) 40vw, 100vw"
            className="aspect-square w-full object-cover object-[50%_65%] max-md:mb-12 max-md:rounded-lg md:h-full md:max-h-[36rem]"
          />
        </div>
      </section>

      <section className="section">
        <Reveal stagger className="wrap grid gap-10 lg:grid-cols-2 lg:gap-20">
          <h2 className="h2 max-w-md">
            Long-term value matters more than a quick sale
          </h2>
          <div>
            <p className="text-lg text-muted">
              Most of the work is in DHA Islamabad, Bahria Town, Gulberg,
              Capital Smart City and the CDA sectors. Knowing a few areas well
              makes it easier to say which option is right, and which one to
              walk away from.
            </p>
            <ul className="mt-7 grid gap-3.5 text-lg">
              {principles.map((p) => (
                <li key={p} className="flex gap-3">
                  <CheckIcon className="mt-1 size-5 shrink-0" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      <section className="section bg-ash">
        <div className="wrap">
          <h2 className="h2">Who Awais works with</h2>
          <Reveal stagger className="mt-9 grid gap-8 md:grid-cols-3 lg:gap-14">
            {clients.map((c) => (
              <div key={c.title} className="border-t-2 border-ink pt-5">
                <h3 className="text-2xl">{c.title}</h3>
                <p className="mt-2 text-lg text-muted">{c.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
