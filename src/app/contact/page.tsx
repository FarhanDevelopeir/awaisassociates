import type { Metadata } from "next";
import Image from "next/image";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { PhoneIcon } from "@/components/ui/icons";
import { PageHeader } from "@/components/ui/PageHeader";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact | Awais Associates Islamabad",
  description:
    "WhatsApp or call Awais Associates about property in DHA, Bahria Town, Gulberg, Capital Smart City and CDA sectors.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Tell Awais what you're looking for"
        intro="A few details are enough. You'll get a reply on WhatsApp with options and next steps."
      />
      <section className="wrap grid items-start gap-10 py-8 sm:gap-12 sm:py-20 lg:grid-cols-[1fr_22rem] lg:gap-20">
        <EnquiryForm />
        <aside className="overflow-hidden rounded-xl bg-ash">
          <Image
            src="/awais-portrait.jpg"
            alt="Awais of Awais Associates"
            width={768}
            height={1024}
            loading="eager"
            sizes="(min-width: 1024px) 22rem, 100vw"
            className="aspect-square w-full object-cover object-[50%_60%]"
          />
          <div className="p-6">
            <h2 className="text-2xl">Rather talk now?</h2>
            <p className="mt-2 text-muted">
              Call, or message for photos and location pins.
            </p>
            <div className="mt-5 grid gap-3">
              <a href={PHONE_HREF} className="btn btn-ink">
                <PhoneIcon />
                {PHONE_DISPLAY}
              </a>
              <WhatsAppButton
                className="btn-line"
                message="Hi Awais Associates, I want to discuss a property in Islamabad."
              >
                Message on WhatsApp
              </WhatsAppButton>
            </div>
          </div>
        </aside>
      </section>
    </>
  );
}
