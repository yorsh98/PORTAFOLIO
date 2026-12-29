/* El mismo tramo de "Derechos como testigo" en ocho estilos. Archivos en /public/videos/testigos/{id}.mp4 (scripts/clips/testigos.sh). */
export type VideoStyle = { id: string; name: string; how: string };

export const videoStyles: VideoStyle[] = [
  { id: 'presentadora', name: 'Presentadora', how: 'Avatar creado en HeyGen, con gráficas y subtítulos animados con código en HyperFrames.' },
  { id: 'ilustrado', name: '2D ilustrado', how: 'Personajes, escenarios y movimiento dibujados por completo con código en HyperFrames.' },
  { id: 'arcade', name: 'Arcade', how: 'Personajes y escenarios hechos de cubos con un motor 3D en Python, con marcador y niveles de videojuego.' },
  { id: 'blender', name: 'Blender', how: 'Escenas, personajes y cámara creados con el conector de Blender y scripts de Python.' },
  { id: 'wan', name: 'Wan 2.2', how: 'Todas las tomas generadas con este modelo de video, corriendo en local en mi propio equipo.' },
  { id: 'caricatura', name: 'Caricatura', how: 'El mismo motor 3D en Python, con trazo y proporciones de dibujo animado.' },
  { id: 'codigo', name: '3D con código', how: 'Un motor 3D propio en Python y ModernGL, sin Blender ni modelos de video.' },
  { id: 'wan-guiado', name: 'Blender + Wan 2.2', how: 'Las escenas de Blender guían al modelo de video, para conservar la composición y sumar detalle.' }
];

// En la portada van los cinco que más se distinguen entre sí
export const homeStyles = videoStyles.slice(0, 5);
