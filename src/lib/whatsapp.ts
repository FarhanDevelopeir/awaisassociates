export const WHATSAPP_NUMBER = "923165762445";
export const PHONE_DISPLAY = "+92 316 5762445";
export const PHONE_HREF = `tel:+${WHATSAPP_NUMBER}`;

export function waLink(message: string) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}
