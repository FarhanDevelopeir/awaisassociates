import type { ReactNode } from "react";
import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/icons";

type WhatsAppButtonProps = {
  message: string;
  children: ReactNode;
  className?: string;
};

export function WhatsAppButton({
  message,
  children,
  className = "btn-ember",
}: WhatsAppButtonProps) {
  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn ${className}`}
    >
      <WhatsAppIcon className="size-5 shrink-0" />
      {children}
    </a>
  );
}
