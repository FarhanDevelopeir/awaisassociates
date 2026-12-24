"use client";

import { usePathname } from "next/navigation";
import { PhoneIcon } from "@/components/ui/icons";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { PHONE_HREF } from "@/lib/whatsapp";

/** Always-reachable contact bar on phones. On a project page the message names that project. */
export function MobileBar({
  projects,
}: {
  projects: { slug: string; name: string }[];
}) {
  const pathname = usePathname();
  const project = projects.find((p) => pathname === `/projects/${p.slug}`);

  return (
    <div className="mobile-bar fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2.5 border-t border-line bg-white px-4 pb-[calc(0.6rem+env(safe-area-inset-bottom))] pt-2.5 md:hidden">
      <a href={PHONE_HREF} className="btn btn-line text-ink">
        <PhoneIcon />
        Call
      </a>
      <WhatsAppButton
        className="btn-ink"
        message={
          project
            ? `Hi Awais Associates, I am interested in ${project.name}. Please share the latest prices and payment plan.`
            : "Hi Awais Associates, I'd like to discuss property options in Islamabad."
        }
      >
        WhatsApp
      </WhatsAppButton>
    </div>
  );
}
