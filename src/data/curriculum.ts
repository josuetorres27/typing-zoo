import { KeyboardLayoutId, Language, Lesson, LessonCategory, WorldId } from '../types';

export const WORLD_INFO: Record<
  WorldId,
  {
    name: Record<Language, string>;
    subtitle: Record<Language, string>;
    biomeBadge: string;
    rewardAnimalName: Record<Language, string>;
    color: string;
  }
> = {
  1: {
    name: { es: 'Hábitat 1: Bosque Esmeralda', en: 'Habitat 1: Emerald Forest' },
    subtitle: {
      es: 'Hogar de la Tortuga • Fila Guía (8 dedos)',
      en: "Turtle's Home • 8-Finger Home Row",
    },
    biomeBadge: '🌲',
    rewardAnimalName: { es: 'Tucán 🦜', en: 'Toucan 🦜' },
    color: '#22c55e',
  },
  2: {
    name: { es: 'Hábitat 2: Selva Tropical', en: 'Habitat 2: Tropical Jungle' },
    subtitle: {
      es: 'Hogar del Tucán • Vocales y Fila Superior',
      en: "Toucan's Home • Vowels & Top Row",
    },
    biomeBadge: '🌴',
    rewardAnimalName: { es: 'Canguro 🦘', en: 'Kangaroo 🦘' },
    color: '#10b981',
  },
  3: {
    name: { es: 'Hábitat 3: Desierto Dorado', en: 'Habitat 3: Golden Desert' },
    subtitle: {
      es: 'Hogar del Canguro • Fila Inferior, Shift y Tildes',
      en: "Kangaroo's Home • Bottom Row, Shift & Accents",
    },
    biomeBadge: '🌵',
    rewardAnimalName: { es: 'Pingüino 🐧', en: 'Penguin 🐧' },
    color: '#f59e0b',
  },
  4: {
    name: { es: 'Hábitat 4: Polo Sur Glacial', en: 'Habitat 4: Glacial South Pole' },
    subtitle: {
      es: 'Hogar del Pingüino • Números y Velocidad Glacial',
      en: "Penguin's Home • Numbers & Glacial Speed",
    },
    biomeBadge: '❄️',
    rewardAnimalName: { es: 'León Dorado 🦁', en: 'Golden Lion 🦁' },
    color: '#38bdf8',
  },
};

export const CATEGORY_LABELS: Record<LessonCategory, Record<Language, { title: string; badge: string }>> = {
  'home-row': {
    es: { title: 'Bosque: Fila Guía', badge: 'Hábitat 1' },
    en: { title: 'Forest: Home Row', badge: 'Habitat 1' },
  },
  'top-row': {
    es: { title: 'Selva: Fila Superior', badge: 'Hábitat 2' },
    en: { title: 'Jungle: Top Row', badge: 'Habitat 2' },
  },
  'bottom-row': {
    es: { title: 'Desierto: Fila Inferior', badge: 'Hábitat 3' },
    en: { title: 'Desert: Bottom Row', badge: 'Habitat 3' },
  },
  'capitals-punctuation': {
    es: { title: 'Desierto: Mayúsculas', badge: 'Hábitat 3' },
    en: { title: 'Desert: Capitals', badge: 'Habitat 3' },
  },
  'accents-special': {
    es: { title: 'Desierto: Tildes y Signos', badge: 'Hábitat 3' },
    en: { title: 'Desert: Accents & Symbols', badge: 'Habitat 3' },
  },
  numbers: {
    es: { title: 'Polo Sur: Fila Numérica', badge: 'Hábitat 4' },
    en: { title: 'South Pole: Number Row', badge: 'Habitat 4' },
  },
  fluency: {
    es: { title: 'Polo Sur: Velocidad Maestro', badge: 'Hábitat 4' },
    en: { title: 'South Pole: Speed Mastery', badge: 'Habitat 4' },
  },
};

export const LESSONS: Lesson[] = [
  // ==================== HABITAT 1: EMERALD FOREST (Turtle's Woodland) ====================
  {
    id: 'hr-1-fj',
    code: '1-1',
    order: 1,
    world: 1,
    stageMode: 'standard',
    category: 'home-row',
    title: { es: 'Sendero del Roble: F y J', en: 'Oak Trail: F & J' },
    subtitle: {
      es: 'Siente las marcas táctiles en F y J para iniciar tu aventura en el bosque',
      en: 'Feel the tactile bumps on F and J to begin your woodland trek',
    },
    targetKeys: ['f', 'j', ' '],
    newKeys: ['f', 'j'],
    targetWpm: 16,
    minAccuracy: 88,
    timeLimitSec: 55,
    xpReward: 100,
    mapPos: { x: 120, y: 590 },
    exercises: {
      es: [
        'fff jjj fjf jfj ff jj fj jf fff jjj fjf jfj ff jj fjf',
        'fj jf ffj jjf fjj jff fjf jfj fjfj jfjf fff jjj fj jf',
      ],
      en: [
        'fff jjj fjf jfj ff jj fj jf fff jjj fjf jfj ff jj fjf',
        'fj jf ffj jjf fjj jff fjf jfj fjfj jfjf fff jjj fj jf',
      ],
    },
  },
  {
    id: 'hr-2-dk',
    code: '1-2',
    order: 2,
    world: 1,
    stageMode: 'standard',
    category: 'home-row',
    title: { es: 'Arroyo Claro: D y K', en: 'Clear Creek: D & K' },
    subtitle: {
      es: 'Combina índices y dedos medios con el paso constante de la tortuga',
      en: 'Combine index and middle fingers with steady woodland rhythm',
    },
    targetKeys: ['d', 'k', 'f', 'j'],
    newKeys: ['d', 'k'],
    targetWpm: 18,
    minAccuracy: 88,
    timeLimitSec: 55,
    xpReward: 110,
    mapPos: { x: 265, y: 590 },
    exercises: {
      es: [
        'ddd kkk df jk fd kj dfd kjk fjdk dkfj ddf kkj df jk',
        'fjd kdf jfk dkj dfjk kjfd ddkf jjfd fkjd dfkj fjdk',
      ],
      en: [
        'ddd kkk df jk fd kj dfd kjk fjdk dkfj ddf kkj df jk',
        'fjd kdf jfk dkj dfjk kjfd ddkf jjfd fkjd dfkj fjdk',
      ],
    },
  },
  {
    id: 'hr-3-sl',
    code: '1-3',
    order: 3,
    world: 1,
    stageMode: 'time-trial',
    category: 'home-row',
    title: { es: 'Rápidos del Bosque: S y L', en: 'Woodland Rapids: S & L' },
    subtitle: {
      es: '¡Vence al reloj antes de 00:00 cruzando con S y L!',
      en: 'Beat the countdown timer before 00:00 using S and L!',
    },
    targetKeys: ['s', 'l', 'd', 'k', 'f', 'j'],
    newKeys: ['s', 'l'],
    targetWpm: 20,
    minAccuracy: 90,
    timeLimitSec: 48,
    xpReward: 140,
    mapPos: { x: 415, y: 590 },
    exercises: {
      es: [
        'sss lll sdf jkl fds lkj sldk kdls slsl lsls fds jkl',
        'fls dkl sjd lfk skdl ldks sdfj jklf sldl fksl djsl',
      ],
      en: [
        'sss lll sdf jkl fds lkj sldk kdls slsl lsls fds jkl',
        'fls dkl sjd lfk skdl ldks sdfj jklf sldl fksl djsl',
      ],
    },
  },
  {
    id: 'hr-4-an',
    code: '1-4',
    order: 4,
    world: 1,
    stageMode: 'standard',
    category: 'home-row',
    title: { es: 'Claro de Pinos: A y Ñ / ;', en: 'Pine Clearing: A & Ñ / ;' },
    subtitle: {
      es: 'Completa la fila guía según la distribución de tu teclado físico',
      en: 'Complete the 8-finger home row for your physical keyboard layout',
    },
    targetKeys: ['a', 'ñ', ';', 's', 'd', 'f', 'j', 'k', 'l'],
    newKeys: ['a', 'ñ'],
    targetWpm: 22,
    minAccuracy: 90,
    timeLimitSec: 55,
    xpReward: 150,
    mapPos: { x: 565, y: 590 },
    exercises: {
      es: [
        'asdf jklñ ala sal las fala dada saña la sala llana',
        'la salada fala daña la sala las alas falsas añada sal',
      ],
      en: [
        'asdf jkl; all sad lad ask flask fall a sad lad asks dad;',
        'all salads fall; a lass adds salsa; dad asks a glad lad;',
      ],
    },
  },
  {
    id: 'hr-5-gh',
    code: '1-🌲',
    order: 5,
    world: 1,
    stageMode: 'boss',
    category: 'home-row',
    title: { es: 'Gran Roble Guardián: G y H', en: 'Guardian Oak Boss: G & H' },
    subtitle: {
      es: '¡Supera el Gran Roble contrarreloj para desbloquear la Selva y al Tucán 🦜!',
      en: 'Conquer the Guardian Oak timer to unlock the Jungle & the Toucan 🦜!',
    },
    targetKeys: ['g', 'h', 'a', 's', 'd', 'f', 'j', 'k', 'l', 'ñ'],
    newKeys: ['g', 'h'],
    targetWpm: 24,
    minAccuracy: 90,
    timeLimitSec: 45,
    xpReward: 220,
    mapPos: { x: 725, y: 555 },
    exercises: {
      es: [
        'fgf jhj gala hada haga halaga daga gafa halla la saga',
        'la hada halaga la gala haga la saga hasta hallar la gafa',
      ],
      en: [
        'fgf jhj glad half hash flag dash shag a glad lad had half',
        'flash a bright flag at high hall; dad had half a glass;',
      ],
    },
  },

  // ==================== HABITAT 2: TROPICAL JUNGLE (Toucan's Rainforest) ====================
  {
    id: 'tr-1-ei',
    code: '2-1',
    order: 6,
    world: 2,
    stageMode: 'standard',
    category: 'top-row',
    title: { es: 'Copa Esmeralda: E e I', en: 'Emerald Canopy: E & I' },
    subtitle: {
      es: 'Vuela con los dedos medios hacia las ramas altas E e I',
      en: 'Fly up with your middle fingers to top-branch vowels E and I',
    },
    targetKeys: ['e', 'i', 'a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'ñ'],
    newKeys: ['e', 'i'],
    targetWpm: 25,
    minAccuracy: 90,
    timeLimitSec: 55,
    xpReward: 170,
    mapPos: { x: 915, y: 555 },
    exercises: {
      es: [
        'ded kik isla idea fiel seda leal jefe silla niña eje',
        'el jefe pide seis sillas lilas en esa isla ideal fiel',
      ],
      en: [
        'ded kik side life like file sail slide field kids idea',
        'she likes life inside a seaside field beside high hills',
      ],
    },
    accentsOptional: true,
  },
  {
    id: 'tr-2-ru',
    code: '2-2',
    order: 7,
    world: 2,
    stageMode: 'time-trial',
    category: 'top-row',
    title: { es: 'Lianas Veloces: R y U', en: 'Vine Swing Sprint: R & U' },
    subtitle: {
      es: '¡Contrarreloj en la selva! Conecta R y U antes de 00:00',
      en: 'Rainforest Time Trial! Swing across R and U before 00:00',
    },
    targetKeys: ['r', 'u', 'e', 'i', 'a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
    newKeys: ['r', 'u'],
    targetWpm: 26,
    minAccuracy: 91,
    timeLimitSec: 46,
    xpReward: 190,
    mapPos: { x: 915, y: 400 },
    exercises: {
      es: [
        'frf juj risa ruta sur usar girar fluir furia aire libre',
        'el surfista gira libre en la ruta segura del sur rural',
      ],
      en: [
        'frf juj sure fire rule user fur rush guard true guide',
        'fresh air rushes around rural ridges during sunrise hours',
      ],
    },
    accentsOptional: true,
  },
  {
    id: 'tr-3-wo',
    code: '2-3',
    order: 8,
    world: 2,
    stageMode: 'standard',
    category: 'top-row',
    title: { es: 'Cascada del Tucán: W y O', en: 'Toucan Waterfall: W & O' },
    subtitle: {
      es: 'Incorpora O y W manteniendo las muñecas relajadas',
      en: 'Add O and W while keeping your wrists level and relaxed',
    },
    targetKeys: ['w', 'o', 'r', 'u', 'e', 'i', 'a', 's', 'd', 'f', 'j', 'k', 'l'],
    newKeys: ['w', 'o'],
    targetWpm: 28,
    minAccuracy: 91,
    timeLimitSec: 55,
    xpReward: 200,
    mapPos: { x: 750, y: 400 },
    exercises: {
      es: [
        'sws lol oro oso todo foro solo kiwi web show ocho sol',
        'todo el oro rojo brilla hoy junto al faro hermoso del sol',
      ],
      en: [
        'sws lol word work world flow slow grow window wise owl',
        'two wise owls follow slow winds across old wooden floors',
      ],
    },
    accentsOptional: true,
  },
  {
    id: 'tr-4-qpty',
    code: '2-🌴',
    order: 9,
    world: 2,
    stageMode: 'boss',
    category: 'top-row',
    title: { es: 'Templo de la Selva: Q, P, T, Y', en: 'Jungle Temple Boss: Q, P, T, Y' },
    subtitle: {
      es: '¡Supera el Templo contrarreloj para desbloquear el Desierto y al Canguro 🦘!',
      en: 'Beat the Jungle Temple timer to unlock the Desert & the Kangaroo 🦘!',
    },
    targetKeys: ['q', 'p', 't', 'y', 'w', 'e', 'r', 'u', 'i', 'o'],
    newKeys: ['q', 'p', 't', 'y'],
    targetWpm: 29,
    minAccuracy: 91,
    timeLimitSec: 46,
    xpReward: 260,
    mapPos: { x: 585, y: 385 },
    exercises: {
      es: [
        'que por tipo arte patio parque poquito puerta abierta hoy',
        'aquel pequeño parque tiene puertas abiertas para ti hoy',
      ],
      en: [
        'quit type quiet party power quote pretty pathways tall',
        'pretty quiet pathways take people past tall pine trees',
      ],
    },
    accentsOptional: true,
  },

  // ==================== HABITAT 3: GOLDEN DESERT (Kangaroo's Outback) ====================
  {
    id: 'br-1-vmbn',
    code: '3-1',
    order: 10,
    world: 3,
    stageMode: 'standard',
    category: 'bottom-row',
    title: { es: 'Dunas del Canguro: V, B, N, M', en: 'Kangaroo Dunes: V, B, N, M' },
    subtitle: {
      es: 'Salta hacia la fila inferior para dominar V, B, N y M',
      en: 'Hop down cleanly with index fingers for V, B, N, and M',
    },
    targetKeys: ['v', 'b', 'n', 'm', 'a', 'e', 'i', 'o', 'u', 'r', 's', 't'],
    newKeys: ['v', 'b', 'n', 'm'],
    targetWpm: 30,
    minAccuracy: 91,
    timeLimitSec: 55,
    xpReward: 220,
    mapPos: { x: 385, y: 400 },
    exercises: {
      es: [
        'fvf fbf jnj jmj nube mano vida bien nuevo mundo rumbo',
        'un buen viento mueve nubes blancas sobre el monte verde',
      ],
      en: [
        'fvf fbf jnj jmj never move brave number vibrant moment',
        'combine even rhythm and calm nerves every single minute',
      ],
    },
  },
  {
    id: 'br-2-cxz',
    code: '3-2',
    order: 11,
    world: 3,
    stageMode: 'time-trial',
    category: 'bottom-row',
    title: { es: 'Cañón Contrarreloj: C, X, Z, . ,', en: 'Canyon Dash: C, X, Z, . ,' },
    subtitle: {
      es: '¡Cruza el cañón árido antes de que se agote el cronómetro!',
      en: 'Bound across the desert canyon before the timer expires!',
    },
    targetKeys: ['c', 'x', 'z', ',', '.'],
    newKeys: ['c', 'x', 'z', ',', '.'],
    targetWpm: 31,
    minAccuracy: 92,
    timeLimitSec: 45,
    xpReward: 240,
    mapPos: { x: 205, y: 400 },
    exercises: {
      es: [
        'cielo luz paz mezcla exacto. la brisa azul cruza el valle,',
        'haz cada ejercicio con calma, exactitud y firmeza total.',
      ],
      en: [
        'exact prize quick breeze relax, zoom. six crazy foxes jump,',
        'focus on exact placement, relax your hands, and excel.',
      ],
    },
    accentsOptional: true,
  },
  {
    id: 'cp-1-shift',
    code: '3-3',
    order: 12,
    world: 3,
    stageMode: 'standard',
    category: 'capitals-punctuation',
    title: { es: 'Oasis del Sol: Shift y Mayúsculas', en: 'Sunlit Oasis: Opposite Shift' },
    subtitle: {
      es: 'Usa siempre el Shift de la mano contraria a la letra',
      en: 'Always press Shift with the hand opposite to the letter key',
    },
    targetKeys: ['A', 'S', 'M', 'P', 'L', 'C', ',', '.'],
    newKeys: ['Shift', ':'],
    targetWpm: 32,
    minAccuracy: 92,
    timeLimitSec: 55,
    xpReward: 250,
    mapPos: { x: 205, y: 235 },
    exercises: {
      es: [
        'Ana, Luis y Elena viajan de Madrid a Lima en noviembre.',
        'Practica siempre con calma: la constancia crea velocidad.',
      ],
      en: [
        'Elena, Marcus, and Sofia traveled from Austin to Kyoto.',
        'Clear habits build great speed: keep both wrists floating.',
      ],
    },
    accentsOptional: true,
  },
  {
    id: 'ac-1-tildes',
    code: '3-🌵',
    order: 13,
    world: 3,
    stageMode: 'boss',
    category: 'accents-special',
    title: { es: 'Pirámide Dorada: Tildes y Signos', en: 'Golden Pyramid Boss: Accents & Symbols' },
    subtitle: {
      es: '¡Supera la Pirámide para desbloquear el Polo Sur y al Pingüino 🐧!',
      en: 'Clear the Pyramid timer to unlock the South Pole & the Penguin 🐧!',
    },
    targetKeys: ['á', 'é', 'í', 'ó', 'ú', 'ñ'],
    newKeys: ['´', 'á', 'é', 'í', 'ó', 'ú'],
    targetWpm: 33,
    minAccuracy: 92,
    timeLimitSec: 48,
    xpReward: 300,
    mapPos: { x: 385, y: 235 },
    exercises: {
      es: [
        'canción rápido brújula café árbol música éxito corazón.',
        'La práctica metódica dará agilidad única a tu escritura.',
      ],
      en: [
        "Don't stop now; you're building rock-solid muscle memory!",
        'Can you type quotes, hyphens, and semicolons effortlessly?',
      ],
    },
    accentsOptional: false,
  },

  // ==================== HABITAT 4: GLACIAL SOUTH POLE (Penguin's Ice Shelf) ====================
  {
    id: 'num-1-row',
    code: '4-1',
    order: 14,
    world: 4,
    stageMode: 'standard',
    category: 'numbers',
    title: { es: 'Témpanos Numéricos: 1 al 0', en: 'Number Icebergs: 1 through 0' },
    subtitle: {
      es: 'Alcanza los números sobre el hielo manteniendo F y J como anclas',
      en: 'Reach numbers cleanly across the ice while anchoring on F and J',
    },
    targetKeys: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
    newKeys: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
    targetWpm: 30,
    minAccuracy: 92,
    timeLimitSec: 55,
    xpReward: 280,
    mapPos: { x: 600, y: 185 },
    exercises: {
      es: [
        '19 28 37 46 50 2026 El vuelo 482 sale hoy con 195 viajeros.',
        'En 30 días de práctica superarás 65 palabras por minuto.',
      ],
      en: [
        '19 28 37 46 50 2026 Flight 482 departs with 195 travelers.',
        'Within 30 days of focus you can pass 65 words per minute.',
      ],
    },
    accentsOptional: true,
  },
  {
    id: 'fl-1-speed',
    code: '4-2',
    order: 15,
    world: 4,
    stageMode: 'time-trial',
    category: 'fluency',
    title: { es: 'Tobogán Antártico', en: 'Antarctic Ice Slide' },
    subtitle: {
      es: '¡Deslízate contrarreloj leyendo siempre una palabra por delante!',
      en: 'High-speed glacial slide! Scan one word ahead of your fingers',
    },
    targetKeys: ['a', 'e', 'i', 'o', 'u', 's', 'r', 'n', 'l', 'd', 'c', 't'],
    newKeys: [],
    targetWpm: 40,
    minAccuracy: 93,
    timeLimitSec: 38,
    xpReward: 340,
    mapPos: { x: 815, y: 185 },
    exercises: {
      es: [
        'Cuando tus ojos leen la siguiente palabra antes de terminar la actual, tus dedos fluyen sin pausas bruscas.',
      ],
      en: [
        'When your eyes scan one word ahead of your fingers, hesitation vanishes and every sentence flows like music.',
      ],
    },
    accentsOptional: true,
  },
  {
    id: 'fl-2-mastery',
    code: '4-❄️',
    order: 16,
    world: 4,
    stageMode: 'boss',
    category: 'fluency',
    title: { es: 'Ciudadela Polar: Gran Maestro', en: 'Polar Citadel: Grandmaster' },
    subtitle: {
      es: '¡Jefe Final! Conquista el Polo Sur y desbloquea al León Dorado 🦁',
      en: 'Final Boss! Conquer the South Pole to unlock the Golden Lion 🦁',
    },
    targetKeys: ['a', 'e', 'i', 'o', 'u', '1', '2', '3', ',', '.'],
    newKeys: [],
    targetWpm: 45,
    minAccuracy: 94,
    timeLimitSec: 42,
    xpReward: 500,
    mapPos: { x: 1035, y: 175 },
    exercises: {
      es: [
        'Dominar el teclado en 2026 multiplica tu creatividad: tus ideas viajan de tu mente a la pantalla en segundos, con 10 dedos en armonía total.',
      ],
      en: [
        'Mastering touch typing in 2026 unlocks effortless creation: thoughts travel straight from your mind onto the screen with all 10 fingers in harmony.',
      ],
    },
    accentsOptional: true,
  },
];

export function stripAccents(text: string): string {
  const map: Record<string, string> = {
    á: 'a',
    é: 'e',
    í: 'i',
    ó: 'o',
    ú: 'u',
    Á: 'A',
    É: 'E',
    Í: 'I',
    Ó: 'O',
    Ú: 'U',
    ü: 'u',
    Ü: 'U',
  };
  return text.replace(/[áéíóúÁÉÍÓÚüÜ]/g, (m) => map[m] || m);
}

export function getLessonNewKeys(lesson: Lesson, keyboardLayout: KeyboardLayoutId): string[] {
  const isSpanishKb = keyboardLayout === 'es-latam' || keyboardLayout === 'es-spain';
  if (lesson.id === 'hr-4-an') {
    return isSpanishKb ? ['a', 'ñ'] : ['a', ';'];
  }
  if (lesson.id === 'ac-1-tildes') {
    return isSpanishKb ? ['´', 'á', 'é', 'í', 'ó', 'ú'] : [';', "'", '-'];
  }
  return lesson.newKeys;
}

export function getLessonText(
  lesson: Lesson,
  courseLang: Language,
  includeAccents: boolean,
  keyboardLayout: KeyboardLayoutId = 'es-latam'
): string {
  const isSpanishKb = keyboardLayout === 'es-latam' || keyboardLayout === 'es-spain';

  let effectiveLang: Language = courseLang;
  if (lesson.id === 'hr-4-an' || lesson.id === 'ac-1-tildes') {
    effectiveLang = isSpanishKb ? 'es' : 'en';
  }

  let raw = lesson.exercises[effectiveLang].join(' ');

  if (!isSpanishKb) {
    raw = stripAccents(raw)
      .replace(/ñ/g, 'n')
      .replace(/Ñ/g, 'N')
      .replace(/[¿¡]/g, '');
  } else if (!includeAccents && lesson.accentsOptional !== false) {
    raw = stripAccents(raw);
  }

  return raw.replace(/\s+/g, ' ').trim();
}
