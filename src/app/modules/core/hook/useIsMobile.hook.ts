import { useState, useEffect } from 'react';

export const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Verificar si 'window' está definido para evitar errores en el servidor
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(max-width: 768px)'); // Ajusta el tamaño a lo que consideres "móvil"

      // Función para actualizar el estado
      const handleChange = (e: MediaQueryListEvent) => {
        setIsMobile(e.matches);
      };

      // Inicializar el estado
      setIsMobile(mediaQuery.matches);

      // Añadir el listener para detectar cambios
      mediaQuery.addEventListener('change', handleChange);

      // Limpiar el listener al desmontar el componente
      return () => {
        mediaQuery.removeEventListener('change', handleChange);
      };
    }
  }, []);

  return isMobile;
};
