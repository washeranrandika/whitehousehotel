import { MessageCircle, Phone } from "lucide-react";
import { LinkButton } from "@/components/ui/LinkButton";
import {
  buildWhatsAppUrl,
  CALL_HREF,
  CALL_NUMBER_DISPLAY,
  WHATSAPP_NUMBER_DISPLAY,
} from "@/lib/seo";
import { cn } from "@/lib/utils";

interface CallWhatsAppButtonsProps {
  message: string;
  inverse?: boolean;
  block?: boolean;
  className?: string;
}

export function CallWhatsAppButtons({
  message,
  inverse = false,
  block = false,
  className,
}: CallWhatsAppButtonsProps) {
  return (
    <div className={cn("grid gap-2.5", block ? "grid-cols-1 sm:grid-cols-2" : "sm:inline-grid sm:grid-cols-2", className)}>
      <LinkButton
        variant={inverse ? "secondary" : "primary"}
        size="lg"
        href={CALL_HREF}
        aria-label={`Call ${CALL_NUMBER_DISPLAY}`}
        className="gap-2 px-5 whitespace-nowrap"
      >
        <Phone className="w-4 h-4" aria-hidden="true" />
        <span>Call</span>
      </LinkButton>
      <LinkButton
        variant={inverse ? "outlineInverse" : "outline"}
        size="lg"
        href={buildWhatsAppUrl(message)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Check on WhatsApp ${WHATSAPP_NUMBER_DISPLAY}`}
        className="gap-2 px-5 whitespace-nowrap"
      >
        <MessageCircle className="w-4 h-4" aria-hidden="true" />
        <span>WhatsApp</span>
      </LinkButton>
    </div>
  );
}
