import React, { memo } from 'react';
import { Handle, Position } from '@xyflow/react';

export default memo(({ data }) => {
  // Definición de colores neón pastel (clase de Tailwind para el borde, color para el brillo)
  const categoryStyles = {
    materna_tios: { 
      borderColor: 'border-rose-400', 
      glowColor: '#fb7185', // Rosa neón
      glowIntensity: '0 0 15px 2px'
    },
    materna_primos: { 
      borderColor: 'border-orange-300', 
      glowColor: '#fdba74', // Naranja neón
      glowIntensity: '0 0 12px 1px'
    },
    paterna_tios: { 
      borderColor: 'border-sky-400', 
      glowColor: '#38bdf8', // Azul neón
      glowIntensity: '0 0 15px 2px'
    },
    paterna_primos: { 
      borderColor: 'border-indigo-400', 
      glowColor: '#818cf8', // Índigo neón
      glowIntensity: '0 0 12px 1px'
    },
    nuclear: { 
      borderColor: 'border-emerald-400', 
      glowColor: '#34d399', // Esmeralda neón
      glowIntensity: '0 0 20px 4px', // Brillo más intenso para tu familia
      isPulsing: true
    },
    pareja: { 
      borderColor: 'border-slate-500', 
      glowColor: '#94a3b8', // Gris neón suave
      glowIntensity: '0 0 10px 1px',
      isItalic: true
    },
    mascota: { 
      borderColor: 'border-pink-300', 
      glowColor: '#f9a8d4', // Rosa neón especial
      glowIntensity: '0 0 18px 3px', 
      isCircular: true
    },
    default: { 
      borderColor: 'border-white', 
      glowColor: '#ffffff', // Blanco neón
      glowIntensity: '0 0 15px 2px'
    }
  };

  // Seleccionamos el estilo; si no existe la categoría, usamos el default
  const style = categoryStyles[data.category] || categoryStyles.default;

  // Clases CSS dinámicas para Tailwind
  const borderClass = style.borderColor;
  const shapeClass = style.isCircular ? 'rounded-full px-5 py-5 min-w-[120px]' : 'rounded-xl px-4 py-2 min-w-[150px]';
  const textClass = style.isItalic ? 'italic' : 'font-bold';
  const pulseClass = style.isPulsing ? 'animate-pulse' : '';

  // Brillo neón dinámico usando style inline
  const glowStyle = {
    boxShadow: `${style.glowIntensity} ${style.glowColor}`,
    textShadow: `0 0 5px ${style.glowColor}`, // Brillo en el texto también
  };

  return (
    <div 
      className={`bg-gray-950 border-2 text-center transition-all hover:scale-105 shadow-lg ${borderClass} ${shapeClass} ${pulseClass}`}
      style={glowStyle}
    >
      {/* Conector de entrada (Padres) */}
      <Handle 
        type="target" 
        position={Position.Top} 
        className="w-3 h-3 border-2 border-gray-950" 
        style={{ background: style.glowColor, boxShadow: `0 0 10px ${style.glowColor}` }} // Punto neón
      />
      
      <div className="flex flex-col items-center justify-center">
        <div className={`text-sm text-white leading-tight whitespace-pre-wrap ${textClass}`}>
          {data.name}
        </div>
        <div className="text-[10px] text-gray-400 font-medium uppercase mt-1 tracking-widest opacity-80">
          {data.role}
        </div>
      </div>

      {/* Conector de salida (Hijos) */}
      <Handle 
        type="source" 
        position={Position.Bottom} 
        className="w-3 h-3 border-2 border-gray-950" 
        style={{ background: style.glowColor, boxShadow: `0 0 10px ${style.glowColor}` }} // Punto neón
      />
    </div>
  );
});