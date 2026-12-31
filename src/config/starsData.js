/**
 * Personalizable identity, visual profile, and editorial copy for the two stars
 * in the binary system. Edit names, classifications, and messages here at any time.
 */

export const UNIVERSE_META = {
  title: 'Nuestro pequeño universo',
  subtitle: 'Sistema binario · Coordenadas de espacio profundo',
  hint: 'Arrastra para explorar el cosmos',
};

export const STARS_DATA = {
  warm: {
    id: 'warm',
    // Personaliza aquí el nombre y subtítulo de la estrella cálida
    name: 'Solis · Estrella A',
    classification: 'Enana dorada · Tipo espectral G2',
    tagline: 'Luz constante que templa la órbita',
    description:
      'Un núcleo cálido de plasma dorado cuya gravedad sostiene el pulso del sistema. Aquí podrás escribir el mensaje personal dedicado a esta estrella.',
    visual: {
      radius: 1.55,
      coreColor: '#fff7e8',
      surfaceColor: '#f5a84c',
      rimColor: '#c95c24',
      coronaColor: '#ffbe6b',
      lightColor: '#ffd296',
      lightIntensity: 18,
    },
    metrics: [
      { label: 'Temperatura', value: '5 820 K' },
      { label: 'Luminosidad', value: '1.18 L☉' },
      { label: 'Masa relativa', value: '1.15 M☉' },
    ],
  },
  cool: {
    id: 'cool',
    // Personaliza aquí el nombre y subtítulo de la estrella fría
    name: 'Caelum · Estrella B',
    classification: 'Estrella azul-blanca · Tipo espectral B8',
    tagline: 'Claridad serena en el horizonte profundo',
    description:
      'Una estrella luminosa de tono zafiro y blanco estelar que equilibra la danza gravitacional. Aquí podrás escribir el mensaje personal dedicado a esta estrella.',
    visual: {
      radius: 1.32,
      coreColor: '#f2f9ff',
      surfaceColor: '#7cbcff',
      rimColor: '#3a66c9',
      coronaColor: '#9ad0ff',
      lightColor: '#9ecbff',
      lightIntensity: 16,
    },
    metrics: [
      { label: 'Temperatura', value: '11 400 K' },
      { label: 'Luminosidad', value: '2.40 L☉' },
      { label: 'Masa relativa', value: '0.92 M☉' },
    ],
  },
};

export const STAR_IDS = Object.keys(STARS_DATA);
