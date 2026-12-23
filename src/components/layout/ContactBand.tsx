import Image from "next/image";
import { PhoneIcon } from "@/components/ui/icons";
import { Parallax } from "@/components/ui/Parallax";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/whatsapp";

export function ContactBand() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <Parallax
        from={-6}
        to={6}
        className="absolute -inset-y-[12%] inset-x-0 -z-20"
      >
        <Image
          src="/photos/faisal-mosque-dusk.jpg"
          alt="Faisal Mosque lit up at dusk with Islamabad behind it"
          fill
          sizes="100vw"
          className="object-cover object-[70%_60%]"
        />
      </Parallax>
      <div className="absolute inset-0 -z-10 bg-ink/70 md:bg-transparent md:bg-linear-to-r md:from-ink md:from-25% md:via-ink/75 md:via-50% md:to-ink/0" />
      <Reveal stagger className="wrap py-14 sm:py-32">
        <h2 className="h2 max-w-xl">
          Send your budget. Get two or three real options back.
        </h2>
        <p className="mt-4 max-w-lg text-lg">
          Tell Awais what you can spend and where you&apos;d like to be. He
          replies on WhatsApp with a shortlist and the pros and cons of each.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <WhatsAppButton message="Hi Awais Associates, please send me 2-3 options in Islamabad. My budget is: ">
            Get a shortlist
          </WhatsAppButton>
          <a href={PHONE_HREF} className="btn btn-line">
            <PhoneIcon />
            {PHONE_DISPLAY}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
