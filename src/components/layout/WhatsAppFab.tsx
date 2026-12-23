import { WhatsAppIcon } from "@/components/ui/icons";
import { waLink } from "@/lib/whatsapp";

export function WhatsAppFab() {
  return (
    <a
      href={waLink(
        "Hi Awais Associates, I have a question about property in Islamabad.",
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-30 hidden size-14 items-center justify-center rounded-full bg-[#12784a] text-white shadow-lg ring-2 ring-white transition-colors hover:bg-[#0e633d] md:flex"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
