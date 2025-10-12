import { WHATSAPP_CONFIG } from '../constants/config.constant';

interface GenerateWhatsAppURLProps {
  message?: string;
}

export const generateWhatsAppURL = ({ message }: GenerateWhatsAppURLProps = {}): string => {
  const { phoneNumber, countryCode, defaultMessage } = WHATSAPP_CONFIG;

  const finalMessage = message
    ? `Hola, quisiera saber si tienen disponibilidad para ${message} ¿Está disponible?`
    : defaultMessage;

  const url = `https://wa.me/${countryCode}${phoneNumber}?text=${encodeURIComponent(finalMessage)}`;

  return url;
};

