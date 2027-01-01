/**
 * Personalizable identity, visual profile, and emotional narrative copy
 * for "Nuestro pequeño universo" — Alesita, Carlitos & AMOR.
 */

export const UNIVERSE_META = {
  title: 'Nuestro pequeño universo',
  subtitle: 'Sistema binario · Coordenadas de espacio profundo',
  hint: 'Toca una estrella · Arrastra para explorar el cosmos',
  focusHint: 'Arrastra para orbitar · Esc o espacio vacío para volver',
  mergingHint: 'Sus órbitas se acercan cada vez más…',
  amorHint: 'De dos estrellas nació una nueva luz',
};

export const STARS_DATA = {
  warm: {
    id: 'warm',
    shortName: 'Alesita',
    focusLabel: 'Estrella roja',
    name: 'Alesita',
    classification: 'Estrella cálida · Corazón carmesí',
    tagline: 'La belleza está en la imperfección',
    description:
      'Alesita es una chica callada, cálida, cariñosa, con un corazón enorme, tiene unos ojos preciosos y unos cachetitos que vuelven loco a Carlos, también tiene puntos débiles, no sabe muy bien cómo expresar sus sentimientos, y tal vez no es la persona que mejor sepa consolar, pero la belleza está en la imperfección, y ella, es bella tal y como es.',
    visual: {
      radius: 1.18,
      coreColor: '#fff0dc',
      surfaceColor: '#e85234',
      rimColor: '#8c1414',
      coronaColor: '#ff7a52',
      lightColor: '#ffa380',
      lightIntensity: 16,
    },
    metrics: [
      { label: 'Esencia', value: 'Cálida' },
      { label: 'Brillo', value: 'Inmenso' },
      { label: 'Órbita', value: 'Eterna' },
    ],
  },
  cool: {
    id: 'cool',
    shortName: 'Carlitos',
    focusLabel: 'Estrella azul',
    name: 'Carlitos',
    classification: 'Estrella azul · Tipo espectral B8',
    tagline: 'En la imperfección está la belleza',
    description:
      'Carlos es un chico muy alegre, divertido, cariñoso, y muy comprensivo, ama con toda su alma a Alesita y está decidido a lo que quiere con ella, también tiene defectos, suele ser distraído, actúa sin pensar y también es un poco inseguro, pero en la imperfección está la belleza y bello es lo que estamos por ver.',
    visual: {
      radius: 1.04,
      coreColor: '#e6f5ff',
      surfaceColor: '#4c9eff',
      rimColor: '#1b45b8',
      coronaColor: '#7bc0ff',
      lightColor: '#9ecbff',
      lightIntensity: 14,
    },
    metrics: [
      { label: 'Esencia', value: 'Alegre' },
      { label: 'Decisión', value: 'Total' },
      { label: 'Órbita', value: 'Contigo' },
    ],
  },
};

export const AMOR_STAR_DATA = {
  id: 'amor',
  shortName: 'AMOR',
  focusLabel: 'Fusión estelar',
  name: 'AMOR',
  classification: 'Fusión estelar · Alesita & Carlitos',
  tagline: 'Amor, Amor, Amor',
  description:
    'El amor todo lo puede, el amor todo lo pasa, el amor todo lo perdona, el amor todo lo comprende, el amor todo lo romantiza, el amor es el sentimiento más bonito que puede existir, Amor, Amor, Amor. Amor es lo que siente Carlos por Ale y Ale por Carlos.',
  visual: {
    radius: 1.62,
    coreColor: '#fff9f2',
    surfaceColor: '#f6a3b8',
    rimColor: '#6d5ce6',
    coronaColor: '#ffd4a3',
    lightColor: '#ffe0c7',
    lightIntensity: 24,
  },
  metrics: [
    { label: 'Origen', value: 'Dos almas' },
    { label: 'Fuerza', value: 'Infinita' },
    { label: 'Destino', value: '2027' },
  ],
};

export const STORY_COPY = {
  mergeButtonLabel: 'Unir sus órbitas',
  mergeReadyLabel: 'Fusionar a Alesita y Carlitos',
  amorContinueLabel: 'Continuar',
  questionEyebrow: '2027 · Nuestro pequeño universo',
  questionTitle: '¿Por un 2027 juntos?',
  yesLabel: 'Sí',
  noLabel: 'No',
  noNudges: [
    'La gravedad siempre nos vuelve a juntar…',
    'Nuestras órbitas ya están escritas juntas…',
    'El universo entero vota por que digas que sí',
  ],
  poeticLines: [
    '365 renglones por completar',
    '12 nuevos capítulos por escribir',
    '1 libro nuevo por crear junto a ti',
  ],
  finalMessage: 'TE AMO ALESITA, SIEMPRE SERÁS MI PRINCESITA',
  replayLabel: 'Repetir historia',
  exploreAmorLabel: 'Contemplar AMOR',
};

export const STAR_IDS = Object.keys(STARS_DATA);
