import React from 'react';

interface Camisa13LogoProps {
  className?: string;
}

export const Camisa13Logo: React.FC<Camisa13LogoProps> = ({ className = '' }) => {
  return (
    <span className={`inline-flex items-center whitespace-nowrap shrink-0 ${className}`}>
      <img
        src="/assets/aistudio/Camisa_13_Gin_sio_de_Esportes_fc98a963.png"
        alt="Camisa 13 Ginásio de Esportes"
        referrerPolicy="no-referrer"
        className="h-11 sm:h-12 w-auto max-w-none object-contain"
      />
    </span>
  );
};
