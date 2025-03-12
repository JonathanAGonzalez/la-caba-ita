export const generateWhatsAppURL = ({ message }: { message?: string } = {}) => {
  const numberCellPhone = '1170641524';
  const whatsAppDefaultText = 'Hola!, quisiera averiguar';

  const finalWhatsAppMessage = message
    ? `Hola, quisiera saber si tienen disponibilidad para ${message} ¿Está disponible?`
    : whatsAppDefaultText;

  const URL = `https://wa.me/54${numberCellPhone}?text=${encodeURIComponent(
    finalWhatsAppMessage
  )} `;

  return URL;
};
