import { useState, useEffect } from 'react';

export const useActiveSection = () => {
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section');
      let currentSection = '';

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();

        // Ajustar el margen para detectar la sección antes de que esté completamente visible
        const threshold = 350; // Puedes ajustar este valor según tu preferencia

        if (rect.top <= threshold && rect.bottom >= threshold) {
          currentSection = section.id;
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);

    // Ejecutar el handleScroll para detectar la sección activa al cargar la página
    handleScroll();

    // Limpiar el evento al desmontar el componente
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return activeSection;
};
