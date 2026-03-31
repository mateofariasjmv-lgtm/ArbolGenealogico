const nodeType = 'familyNode';
const y0 = 0;   // Abuelos
const y1 = 250; // Tíos / Padres
const y2 = 500; // Primos
const y3 = 750; // Tú, hermanos y Malú

export const initialNodes = [
  // --- RAMA MATERNA ---
  { id: 'abuela-m', type: nodeType, data: { name: 'Esperanza Pilozo', role: 'Abuela', category: 'default' }, position: { x: 700, y: y0 } },
  { id: 'abuelo-m1', type: nodeType, data: { name: 'Jacinto Gamboa', role: 'Abuelo', category: 'default' }, position: { x: 200, y: y0 } },
  { id: 'abuelo-m2', type: nodeType, data: { name: 'Luis León', role: 'Abuelo', category: 'default' }, position: { x: 1200, y: y0 } },

  // Tíos Maternos M1 y Parejas
  { id: 'tio-m1-1', type: nodeType, data: { name: 'Luis Gamboa', role: 'Tío', category: 'materna_tios' }, position: { x: -400, y: y1 } },
  { id: 'esp-m1-1', type: nodeType, data: { name: 'Esposa Tío 1', role: 'Pareja', category: 'pareja' }, position: { x: -240, y: y1 } },
  { id: 'tio-m1-2', type: nodeType, data: { name: 'Geovanny Gamboa', role: 'Tío', category: 'materna_tios' }, position: { x: 150, y: y1 } },
  { id: 'esp-m1-2', type: nodeType, data: { name: 'Jessica Mancilla', role: 'Tía', category: 'pareja' }, position: { x: 310, y: y1 } },
  { id: 'tia-m1-3', type: nodeType, data: { name: 'Esther Gamboa', role: 'Tía', category: 'materna_tios' }, position: { x: 550, y: y1 } },
  { id: 'esp-m1-3', type: nodeType, data: { name: 'Esposo ✝', role: 'Pareja (Fallecido)', category: 'pareja' }, position: { x: 710, y: y1 } },
  { id: 'mama', type: nodeType, data: { name: 'Eulalia Gamboa\n(Charito)', role: 'Mamá', category: 'nuclear' }, position: { x: 950, y: y1 } },

  // Tíos Maternos M2
  { id: 'tio-m2-1', type: nodeType, data: { name: 'Cristhian León', role: 'Tío', category: 'materna_tios' }, position: { x: 1250, y: y1 } },
  { id: 'tio-m2-fallecido', type: nodeType, data: { name: 'Luigi León✝', role: 'Fallecido', category: 'materna_tios' }, position: { x: 1450, y: y1 } },

  // LOS 11 PRIMOS MATERNOS (LISTA MANUAL PARA QUE NO SE PIERDAN)
  // Hijos de Luis Gamboa (6)
  { id: 'p-m1-1', type: nodeType, data: { name: 'Vannesa Gamboa', role: 'Primo', category: 'materna_primos' }, position: { x: -700, y: y2 } },
  { id: 'p-m1-2', type: nodeType, data: { name: 'Karen Gamboa', role: 'Primo', category: 'materna_primos' }, position: { x: -550, y: y2 } },
  { id: 'p-m1-3', type: nodeType, data: { name: 'Snayder Gamboa', role: 'Primo', category: 'materna_primos' }, position: { x: -400, y: y2 } },
  { id: 'p-m1-4', type: nodeType, data: { name: 'Primo 4', role: 'Primo', category: 'materna_primos' }, position: { x: -250, y: y2 } },
  { id: 'p-m1-5', type: nodeType, data: { name: 'Neymar Gamboa', role: 'Primo', category: 'materna_primos' }, position: { x: -100, y: y2 } },
  { id: 'p-m1-6', type: nodeType, data: { name: 'Primo 6', role: 'Primo', category: 'materna_primos' }, position: { x: 50, y: y2 } },
  
  // Hijos de Geovanny Gamboa (3)
  { id: 'p-m2-1', type: nodeType, data: { name: 'Jordan Gamboa', role: 'Primo', category: 'materna_primos' }, position: { x: 200, y: y2 } },
  { id: 'p-m2-2', type: nodeType, data: { name: 'Edwin Gamboa', role: 'Primo', category: 'materna_primos' }, position: { x: 350, y: y2 } },
  { id: 'p-m2-3', type: nodeType, data: { name: 'Eduardo Gamboa', role: 'Primo', category: 'materna_primos' }, position: { x: 500, y: y2 } },
  
  // Hijos de Esther Gamboa (2)
  { id: 'p-m3-1', type: nodeType, data: { name: 'Jahaira Martinez', role: 'Primo', category: 'materna_primos' }, position: { x: 650, y: y2 } },
  { id: 'p-m3-2', type: nodeType, data: { name: 'Sebastian Martinez', role: 'Primo', category: 'materna_primos' }, position: { x: 800, y: y2 } },

  // --- RAMA PATERNA ---
  { id: 'abuelo-p', type: nodeType, data: { name: 'Antero Farias', role: 'Abuelo', category: 'default' }, position: { x: 2100, y: y0 } },
  { id: 'abuela-p', type: nodeType, data: { name: 'Victoria Mendoza', role: 'Abuela', category: 'default' }, position: { x: 2260, y: y0 } },
  { id: 'tio-p1', type: nodeType, data: { name: 'Katherine Farias', role: 'Tía', category: 'paterna_tios' }, position: { x: 1750, y: y1 } },
  { id: 'esp-p1', type: nodeType, data: { name: 'Nelson Mejia', role: 'Pareja', category: 'pareja' }, position: { x: 1910, y: y1 } },
  { id: 'tio-p2', type: nodeType, data: { name: 'Luis Farias', role: 'Tío', category: 'paterna_tios' }, position: { x: 2100, y: y1 } },
  { id: 'esp-p2', type: nodeType, data: { name: 'Sandra', role: 'Pareja', category: 'pareja' }, position: { x: 2260, y: y1 } },
  { id: 'tio-p3', type: nodeType, data: { name: 'Pablo Farias', role: 'Tío', category: 'paterna_tios' }, position: { x: 2450, y: y1 } },
  { id: 'esp-p3', type: nodeType, data: { name: 'Jahaira Arias', role: 'Pareja', category: 'pareja' }, position: { x: 2610, y: y1 } },
  { id: 'papa', type: nodeType, data: { name: 'Daniel Farias', role: 'Papá', category: 'nuclear' }, position: { x: 2850, y: y1 } },

  // PRIMOS PATERNOS
  { id: 'p-p1-1', type: nodeType, data: { name: 'Mariuxi Mejia', role: 'Primo', category: 'paterna_primos' }, position: { x: 1400, y: y2 } },
  { id: 'p-p1-2', type: nodeType, data: { name: 'Belén Mejia', role: 'Primo', category: 'paterna_primos' }, position: { x: 1560, y: y2 } },
  { id: 'p-p1-3', type: nodeType, data: { name: 'Pescadito ✝', role: 'Fallecido', category: 'paterna_primos' }, position: { x: 1720, y: y2 } },
  { id: 'p-p1-4', type: nodeType, data: { name: 'Dylan Mejia', role: 'Primo', category: 'paterna_primos' }, position: { x: 1880, y: y2 } },
  { id: 'p-p2-1', type: nodeType, data: { name: 'Jahir Farias', role: 'Primo', category: 'paterna_primos' }, position: { x: 2050, y: y2 } },
  { id: 'p-p2-2', type: nodeType, data: { name: 'Kevin Farias', role: 'Primo', category: 'paterna_primos' }, position: { x: 2210, y: y2 } },
  { id: 'p-p2-3', type: nodeType, data: { name: 'Suca', role: 'Primo', category: 'paterna_primos' }, position: { x: 2370, y: y2 } },
  { id: 'p-p3-1', type: nodeType, data: { name: 'Jhon Farias', role: 'Primo', category: 'paterna_primos' }, position: { x: 2530, y: y2 } },
  { id: 'p-p3-2', type: nodeType, data: { name: 'Valeska Farias', role: 'Primo', category: 'paterna_primos' }, position: { x: 2690, y: y2 } },

  // NÚCLEO FAMILIAR
  { id: 'hermano-1', type: nodeType, data: { name: 'Elian Farias', role: 'Hermano', category: 'nuclear' }, position: { x: 1650, y: y3 } },
  { id: 'hermana', type: nodeType, data: { name: 'Joselyn Sánchez', role: 'Hermana', category: 'nuclear' }, position: { x: 1850, y: y3 } },
  { id: 'cuñado', type: nodeType, data: { name: 'Paul Salazar', role: 'Cuñado', category: 'pareja' }, position: { x: 2010, y: y3 } },
  { id: 'yo', type: nodeType, data: { name: 'Mateo Javier Farias', role: 'Yo', category: 'nuclear' }, position: { x: 2200, y: y3 } },
  { id: 'perrita', type: nodeType, data: { name: '🐶 MALÚ ✝', role: 'Amor Eterno', category: 'mascota' }, position: { x: 2400, y: y3 } },
];

export const initialEdges = [
  // --- PAREJAS ---
  { id: 'e-pm1', source: 'tio-m1-1', target: 'esp-m1-1', style: { strokeDasharray: '5,5' } },
  { id: 'e-pm2', source: 'tio-m1-2', target: 'esp-m1-2', style: { strokeDasharray: '5,5' } },
  { id: 'e-pm3', source: 'tia-m1-3', target: 'esp-m1-3', style: { strokeDasharray: '5,5' } },
  { id: 'e-pp1', source: 'tio-p1', target: 'esp-p1', style: { strokeDasharray: '5,5' } },
  { id: 'e-pp2', source: 'tio-p2', target: 'esp-p2', style: { strokeDasharray: '5,5' } },
  { id: 'e-pp3', source: 'tio-p3', target: 'esp-p3', style: { strokeDasharray: '5,5' } },
  { id: 'e-h-cu', source: 'hermana', target: 'cuñado', style: { strokeDasharray: '5,5' } },

  // --- MATRIMONIOS ABUELA ---
  { id: 'e-m1-ab', source: 'abuelo-m1', target: 'abuela-m', label: '1er Matrimonio', animated: true, style: { strokeDasharray: '5,5', stroke: '#fb7185' } },
  { id: 'e-m2-ab', source: 'abuelo-m2', target: 'abuela-m', label: '2do Matrimonio', animated: true, style: { strokeDasharray: '5,5', stroke: '#fb7185' } },

  // --- LAZOS MATERNOS ---
  { id: 'e-h1', source: 'abuelo-m1', target: 'tio-m1-1' },
  { id: 'e-h2', source: 'abuelo-m1', target: 'tio-m1-2' },
  { id: 'e-h3', source: 'abuelo-m1', target: 'tia-m1-3' },
  { id: 'e-h4', source: 'abuelo-m1', target: 'mama' },
  { id: 'e-m2-h1', source: 'abuelo-m2', target: 'tio-m2-1' },
  { id: 'e-m2-h2', source: 'abuelo-m2', target: 'tio-m2-fallecido' },

  // CONEXIONES PRIMOS MATERNOS (HIJO POR HIJO)
  { id: 'ec1-1', source: 'tio-m1-1', target: 'p-m1-1' },
  { id: 'ec1-2', source: 'tio-m1-1', target: 'p-m1-2' },
  { id: 'ec1-3', source: 'tio-m1-1', target: 'p-m1-3' },
  { id: 'ec1-4', source: 'tio-m1-1', target: 'p-m1-4' },
  { id: 'ec1-5', source: 'tio-m1-1', target: 'p-m1-5' },
  { id: 'ec1-6', source: 'tio-m1-1', target: 'p-m1-6' },
  { id: 'ec2-1', source: 'tio-m1-2', target: 'p-m2-1' },
  { id: 'ec2-2', source: 'tio-m1-2', target: 'p-m2-2' },
  { id: 'ec2-3', source: 'tio-m1-2', target: 'p-m2-3' },
  { id: 'ec3-1', source: 'tia-m1-3', target: 'p-m3-1' },
  { id: 'ec3-2', source: 'tia-m1-3', target: 'p-m3-2' },

  // --- LAZOS PATERNOS ---
  { id: 'e-ap-ab-p', source: 'abuelo-p', target: 'abuela-p', style: { strokeDasharray: '5,5' } },
  { id: 'e-ph1', source: 'abuelo-p', target: 'tio-p1' },
  { id: 'e-ph2', source: 'abuelo-p', target: 'tio-p2' },
  { id: 'e-ph3', source: 'abuelo-p', target: 'tio-p3' },
  { id: 'e-ph4', source: 'abuelo-p', target: 'papa' },

  // Primos Paternos
  { id: 'e-pp1-1', source: 'tio-p1', target: 'p-p1-1' },
  { id: 'e-pp1-2', source: 'tio-p1', target: 'p-p1-2' },
  { id: 'e-pp1-3', source: 'tio-p1', target: 'p-p1-3' },
  { id: 'e-pp1-4', source: 'tio-p1', target: 'p-p1-4' },
  { id: 'e-pp2-1', source: 'tio-p2', target: 'p-p2-1' },
  { id: 'e-pp2-2', source: 'tio-p2', target: 'p-p2-2' },
  { id: 'e-pp2-3', source: 'tio-p2', target: 'p-p2-3' },
  { id: 'e-pp3-1', source: 'tio-p3', target: 'p-p3-1' },
  { id: 'e-pp3-2', source: 'tio-p3', target: 'p-p3-2' },

  // --- NÚCLEO MATEO ---
  { id: 'e-mama-papa', source: 'mama', target: 'papa', label: 'Unión', animated: true, style: { stroke: '#34d399', strokeWidth: 4 } },
  { id: 'hijo-1', source: 'mama', target: 'hermano-1' },
  { id: 'hijo-2', source: 'mama', target: 'hermana' },
  { id: 'hijo-yo', source: 'mama', target: 'yo', style: { stroke: '#34d399', strokeWidth: 2 } },
  { id: 'e-perrita', source: 'yo', target: 'perrita', animated: true, style: { stroke: '#f9a8d4', strokeWidth: 2 } },
];