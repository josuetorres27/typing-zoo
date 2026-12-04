import { AnimalId, BiomeId, KeyboardLayoutId, Language, Lesson, LessonCategory, StageMode, WorldId } from '../types';

export interface WorldInfo {
  biome: BiomeId;
  /** The companion who lives in this world */
  animal: AnimalId;
  name: Record<Language, string>;
  subtitle: Record<Language, string>;
  color: string;
  /** Hidden on the map until the world before it is cleared */
  secret?: boolean;
}

export const WORLD_IDS: WorldId[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

/** The last world of the main game. Clearing it finishes the game and reveals the secret Arctic. */
export const FINAL_WORLD: WorldId = 9;

export const WORLD_INFO: Record<WorldId, WorldInfo> = {
  1: {
    biome: 'backyard',
    animal: 'turtle',
    name: { es: 'Patio de Casa', en: 'Backyard' },
    subtitle: { es: 'Fila guía con la Tortuga', en: 'Home row with the Turtle' },
    color: '#5cb85c',
  },
  2: {
    biome: 'jungle',
    animal: 'toucan',
    name: { es: 'Selva Tropical', en: 'Tropical Jungle' },
    subtitle: { es: 'Fila superior con el Tucán', en: 'Top row with the Toucan' },
    color: '#2a9d8f',
  },
  3: {
    biome: 'scrubland',
    animal: 'kangaroo',
    name: { es: 'Matorral', en: 'Outback Scrubland' },
    subtitle: { es: 'Fila inferior con el Canguro', en: 'Bottom row with the Kangaroo' },
    color: '#b8863b',
  },
  4: {
    biome: 'desert',
    animal: 'lion',
    name: { es: 'Desierto Egipcio', en: 'Egyptian Desert' },
    subtitle: { es: 'Mayúsculas y signos con el León', en: 'Capitals and punctuation with the Lion' },
    color: '#d9a441',
  },
  5: {
    biome: 'tundra',
    animal: 'owl',
    name: { es: 'Tundra Nocturna', en: 'Night Tundra' },
    subtitle: { es: 'Tildes, comillas y guiones con el Búho', en: 'Accents, quotes and hyphens with the Owl' },
    color: '#6a6ab8',
  },
  6: {
    biome: 'savanna',
    animal: 'zebra',
    name: { es: 'Sabana', en: 'Savanna' },
    subtitle: { es: 'Números y símbolos con la Cebra', en: 'Numbers and symbols with the Zebra' },
    color: '#c9a227',
  },
  7: {
    biome: 'swamp',
    animal: 'crocodile',
    name: { es: 'Pantano', en: 'Swamp' },
    subtitle: { es: 'Sílabas y palabras frecuentes con el Cocodrilo', en: 'Letter pairs and common words with the Crocodile' },
    color: '#5f7f3a',
  },
  8: {
    biome: 'forest',
    animal: 'bear',
    name: { es: 'Bosque', en: 'Forest' },
    subtitle: { es: 'Ritmo y frases con el Oso', en: 'Rhythm and sentences with the Bear' },
    color: '#3a8f4a',
  },
  9: {
    biome: 'river',
    animal: 'hippo',
    name: { es: 'Río y Estanque', en: 'River & Pond' },
    subtitle: { es: 'Textos largos y velocidad con el Hipopótamo', en: 'Long texts and speed with the Hippo' },
    color: '#3b82c4',
  },
  10: {
    biome: 'arctic',
    animal: 'penguin',
    name: { es: 'Ártico Secreto', en: 'Secret Arctic' },
    subtitle: { es: 'Comandos y código con Tux', en: 'Commands and code with Tux' },
    color: '#4aa3c9',
    secret: true,
  },
};

interface StageDraft {
  id: string;
  world: WorldId;
  stageMode: StageMode;
  category: LessonCategory;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  targetKeys: string[];
  newKeys: string[];
  targetWpm: number;
  minAccuracy: number;
  timeLimitSec: number;
  xpReward: number;
  exercises: Record<Language, string[]>;
  accentsOptional?: boolean;
}

const HOME = ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'ñ'];
const VOWELS = ['a', 'e', 'i', 'o', 'u'];
const COMMON = ['a', 'e', 'i', 'o', 'u', 's', 'r', 'n', 'l', 'd', 'c', 't'];

/** Same text in both course languages (keyboard drills and code) */
const both = (...lines: string[]) => ({ es: lines, en: lines });

const STAGES: StageDraft[] = [
  // ==================== WORLD 1: BACKYARD (Turtle) ====================
  {
    id: 'hr-1-fj',
    world: 1,
    stageMode: 'standard',
    category: 'home-row',
    title: { es: 'Puerta del Jardín: F y J', en: 'Garden Gate: F & J' },
    subtitle: {
      es: 'Siente las marcas en F y J para empezar la aventura en el patio',
      en: 'Feel the bumps on F and J to start your backyard adventure',
    },
    targetKeys: ['f', 'j', ' '],
    newKeys: ['f', 'j'],
    targetWpm: 16,
    minAccuracy: 88,
    timeLimitSec: 55,
    xpReward: 100,
    exercises: both(
      'fff jjj fjf jfj ff jj fj jf fff jjj fjf jfj ff jj fjf',
      'fj jf ffj jjf fjj jff fjf jfj fjfj jfjf fff jjj fj jf'
    ),
  },
  {
    id: 'hr-2-dk',
    world: 1,
    stageMode: 'standard',
    category: 'home-row',
    title: { es: 'La Regadera: D y K', en: 'Watering Can: D & K' },
    subtitle: {
      es: 'Combina índices y dedos medios al paso tranquilo de la tortuga',
      en: 'Combine index and middle fingers at the steady pace of the turtle',
    },
    targetKeys: ['d', 'k', 'f', 'j'],
    newKeys: ['d', 'k'],
    targetWpm: 18,
    minAccuracy: 88,
    timeLimitSec: 55,
    xpReward: 110,
    exercises: both(
      'ddd kkk df jk fd kj dfd kjk fjdk dkfj ddf kkj df jk',
      'fjd kdf jfk dkj dfjk kjfd ddkf jjfd fkjd dfkj fjdk'
    ),
  },
  {
    id: 'hr-3-sl',
    world: 1,
    stageMode: 'time-trial',
    category: 'home-row',
    title: { es: 'Carrera en el Césped: S y L', en: 'Lawn Dash: S & L' },
    subtitle: {
      es: '¡Cruza el césped con S y L antes de que el reloj llegue a 00:00!',
      en: 'Cross the lawn with S and L before the timer hits 00:00!',
    },
    targetKeys: ['s', 'l', 'd', 'k', 'f', 'j'],
    newKeys: ['s', 'l'],
    targetWpm: 20,
    minAccuracy: 90,
    timeLimitSec: 70,
    xpReward: 140,
    exercises: both(
      'sss lll sdf jkl fds lkj sldk kdls slsl lsls fds jkl',
      'fls dkl sjd lfk skdl ldks sdfj jklf sldl fksl djsl'
    ),
  },
  {
    id: 'hr-4-an',
    world: 1,
    stageMode: 'standard',
    category: 'home-row',
    title: { es: 'El Huerto: A y Ñ / ;', en: 'Veggie Patch: A & Ñ / ;' },
    subtitle: {
      es: 'Completa la fila guía según la distribución de tu teclado',
      en: 'Complete the 8-finger home row for your keyboard layout',
    },
    targetKeys: ['a', 'ñ', ';', 's', 'd', 'f', 'j', 'k', 'l'],
    newKeys: ['a', 'ñ'],
    targetWpm: 22,
    minAccuracy: 90,
    timeLimitSec: 55,
    xpReward: 150,
    exercises: {
      es: ['asdf jklñ ala sal las fala dada saña la sala llana', 'la salada fala daña la sala las alas falsas añada sal'],
      en: ['asdf jkl; all sad lad ask flask fall a sad lad asks dad;', 'all salads fall; a lass adds salsa; dad asks a glad lad;'],
    },
  },
  {
    id: 'hr-5-gh',
    world: 1,
    stageMode: 'boss',
    category: 'home-row',
    title: { es: 'La Casa de la Tortuga: G y H', en: 'Turtle House Boss: G & H' },
    subtitle: {
      es: '¡Gana contrarreloj para desbloquear la Selva y al Tucán!',
      en: 'Beat the timer to unlock the Jungle and the Toucan!',
    },
    targetKeys: HOME,
    newKeys: ['g', 'h'],
    targetWpm: 24,
    minAccuracy: 90,
    timeLimitSec: 65,
    xpReward: 220,
    exercises: {
      es: ['fgf jhj gala hada haga halaga daga gafa halla la saga', 'la hada halaga la gala haga la saga hasta hallar la gafa'],
      en: ['fgf jhj glad half hash flag dash shag a glad lad had half', 'a glad lad has half a flask; dad had a sash and a flag'],
    },
  },

  // ==================== WORLD 2: TROPICAL JUNGLE (Toucan) ====================
  {
    id: 'tr-1-ei',
    world: 2,
    stageMode: 'standard',
    category: 'top-row',
    title: { es: 'Copa Esmeralda: E e I', en: 'Emerald Canopy: E & I' },
    subtitle: {
      es: 'Vuela con los dedos medios hacia las ramas altas E e I',
      en: 'Fly up with your middle fingers to the high branches E and I',
    },
    targetKeys: ['e', 'i', ...HOME],
    newKeys: ['e', 'i'],
    targetWpm: 25,
    minAccuracy: 90,
    timeLimitSec: 55,
    xpReward: 170,
    exercises: {
      es: ['ded kik isla idea fiel seda leal jefe silla niña eje', 'el jefe pide seis sillas lilas en esa isla ideal fiel'],
      en: ['ded kik side life like file sail slide field kids idea', 'she likes life inside a seaside field beside high hills'],
    },
    accentsOptional: true,
  },
  {
    id: 'tr-2-ru',
    world: 2,
    stageMode: 'time-trial',
    category: 'top-row',
    title: { es: 'Lianas Veloces: R y U', en: 'Vine Swing Sprint: R & U' },
    subtitle: {
      es: '¡Contrarreloj en la selva! Conecta R y U antes de 00:00',
      en: 'Jungle time trial! Swing across R and U before 00:00',
    },
    targetKeys: ['r', 'u', 'e', 'i', ...HOME],
    newKeys: ['r', 'u'],
    targetWpm: 26,
    minAccuracy: 91,
    timeLimitSec: 60,
    xpReward: 190,
    exercises: {
      es: ['frf juj risa ruta sur usar girar fluir furia aire libre', 'el surfista gira libre en la ruta segura del sur rural'],
      en: ['frf juj sure fire rule user fur rush guard true guide', 'fresh air rushes around rural ridges during sunrise hours'],
    },
    accentsOptional: true,
  },
  {
    id: 'tr-3-wo',
    world: 2,
    stageMode: 'standard',
    category: 'top-row',
    title: { es: 'Cascada del Tucán: W y O', en: 'Toucan Waterfall: W & O' },
    subtitle: {
      es: 'Suma O y W manteniendo las muñecas relajadas',
      en: 'Add O and W while keeping your wrists level and relaxed',
    },
    targetKeys: ['w', 'o', 'r', 'u', 'e', 'i', ...HOME],
    newKeys: ['w', 'o'],
    targetWpm: 28,
    minAccuracy: 91,
    timeLimitSec: 55,
    xpReward: 200,
    exercises: {
      es: ['sws lol oro oso todo foro solo kiwi web show ocho sol', 'todo el oro rojo brilla hoy junto al faro hermoso del sol'],
      en: ['sws lol word work world flow slow grow window wise owl', 'two wise owls follow slow winds across old wooden floors'],
    },
    accentsOptional: true,
  },
  {
    id: 'tr-4-qpty',
    world: 2,
    stageMode: 'boss',
    category: 'top-row',
    title: { es: 'Templo de la Selva: Q, P, T, Y', en: 'Jungle Temple Boss: Q, P, T, Y' },
    subtitle: {
      es: '¡Supera el Templo para desbloquear el Matorral y al Canguro!',
      en: 'Beat the Temple to unlock the Scrubland and the Kangaroo!',
    },
    targetKeys: ['q', 'p', 't', 'y', 'w', 'e', 'r', 'u', 'i', 'o'],
    newKeys: ['q', 'p', 't', 'y'],
    targetWpm: 29,
    minAccuracy: 91,
    timeLimitSec: 55,
    xpReward: 260,
    exercises: {
      es: ['que por tipo arte patio parque poquito puerta abierta hoy', 'aquel pequeño parque tiene puertas abiertas para ti hoy'],
      en: ['quit type quiet party power quote pretty pathways tall', 'pretty quiet pathways take people past tall pine trees'],
    },
    accentsOptional: true,
  },

  // ==================== WORLD 3: OUTBACK SCRUBLAND (Kangaroo) ====================
  {
    id: 'br-1-vmbn',
    world: 3,
    stageMode: 'standard',
    category: 'bottom-row',
    title: { es: 'Arbustos del Canguro: V, B, N, M', en: 'Kangaroo Bushes: V, B, N, M' },
    subtitle: {
      es: 'Salta a la fila inferior con los índices para V, B, N y M',
      en: 'Hop down cleanly with your index fingers for V, B, N and M',
    },
    targetKeys: ['v', 'b', 'n', 'm', ...COMMON],
    newKeys: ['v', 'b', 'n', 'm'],
    targetWpm: 30,
    minAccuracy: 91,
    timeLimitSec: 55,
    xpReward: 220,
    exercises: {
      es: ['fvf fbf jnj jmj nube mano vida bien nuevo mundo rumbo', 'un buen viento mueve nubes blancas sobre el monte verde'],
      en: ['fvf fbf jnj jmj never move brave number vibrant moment', 'combine even rhythm and calm nerves every single minute'],
    },
  },
  {
    id: 'br-2-cxz',
    world: 3,
    stageMode: 'time-trial',
    category: 'bottom-row',
    title: { es: 'Salto entre Rocas: C, X, Z, . ,', en: 'Rock Hop Dash: C, X, Z, . ,' },
    subtitle: {
      es: '¡Salta entre las rocas antes de que se agote el reloj!',
      en: 'Bound across the rocks before the timer runs out!',
    },
    targetKeys: ['c', 'x', 'z', ',', '.'],
    newKeys: ['c', 'x', 'z', ',', '.'],
    targetWpm: 31,
    minAccuracy: 92,
    timeLimitSec: 55,
    xpReward: 240,
    exercises: {
      es: ['cielo luz paz mezcla exacto. la brisa azul cruza el valle,', 'haz cada ejercicio con calma, exactitud y firmeza total.'],
      en: ['exact prize quick breeze relax, zoom. six crazy foxes jump,', 'focus on exact placement, relax your hands, and excel.'],
    },
    accentsOptional: true,
  },
  {
    id: 'br-3-rock',
    world: 3,
    stageMode: 'boss',
    category: 'bottom-row',
    title: { es: 'Gran Roca Roja: todo el alfabeto', en: 'Great Red Rock: The Whole Alphabet' },
    subtitle: {
      es: '¡Supera la Gran Roca para desbloquear el Desierto Egipcio y al León!',
      en: 'Beat the Great Rock to unlock the Egyptian Desert and the Lion!',
    },
    targetKeys: [...COMMON, 'v', 'b', 'n', 'm', 'c', 'x', 'z'],
    newKeys: [],
    targetWpm: 32,
    minAccuracy: 92,
    timeLimitSec: 55,
    xpReward: 280,
    exercises: {
      es: [
        'el viejo canguro salta sobre la gran roca roja buscando agua fresca',
        'cada zorro y pez juega bajo el sol mientras el viento sopla',
      ],
      en: [
        'the quick brown fox jumps over the lazy kangaroo by the red rock',
        'five boxing wizards jump quickly across the dry scrub',
      ],
    },
    accentsOptional: true,
  },

  // ==================== WORLD 4: EGYPTIAN DESERT (Lion) ====================
  {
    id: 'cp-1-shift',
    world: 4,
    stageMode: 'standard',
    category: 'capitals-punctuation',
    title: { es: 'Oasis del Nilo: Shift y Mayúsculas', en: 'Nile Oasis: Opposite Shift' },
    subtitle: {
      es: 'Usa siempre el Shift de la mano contraria a la letra',
      en: 'Always press Shift with the hand opposite to the letter',
    },
    targetKeys: ['A', 'S', 'M', 'P', 'L', 'C', ',', '.'],
    newKeys: ['Shift', ':'],
    targetWpm: 30,
    minAccuracy: 92,
    timeLimitSec: 55,
    xpReward: 250,
    exercises: {
      es: ['Ana, Luis y Elena viajan de Madrid a Lima en noviembre.', 'Practica siempre con calma: la constancia crea velocidad.'],
      en: ['Elena, Marcus, and Sofia traveled from Austin to Kyoto.', 'Clear habits build great speed: keep both wrists floating.'],
    },
    accentsOptional: true,
  },
  {
    id: 'cp-2-marks',
    world: 4,
    stageMode: 'standard',
    category: 'capitals-punctuation',
    title: { es: 'Jeroglíficos: ¿?, ¡! y ;', en: 'Hieroglyphs: ?, ! and ;' },
    subtitle: {
      es: 'Pregunta, exclama y separa ideas como un escriba del Nilo',
      en: 'Ask, exclaim and split ideas like a scribe of the Nile',
    },
    targetKeys: ['?', '!', ';', ',', '.'],
    newKeys: ['?', '!', ';'],
    targetWpm: 30,
    minAccuracy: 92,
    timeLimitSec: 55,
    xpReward: 260,
    exercises: {
      es: ['¿Dónde está el león? ¡En el oasis! Bebe agua; luego descansa.', '¿Quién escribió esto? ¡Un escriba! Usa tinta; nunca prisa.'],
      en: ['Where is the lion? At the oasis! It drinks; then it rests.', 'Who wrote this? A scribe! Use ink; never rush.'],
    },
    accentsOptional: true,
  },
  {
    id: 'cp-3-names',
    world: 4,
    stageMode: 'time-trial',
    category: 'capitals-punctuation',
    title: { es: 'Caravana Veloz: nombres propios', en: 'Caravan Dash: Proper Names' },
    subtitle: {
      es: '¡Lleva la caravana al Nilo escribiendo cada nombre con mayúscula!',
      en: 'Race the caravan to the Nile, capitalizing every name!',
    },
    targetKeys: ['C', 'R', 'N', 'E', 'L', 'A', 'O', 'S', 'T'],
    newKeys: [],
    targetWpm: 32,
    minAccuracy: 92,
    timeLimitSec: 50,
    xpReward: 280,
    exercises: {
      es: ['Cleopatra, Ramsés y Nefertiti viajan de El Cairo a Luxor.', 'Ana y Omar cruzan el Nilo con Leo, Sara y Tomás.'],
      en: ['Cleopatra, Ramses and Nefertiti travel from Cairo to Luxor.', 'Ana and Omar cross the Nile with Leo, Sara and Tom.'],
    },
    accentsOptional: true,
  },
  {
    id: 'cp-4-pyramid',
    world: 4,
    stageMode: 'boss',
    category: 'capitals-punctuation',
    title: { es: 'Gran Pirámide del León', en: "Lion's Great Pyramid" },
    subtitle: {
      es: '¡Supera la Pirámide para desbloquear la Tundra Nocturna y al Búho!',
      en: 'Beat the Pyramid to unlock the Night Tundra and the Owl!',
    },
    targetKeys: ['?', '!', ';', ':', ',', '.', 'E', 'G', 'P'],
    newKeys: [],
    targetWpm: 33,
    minAccuracy: 92,
    timeLimitSec: 60,
    xpReward: 320,
    exercises: {
      es: [
        'El León Dorado guarda la Gran Pirámide: ¿podrás entrar? ¡Escribe sin miedo!',
        'Cada Faraón dejó su nombre en piedra; hoy tú dejas el tuyo.',
      ],
      en: [
        'The Golden Lion guards the Great Pyramid: can you get in? Type without fear!',
        'Every Pharaoh carved a name in stone; today you write yours.',
      ],
    },
    accentsOptional: true,
  },

  // ==================== WORLD 5: NIGHT TUNDRA (Owl) ====================
  {
    id: 'ac-1-tildes',
    world: 5,
    stageMode: 'standard',
    category: 'accents-special',
    title: { es: 'Luna Helada: Tildes y Signos', en: 'Frozen Moon: Accents & Symbols' },
    subtitle: {
      es: 'Pulsa la tecla de tilde y luego la vocal, sin soltar el ritmo',
      en: 'Practice apostrophes, hyphens and semicolons under the moon',
    },
    targetKeys: ['á', 'é', 'í', 'ó', 'ú', 'ñ'],
    newKeys: ['´', 'á', 'é', 'í', 'ó', 'ú'],
    targetWpm: 30,
    minAccuracy: 92,
    timeLimitSec: 55,
    xpReward: 300,
    exercises: {
      es: ['canción rápido brújula café árbol música éxito corazón.', 'La práctica metódica dará agilidad única a tu escritura.'],
      en: ["Don't stop now; you're building rock-solid muscle memory!", 'Can you type quotes, hyphens, and semicolons effortlessly?'],
    },
    accentsOptional: false,
  },
  {
    id: 'ac-2-quotes',
    world: 5,
    stageMode: 'standard',
    category: 'accents-special',
    title: { es: 'Ecos de la Noche: comillas y guiones', en: 'Night Echoes: Quotes & Hyphens' },
    subtitle: {
      es: 'Cita lo que dice el búho y separa ideas con guiones',
      en: 'Quote the owl and set ideas apart with hyphens',
    },
    targetKeys: ['"', '-', "'", ':', '.'],
    newKeys: ['"', '-'],
    targetWpm: 31,
    minAccuracy: 92,
    timeLimitSec: 55,
    xpReward: 310,
    exercises: {
      es: ['El búho dijo: "Mira la luna." Es un ave nocturna y sabia.', 'La tundra es fría - muy fría - pero el búho no tiene miedo.'],
      en: ['The owl said: "Look at the moon." It is a wise night bird.', "It's cold - very cold - but the owl isn't afraid at all."],
    },
    accentsOptional: true,
  },
  {
    id: 'ac-3-aurora',
    world: 5,
    stageMode: 'time-trial',
    category: 'accents-special',
    title: { es: 'Aurora Veloz', en: 'Aurora Dash' },
    subtitle: {
      es: '¡Escribe bajo la aurora antes de que amanezca!',
      en: 'Type under the aurora before the sun comes up!',
    },
    targetKeys: ['á', 'é', 'í', 'ó', 'ú', ':', ';', '!'],
    newKeys: [],
    targetWpm: 32,
    minAccuracy: 92,
    timeLimitSec: 60,
    xpReward: 330,
    exercises: {
      es: ['La aurora pinta el cielo: verde, azul y violeta. ¡Qué noche mágica!', 'El búho vigila la tundra; sus ojos brillan más que la luna.'],
      en: ['The aurora paints the sky: green, blue and violet. What a magic night!', 'The owl watches the tundra; its eyes shine brighter than the moon.'],
    },
    accentsOptional: true,
  },
  {
    id: 'ac-4-mountain',
    world: 5,
    stageMode: 'boss',
    category: 'accents-special',
    title: { es: 'Monte del Búho', en: 'Owl Mountain' },
    subtitle: {
      es: '¡Supera el Monte para desbloquear la Sabana y a la Cebra!',
      en: 'Beat the Mountain to unlock the Savanna and the Zebra!',
    },
    targetKeys: ['á', 'é', 'í', 'ó', 'ú', '"', '-', '?'],
    newKeys: [],
    targetWpm: 33,
    minAccuracy: 93,
    timeLimitSec: 65,
    xpReward: 360,
    exercises: {
      es: [
        'En la cima del monte, el búho guardián pregunta: "¿Quién escribe así de rápido?"',
        'Responde con calma, precisión y ritmo; la montaña te dejará pasar.',
      ],
      en: [
        'At the top of the mountain, the guardian owl asks: "Who types this fast?"',
        'Answer with calm, accuracy and rhythm; the mountain will let you pass.',
      ],
    },
    accentsOptional: true,
  },

  // ==================== WORLD 6: SAVANNA (Zebra) ====================
  {
    id: 'num-1-row',
    world: 6,
    stageMode: 'standard',
    category: 'numbers',
    title: { es: 'Rayas Numéricas: 1 al 0', en: 'Number Stripes: 1 through 0' },
    subtitle: {
      es: 'Alcanza los números manteniendo F y J como anclas',
      en: 'Reach the numbers cleanly while anchoring on F and J',
    },
    targetKeys: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
    newKeys: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
    targetWpm: 30,
    minAccuracy: 92,
    timeLimitSec: 55,
    xpReward: 320,
    exercises: {
      es: ['19 28 37 46 50 2026 El vuelo 482 sale hoy con 195 viajeros.', 'En 30 días de práctica superarás 65 palabras por minuto.'],
      en: ['19 28 37 46 50 2026 Flight 482 departs with 195 travelers.', 'Within 30 days of focus you can pass 65 words per minute.'],
    },
    accentsOptional: true,
  },
  {
    id: 'num-2-market',
    world: 6,
    stageMode: 'standard',
    category: 'numbers',
    title: { es: 'Mercado de la Sabana: $ % /', en: 'Savanna Market: $ % /' },
    subtitle: {
      es: 'Precios, descuentos y fechas con Shift sobre los números',
      en: 'Prices, discounts and dates with Shift over the numbers',
    },
    targetKeys: ['$', '%', '/', '1', '2', '3', '5', '7'],
    newKeys: ['$', '%', '/'],
    targetWpm: 30,
    minAccuracy: 92,
    timeLimitSec: 55,
    xpReward: 340,
    exercises: {
      es: ['La fruta cuesta $3 y el agua $2. Hoy hay 25% de descuento.', 'El safari sale el 12/05 a las 7 y vuelve el 15/05 a las 18.'],
      en: ['Fruit costs $3 and water costs $2. Today there is 25% off.', 'The safari leaves on 05/12 at 7 and comes back on 05/15 at 6.'],
    },
    accentsOptional: true,
  },
  {
    id: 'num-3-herd',
    world: 6,
    stageMode: 'time-trial',
    category: 'numbers',
    title: { es: 'Estampida Contada', en: 'Herd Count Dash' },
    subtitle: {
      es: '¡Cuenta la manada antes de que cruce el río!',
      en: 'Count the herd before it crosses the river!',
    },
    targetKeys: ['1', '2', '3', '4', '5', '7', '9', '0'],
    newKeys: [],
    targetWpm: 32,
    minAccuracy: 92,
    timeLimitSec: 55,
    xpReward: 360,
    exercises: {
      es: ['Cuento 12 cebras, 30 ñus, 7 jirafas y 4 leones junto al río.', 'En 2026 la manada recorrió 1500 km en 90 días de viaje.'],
      en: ['I count 12 zebras, 30 gnus, 7 giraffes and 4 lions by the river.', 'In 2026 the herd walked 1500 km in 90 days of travel.'],
    },
    accentsOptional: true,
  },
  {
    id: 'num-4-baobab',
    world: 6,
    stageMode: 'boss',
    category: 'numbers',
    title: { es: 'Gran Baobab', en: 'Great Baobab' },
    subtitle: {
      es: '¡Supera el Baobab para desbloquear el Pantano y al Cocodrilo!',
      en: 'Beat the Baobab to unlock the Swamp and the Crocodile!',
    },
    targetKeys: ['1', '2', '3', '4', '5', '8', '0', '%'],
    newKeys: [],
    targetWpm: 34,
    minAccuracy: 93,
    timeLimitSec: 55,
    xpReward: 400,
    exercises: {
      es: ['El Gran Baobab tiene 800 años, mide 25 m y da sombra a 40 cebras.', 'Si escribes 35 palabras por minuto con 95% de precisión, ¡ganas!'],
      en: ['The Great Baobab is 800 years old, 25 m tall and shades 40 zebras.', 'Type 35 words per minute with 95% accuracy and you win!'],
    },
    accentsOptional: true,
  },

  // ==================== WORLD 7: SWAMP (Crocodile) ====================
  {
    id: 'sw-1-pairs',
    world: 7,
    stageMode: 'standard',
    category: 'fluency',
    title: { es: 'Charcos de Sílabas', en: 'Letter Pair Puddles' },
    subtitle: {
      es: 'Las sílabas y palabras más comunes, hasta que salgan solas',
      en: 'The most common letter pairs and words, until they flow on their own',
    },
    targetKeys: COMMON,
    newKeys: [],
    targetWpm: 34,
    minAccuracy: 93,
    timeLimitSec: 55,
    xpReward: 380,
    exercises: {
      es: ['que de la en el los se del las por con una para como', 'ca co cu que qui gue gui cha che chi lla lle llo rra rre'],
      en: ['the and that have with this from they will would there their', 'th he in er an re on at en nd st es ed or ti is'],
    },
  },
  {
    id: 'sw-2-double',
    world: 7,
    stageMode: 'standard',
    category: 'fluency',
    title: { es: 'Huellas Dobles', en: 'Double Tracks' },
    subtitle: {
      es: 'Letras dobles sin trabarte: ll, rr, cc, ee, oo',
      en: 'Double letters without stumbling: ll, ss, ff, ee, oo',
    },
    targetKeys: ['l', 'r', 'c', 'e', 'o', 's', 'f', 'p', 'm'],
    newKeys: [],
    targetWpm: 35,
    minAccuracy: 93,
    timeLimitSec: 55,
    xpReward: 390,
    exercises: {
      es: ['llama lluvia perro carro acción leer cooperar innato llorar', 'el cocodrilo corre rápido por la orilla del arroyo cercano'],
      en: ['little letter coffee swimming happy summer bubble green moon', 'the crocodile will stroll across the muddy, foggy marsh'],
    },
    accentsOptional: true,
  },
  {
    id: 'sw-3-lilies',
    world: 7,
    stageMode: 'time-trial',
    category: 'fluency',
    title: { es: 'Salto de Nenúfares', en: 'Lily Pad Hop' },
    subtitle: {
      es: '¡Salta de nenúfar en nenúfar antes de que el cocodrilo te alcance!',
      en: 'Hop from lily pad to lily pad before the crocodile catches up!',
    },
    targetKeys: COMMON,
    newKeys: [],
    targetWpm: 36,
    minAccuracy: 93,
    timeLimitSec: 50,
    xpReward: 410,
    exercises: {
      es: ['hay que ver lo que es de todo y para todos los que son como ella', 'el agua del pantano es verde y el cocodrilo nada muy despacio'],
      en: ['all of the people who are in this place can see what we do', 'the swamp water is green and the crocodile swims very slowly'],
    },
  },
  {
    id: 'sw-4-mangrove',
    world: 7,
    stageMode: 'boss',
    category: 'fluency',
    title: { es: 'Manglar del Cocodrilo', en: 'Crocodile Mangrove' },
    subtitle: {
      es: '¡Supera el Manglar para desbloquear el Bosque y al Oso!',
      en: 'Beat the Mangrove to unlock the Forest and the Bear!',
    },
    targetKeys: COMMON,
    newKeys: [],
    targetWpm: 37,
    minAccuracy: 93,
    timeLimitSec: 65,
    xpReward: 440,
    exercises: {
      es: [
        'El cocodrilo espera bajo el manglar: si dudas, te alcanza; si fluyes, lo dejas atrás.',
        'Mantén las manos relajadas y escribe cada palabra completa sin mirar.',
      ],
      en: [
        'The crocodile waits under the mangrove: hesitate and it catches you; flow and you leave it behind.',
        'Keep your hands relaxed and type each word in full without looking.',
      ],
    },
    accentsOptional: true,
  },

  // ==================== WORLD 8: FOREST (Bear) ====================
  {
    id: 'fl-1-speed',
    world: 8,
    stageMode: 'time-trial',
    category: 'fluency',
    title: { es: 'Sendero del Oso: lee por delante', en: 'Bear Trail: Read Ahead' },
    subtitle: {
      es: '¡Corre por el sendero leyendo siempre una palabra por delante!',
      en: 'Run down the trail, always scanning one word ahead!',
    },
    targetKeys: COMMON,
    newKeys: [],
    targetWpm: 38,
    minAccuracy: 93,
    timeLimitSec: 45,
    xpReward: 460,
    exercises: {
      es: ['Cuando tus ojos leen la siguiente palabra antes de terminar la actual, tus dedos fluyen sin pausas bruscas.'],
      en: ['When your eyes scan one word ahead of your fingers, hesitation vanishes and every sentence flows like music.'],
    },
    accentsOptional: true,
  },
  {
    id: 'fo-2-honey',
    world: 8,
    stageMode: 'standard',
    category: 'fluency',
    title: { es: 'El Panal: ritmo parejo', en: 'The Beehive: Even Rhythm' },
    subtitle: {
      es: 'Escribe con un ritmo constante, sin acelerones ni frenazos',
      en: 'Type at a steady beat, with no sudden bursts or stops',
    },
    targetKeys: COMMON,
    newKeys: [],
    targetWpm: 38,
    minAccuracy: 94,
    timeLimitSec: 60,
    xpReward: 470,
    exercises: {
      es: [
        'El oso encontró un panal lleno de miel dorada en el viejo roble del bosque.',
        'Escribe con ritmo parejo, como las abejas que trabajan sin parar todo el día.',
      ],
      en: [
        'The bear found a beehive full of golden honey in the old forest oak.',
        'Type with an even rhythm, like the bees that work all day without stopping.',
      ],
    },
    accentsOptional: true,
  },
  {
    id: 'fo-3-mushrooms',
    world: 8,
    stageMode: 'time-trial',
    category: 'fluency',
    title: { es: 'Hongos Veloces', en: 'Mushroom Dash' },
    subtitle: {
      es: '¡Llega al río antes de que el oso se coma todos los peces!',
      en: 'Reach the river before the bear eats all the fish!',
    },
    targetKeys: COMMON,
    newKeys: [],
    targetWpm: 40,
    minAccuracy: 94,
    timeLimitSec: 35,
    xpReward: 490,
    exercises: {
      es: ['Entre hongos rojos y pinos altos, el oso corre feliz hacia el río para pescar su cena.'],
      en: ['Between red mushrooms and tall pines, the happy bear runs to the river to catch its dinner.'],
    },
    accentsOptional: true,
  },
  {
    id: 'fo-4-oak',
    world: 8,
    stageMode: 'boss',
    category: 'fluency',
    title: { es: 'Gran Roble del Bosque', en: 'Great Forest Oak' },
    subtitle: {
      es: '¡Supera el Gran Roble para desbloquear el Río y al Hipopótamo!',
      en: 'Beat the Great Oak to unlock the River and the Hippo!',
    },
    targetKeys: COMMON,
    newKeys: [],
    targetWpm: 41,
    minAccuracy: 94,
    timeLimitSec: 35,
    xpReward: 520,
    exercises: {
      es: ['Bajo el Gran Roble, el oso guardián te reta: escribe rápido sin perder la calma ni la precisión.'],
      en: ['Under the Great Oak, the guardian bear dares you: type fast without losing your calm or your accuracy.'],
    },
    accentsOptional: true,
  },

  // ==================== WORLD 9: RIVER & POND (Hippo) ====================
  {
    id: 'rv-1-pond',
    world: 9,
    stageMode: 'standard',
    category: 'fluency',
    title: { es: 'Estanque Sereno: textos largos', en: 'Calm Pond: Long Texts' },
    subtitle: {
      es: 'Mantén la precisión de principio a fin en un texto largo',
      en: 'Keep your accuracy from start to finish in a long text',
    },
    targetKeys: COMMON,
    newKeys: [],
    targetWpm: 40,
    minAccuracy: 94,
    timeLimitSec: 90,
    xpReward: 540,
    exercises: {
      es: [
        'El hipopótamo pasa el día en el agua fresca del estanque.',
        'Parece lento, pero cuando quiere puede correr muy rápido.',
        'Así también es tu escritura: calma por fuera, velocidad por dentro.',
      ],
      en: [
        'The hippo spends the day in the cool water of the pond.',
        'It looks slow, but when it wants to it can run very fast.',
        'Your typing is the same: calm on the outside, speed on the inside.',
      ],
    },
    accentsOptional: true,
  },
  {
    id: 'rv-2-rapids',
    world: 9,
    stageMode: 'time-trial',
    category: 'fluency',
    title: { es: 'Rápidos del Río', en: 'River Rapids' },
    subtitle: {
      es: '¡Sigue la corriente sin detenerte hasta la cascada!',
      en: 'Follow the current without stopping, all the way to the waterfall!',
    },
    targetKeys: COMMON,
    newKeys: [],
    targetWpm: 42,
    minAccuracy: 94,
    timeLimitSec: 40,
    xpReward: 560,
    exercises: {
      es: ['El río baja con fuerza entre las rocas; tus dedos siguen la corriente sin detenerse, palabra tras palabra.'],
      en: ['The river rushes between the rocks; your fingers follow the current without stopping, word after word.'],
    },
    accentsOptional: true,
  },
  {
    id: 'fl-2-mastery',
    world: 9,
    stageMode: 'boss',
    category: 'fluency',
    title: { es: 'Gran Cascada: Gran Maestro', en: 'Great Waterfall: Grandmaster' },
    subtitle: {
      es: '¡Jefe final! Supera la Gran Cascada para terminar el juego... y quizá descubrir un secreto',
      en: 'Final boss! Beat the Great Waterfall to finish the game... and maybe find a secret',
    },
    targetKeys: [...VOWELS, '1', '2', '3', ',', '.'],
    newKeys: [],
    targetWpm: 45,
    minAccuracy: 94,
    timeLimitSec: 50,
    xpReward: 650,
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

  // ==================== WORLD 10: SECRET ARCTIC (Tux) ====================
  {
    id: 'tx-1-terminal',
    world: 10,
    stageMode: 'standard',
    category: 'code',
    title: { es: 'Terminal Helada: comandos', en: 'Frozen Terminal: Commands' },
    subtitle: {
      es: 'Tux te enseña sus comandos favoritos de Linux',
      en: 'Tux shows you his favorite Linux commands',
    },
    targetKeys: ['-', '/', '.', 'l', 's', 'c', 'd'],
    newKeys: ['-', '/'],
    targetWpm: 26,
    minAccuracy: 92,
    timeLimitSec: 60,
    xpReward: 500,
    exercises: both('ls -la cd /home/tux mkdir notas cd .. pwd clear', 'cat hola.txt cp foto.png fotos/ mv viejo.txt nuevo.txt'),
  },
  {
    id: 'tx-2-code',
    world: 10,
    stageMode: 'standard',
    category: 'code',
    title: { es: 'Código de Tux: ( ) = ;', en: 'Tux Code: ( ) = ;' },
    subtitle: {
      es: 'Paréntesis, igual y punto y coma: escribe tu primer programa',
      en: 'Parentheses, equals and semicolons: write your first program',
    },
    targetKeys: ['(', ')', '=', ';', '"', '+', '*', '_'],
    newKeys: ['(', ')', '=', '_'],
    targetWpm: 26,
    minAccuracy: 92,
    timeLimitSec: 60,
    xpReward: 520,
    exercises: {
      es: ['total = (precio + envio) * 2; print("Hola, Tux!")', 'nivel = nivel + 1; vidas = vidas - 1; es_hacker = True;'],
      en: ['total = (price + shipping) * 2; print("Hello, Tux!")', 'level = level + 1; lives = lives - 1; is_hacker = True;'],
    },
  },
  {
    id: 'tx-3-kernel',
    world: 10,
    stageMode: 'time-trial',
    category: 'code',
    title: { es: 'Compilando el Núcleo', en: 'Compiling the Kernel' },
    subtitle: {
      es: '¡Instala, guarda y sube tus cambios antes de que se congele el servidor!',
      en: 'Install, commit and push before the server freezes!',
    },
    targetKeys: ['&', '-', '"', '.'],
    newKeys: ['&'],
    targetWpm: 28,
    minAccuracy: 92,
    timeLimitSec: 50,
    xpReward: 540,
    exercises: {
      es: ['sudo apt update && sudo apt install vim git', 'git add . && git commit -m "nivel 10" && git push'],
      en: ['sudo apt update && sudo apt install vim git', 'git add . && git commit -m "level 10" && git push'],
    },
  },
  {
    id: 'tx-4-server',
    world: 10,
    stageMode: 'boss',
    category: 'code',
    title: { es: 'Servidor Ártico de Tux', en: "Tux's Arctic Server" },
    subtitle: {
      es: '¡El reto secreto final! Arranca el servidor de Tux y conviértete en leyenda',
      en: 'The final secret challenge! Boot up Tux’s server and become a legend',
    },
    targetKeys: ['(', ')', ':', '/', '*', '-', '=', '.'],
    newKeys: [],
    targetWpm: 30,
    minAccuracy: 93,
    timeLimitSec: 55,
    xpReward: 700,
    exercises: {
      es: ['def ganar(ppm, precision): return ppm * precision / 100;', 'chmod +x zoo.sh && ./zoo.sh --modo=artico --nivel=final'],
      en: ['def win(wpm, accuracy): return wpm * accuracy / 100;', 'chmod +x zoo.sh && ./zoo.sh --mode=arctic --level=final'],
    },
  },
];

/** Stage codes read "world-number", and the boss is "world-★" */
export const LESSONS: Lesson[] = STAGES.map((stage, i) => {
  const inWorld = STAGES.filter((s) => s.world === stage.world);
  const n = inWorld.indexOf(stage) + 1;
  return {
    ...stage,
    order: i + 1,
    code: `${stage.world}-${stage.stageMode === 'boss' ? '★' : n}`,
  };
});

export function getWorldLessons(world: WorldId): Lesson[] {
  return LESSONS.filter((l) => l.world === world);
}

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
