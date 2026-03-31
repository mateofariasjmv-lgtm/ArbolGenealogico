import React, { useCallback } from 'react';
import {
  ReactFlow,
  useNodesState,
  useEdgesState,
  addEdge,
  Background,
  Controls,
  MiniMap,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { initialNodes, initialEdges } from './initial-elements';
import CustomNode from './CustomNode';

// Registramos el tipo de nodo personalizado
const nodeTypes = {
  familyNode: CustomNode,
};

// OPCIONES DE CONEXIÓN INNNOVADORAS (Efecto Neón Líquido)
const edgeOptions = {
  type: 'smoothstep', // Curvas suaves y limpias
  animated: true, // Flujo de energía constante
  style: { 
    strokeWidth: 3, // Tubos de energía más gruesos
    stroke: '#e2e8f0', // Color base blanco suave
    filter: 'drop-shadow(0 0 10px rgba(255, 255, 255, 0.6))', // Brillo neón a toda la línea
  },
  labelStyle: { fill: '#cbd5e1', fontWeight: 600, fontSize: '10px', textShadow: '0 0 5px rgba(255,255,255,0.5)' },
  labelBgStyle: { fill: '#0f172a', fillOpacity: 0.8 }, // Fondo oscuro para etiquetas
};

export default function App() {
  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, , onEdgesChange] = useEdgesState(initialEdges);

  // EFECTO INNOVADOR DE FONDO PARALLAX
  // Al arrastrar el árbol, el fondo de partículas se mueve más lento para dar profundidad
  const onMove = useCallback((evt, { x, y, zoom }) => {
    // Obtenemos el fondo SVG de React Flow
    const background = document.querySelector('.react-flow__background');
    if (background) {
      // Movemos el fondo sutilmente en dirección opuesta al arrastre
      // (10% de la velocidad de arrastre)
      background.style.backgroundPosition = `${x * -0.1}px ${y * -0.1}px`;
    }
  }, []);

  return (
    <div className="w-full h-screen bg-gray-950 flex flex-col font-sans overflow-hidden">
      {/* HEADER PERSONALIZADO (Integrado en el diseño neón) */}
      <header className="p-6 bg-gray-950 border-b border-gray-800 flex justify-between items-center shadow-lg z-10">
        <div>
          <h1 
            className="text-3xl font-black tracking-tighter uppercase text-white"
            style={{ textShadow: '0 0 15px #34d399' }} // Brillo nuclear esmeralda
          >
            Árbol Genealógico Familiar Farias - Gamboa
          </h1>
          <p className="text-gray-500 text-xs font-medium uppercase tracking-widest mt-1 opacity-70">
            La Historia de nuestra Familia
          </p>
        </div>
        <div className="text-right border-l-4 border-emerald-400 pl-4">
          <p className="text-[10px] font-bold text-gray-500 uppercase leading-none opacity-80">Creado por</p>
          <p className="text-xl font-black text-emerald-400 italic">Mateo Javier</p>
        </div>
      </header>

      {/* ÁREA DEL ÁRBOL NEÓN */}
      <div className="flex-grow relative">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          nodeTypes={nodeTypes}
          defaultEdgeOptions={edgeOptions} // Aplicamos el estilo de energía a todas las líneas
          fitView
          minZoom={0.2}
          onMove={onMove} // Activamos el efecto Parallax del fondo
        >
          {/* FONDO DE PARTÍCULAS (Mover sutilmente con onMove) */}
          <Background 
            variant="dots" // Puntos que simulan estrellas o partículas
            gap={20} 
            size={1} 
            color="#334155" // Color sutil de partículas
          />
          <Controls className="bg-gray-900 border-gray-700 shadow-xl" />
          <MiniMap 
            nodeColor={(n) => {
              if (n.data.category === 'nuclear') return '#10b981'; // Esmeralda
              if (n.data.category === 'default') return '#f8fafc'; // Blanco
              return '#64748b'; // Gris default
            }}
          />
        </ReactFlow>
      </div>

      {/* LEYENDA (Opcional, integrada en el diseño) */}
      <footer className="absolute bottom-4 left-4 z-10 bg-gray-900/80 backdrop-blur p-3 rounded-lg border border-gray-700 text-[9px] text-gray-400 flex gap-4 shadow-lg">
        <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-gray-950 border border-rose-400 rounded" style={{ boxShadow: '0 0 10px #fb7185' }}></span> Rama Materna</div>
        <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-gray-950 border border-sky-400 rounded" style={{ boxShadow: '0 0 10px #38bdf8' }}></span> Rama Paterna</div>
        <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-gray-950 border border-emerald-400 animate-pulse rounded" style={{ boxShadow: '0 0 10px #34d399' }}></span> Mi Familia</div>
      </footer>
    </div>
  );
}