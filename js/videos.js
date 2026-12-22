/* Origen: Generado con IA (PEC 06, fase 27). Lista de los vídeos descargados por Carmen.
   Revisado por Carmen: [pendiente · anota aquí lo que cambies a mano] */
/* Disto · lista de vídeos de la página Vídeo
   Para añadir un vídeo nuevo:
   1. Pon el archivo .mp4 en la carpeta media/
   2. Añade una línea aquí con:
      src: ruta del archivo (los espacios se escriben %20)
      t:   título de la canción
      a:   artista
      d:   (opcional) clave del disco, el nombre de su portada en assets/discos/ sin .jpg,
           para que al pulsar el vídeo se abra su ficha
   La página coloca los vídeos sola entre las portadas de los discos. */
window.DISTO_VIDEOS = [
  { src: 'media/rusowsky%20-%20neo%20roneo%20ft.%20LATIN%20MAFIA.mp4', t: 'neo roneo', a: 'rusowsky ft. LATIN MAFIA', d: 'rusowsky-d' },
  { src: 'media/rusowsky%20-%20mwah%20%203%20ft.%20Dinamarca.mp4', t: 'mwah 3', a: 'rusowsky ft. Dinamarca', d: 'rusowsky-d' },
  /* IA · fase 46: copias ligeras (H.264, sin sonido) de los vídeos de media/, que pesaban demasiado para GitHub.
     p: (opcional) imagen que se ve mientras carga */
  { src: 'assets/video/judeline-inri.mp4', t: 'INRI', a: 'Judeline', d: 'judeline' },
  { src: 'assets/video/cruzzi-foxy-eyes.mp4', t: 'Foxy Eyes', a: 'Cruzzi', p: 'assets/discos/cruzzi-mc.jpg' },
  { src: 'assets/video/boncalso-200kmh.mp4', t: '200 km/h', a: 'Bon Calso', p: 'assets/discos/boncalso-hs.jpg' },
  /* IA · fase 52 */
  { src: 'assets/video/nicomiseria-tu-ex.mp4', t: 'TU EX', a: 'Nico Miseria & Simona' },
  { src: 'assets/video/boncalso-sin-un-plan.mp4', t: 'Sin Un Plan', a: 'Bon Calso' }
];

/* IA · fase 28: portadas que salen en Vídeo (no todo el catálogo).
   Cada una es el nombre de su portada en assets/discos/ sin .jpg; cambia o quita las que quieras. */
window.DISTO_VIDEO_PORTADAS = ['rusowsky-d', 'latinmafia-9m50h', 'barryb-imc', 'cruzzi-ccv', 'dvalentino-rr', 'raphielchoo-s', 'della-lpod', 'barryb-f', 'carolinadurante-eltuav'];
