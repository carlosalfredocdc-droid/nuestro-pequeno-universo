/**
 * Personalizable identity, visual profile, and editorial copy for the two stars
 * in the binary system. Edit names, classifications, and messages here at any time.
 */

export const UNIVERSE_META = {
  title: 'Nuestro pequeño universo',
  subtitle: 'Sistema binario · Coordenadas de espacio profundo',
  hint: 'Toca una estrella · Arrastra para explorar el cosmos',
  focusHint: 'Arrastra para orbitar · Esc o espacio vacío para volver',
};

export const STARS_DATA = {
  warm: {
    id: 'warm',
    shortName: 'Solis',
    focusLabel: 'Estrella cálida',
    // Personaliza aquí el nombre y subtítulo de la estrella cálida
    name: 'Solis · Estrella A',
    classification: 'Enana dorada · Tipo espectral G2',
    tagline: 'Luz constante que templa la órbita',
    description:
      'Un núcleo cálido de plasma dorado cuya gravedad sostiene el pulso del sistema. Aquí podrás escribir el mensaje personal dedicado a esta estrella.',
    visual: {
      radius: 1.18,
      coreColor: '#fff4dc',
      surfaceColor: '#f29538',
      rimColor: '#9e360f',
      coronaColor: '#ffb55c',
      lightColor: '#ffd296',
      lightIntensity: 16,
    },
    metrics: [
      { label: 'Temperatura', value: '5 820 K' },
      { label: 'Luminosidad', value: '1.18 L☉' },
      { label: 'Masa relativa', value: '1.15 M☉' },
    ],
  },
  cool: {
    id: 'cool',
    shortName: 'Caelum',
    focusLabel: 'Estrella fría',
    // Personaliza aquí el nombre y subtítulo de la estrella fría
    name: 'Caelum · Estrella B',
    classification: 'Estrella azul-blanca · Tipo espectral B8',
    tagline: 'Claridad serena en el horizonte profundo',
    description:
      'Una estrella luminosa de tono zafiro y blanco estelar que equilibra la danza gravitacional. Aquí podrás escribir el mensaje personal dedicado a esta estrella.',
    visual: {
      radius: 1.02,
      coreColor: '#e6f5ff',
      surfaceColor: '#4c9eff',
      rimColor: '#1b45b8',
      coronaColor: '#7bc0ff',
      lightColor: '#9ecbff',
      lightIntensity: 14,
    },
    metrics: [
      { label: 'Temperatura', value: '11 400 K' },
      { label: 'Luminosidad', value: '2.40 L☉' },
      { label: 'Masa relativa', value: '0.92 M☉' },
    ],
  },
};

export const STAR_IDS = Object.keys(STARS_DATA);
