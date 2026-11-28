import { KeyboardLayoutId, KeyMetric, Language } from '../types';
import { stripAccents } from '../data/curriculum';

const WORD_BANK: Record<Language, string[]> = {
  es: [
    'agua', 'aire', 'alma', 'alto', 'amigo', 'andar', 'antes', 'árbol', 'arte', 'azul',
    'bajo', 'barco', 'bien', 'blanco', 'bosque', 'brazo', 'brisa', 'bueno', 'buscar', 'calle',
    'calma', 'camino', 'campo', 'cantar', 'casa', 'cerca', 'cielo', 'ciudad', 'claro', 'clave',
    'código', 'comer', 'como', 'corazón', 'correr', 'crear', 'crecer', 'cuando', 'cuenta', 'cuidar',
    'decir', 'dedo', 'dejar', 'desde', 'día', 'donde', 'dormir', 'dulce', 'ejemplo', 'empezar',
    'energía', 'entrar', 'equipo', 'escribir', 'espacio', 'esperar', 'estar', 'estrella', 'éxito', 'fácil',
    'feliz', 'firme', 'flor', 'fluir', 'fuego', 'fuerza', 'futuro', 'ganar', 'gente', 'girar',
    'grande', 'grupo', 'guardar', 'guiar', 'hablar', 'hacer', 'hasta', 'historia', 'hoja', 'hora',
    'idea', 'igual', 'imagen', 'intentar', 'isla', 'jardín', 'joven', 'juego', 'junto', 'justo',
    'largo', 'leer', 'lejos', 'lento', 'letra', 'libre', 'libro', 'limpio', 'línea', 'llave',
    'llegar', 'lleno', 'llevar', 'lograr', 'lugar', 'luna', 'luz', 'madre', 'magia', 'mañana',
    'mano', 'mar', 'más', 'mejor', 'mente', 'meta', 'mirar', 'mismo', 'momento', 'monte',
    'mover', 'mucho', 'mundo', 'música', 'nacer', 'nada', 'nadar', 'nieve', 'niño', 'nivel',
    'noche', 'nombre', 'norte', 'nube', 'nuevo', 'nunca', 'obra', 'ocho', 'ojo', 'ola',
    'orden', 'oro', 'otro', 'padre', 'país', 'palabra', 'papel', 'para', 'parque', 'parte',
    'pasar', 'paso', 'paz', 'pequeño', 'pensar', 'piedra', 'plan', 'playa', 'poder', 'poner',
    'práctica', 'primero', 'pronto', 'propio', 'puerta', 'punto', 'querer', 'quien', 'quizás', 'rápido',
    'razón', 'red', 'regla', 'reír', 'reloj', 'ritmo', 'río', 'rojo', 'rumbo', 'ruta',
    'saber', 'salir', 'saltar', 'salud', 'seguir', 'seguro', 'semilla', 'sentir', 'señal', 'ser',
    'siempre', 'silla', 'simple', 'sol', 'solo', 'sombra', 'soñar', 'sonido', 'suave', 'subir',
    'sueño', 'sur', 'tarde', 'tarea', 'teclado', 'tecla', 'tener', 'tiempo', 'tierra', 'tocar',
    'todo', 'tomar', 'trabajar', 'traer', 'tren', 'único', 'unir', 'usar', 'valor', 'valle',
    'velocidad', 'venir', 'ver', 'verdad', 'verde', 'viaje', 'vida', 'viento', 'vivir', 'volar', 'voz',
  ],
  en: [
    'able', 'about', 'above', 'across', 'action', 'active', 'after', 'again', 'air', 'almost',
    'along', 'always', 'amber', 'anchor', 'answer', 'around', 'artist', 'autumn', 'awake', 'balance',
    'become', 'before', 'begin', 'behind', 'believe', 'better', 'beyond', 'bright', 'breeze', 'build',
    'calm', 'camera', 'canvas', 'careful', 'center', 'change', 'choice', 'circle', 'clean', 'clear',
    'clever', 'climb', 'cloud', 'coffee', 'color', 'common', 'corner', 'course', 'create', 'crystal',
    'custom', 'daily', 'dance', 'decide', 'deep', 'design', 'detail', 'direct', 'dream', 'drive',
    'early', 'earth', 'easily', 'effort', 'energy', 'engine', 'enough', 'entire', 'equal', 'every',
    'exact', 'expect', 'expert', 'explore', 'family', 'faster', 'feather', 'field', 'finger', 'finish',
    'flight', 'flower', 'fluent', 'focus', 'follow', 'forest', 'forward', 'friend', 'future', 'galaxy',
    'garden', 'gentle', 'global', 'golden', 'ground', 'growth', 'guide', 'habit', 'handle', 'happen',
    'harbor', 'health', 'height', 'helpful', 'honest', 'horizon', 'humble', 'idea', 'impact', 'improve',
    'inside', 'island', 'journey', 'joyful', 'jungle', 'junior', 'keeper', 'kernel', 'keyboard', 'kindly',
    'knight', 'launch', 'leader', 'learn', 'legend', 'lesson', 'letter', 'level', 'light', 'listen',
    'little', 'living', 'logic', 'lovely', 'loyal', 'magic', 'manage', 'market', 'master', 'matter',
    'meadow', 'memory', 'method', 'middle', 'minute', 'mirror', 'modern', 'moment', 'motion', 'mountain',
    'muscle', 'music', 'nature', 'nearby', 'needle', 'network', 'nimble', 'noble', 'normal', 'number',
    'object', 'ocean', 'office', 'often', 'online', 'openly', 'option', 'orange', 'origin', 'palace',
    'planet', 'player', 'pocket', 'poetry', 'polish', 'power', 'practice', 'precise', 'present', 'pretty',
    'puzzle', 'python', 'quality', 'quartz', 'quick', 'quiet', 'random', 'rapid', 'reason', 'record',
    'refine', 'relax', 'remote', 'repeat', 'result', 'rhythm', 'ribbon', 'rising', 'river', 'rocket',
    'runner', 'safety', 'sample', 'screen', 'search', 'season', 'second', 'secret', 'select', 'shadow',
    'signal', 'silver', 'simple', 'single', 'skill', 'smooth', 'social', 'solar', 'solid', 'source',
    'spark', 'speed', 'spirit', 'spring', 'square', 'steady', 'stream', 'strong', 'studio', 'submit',
    'summer', 'summit', 'sunset', 'switch', 'symbol', 'system', 'talent', 'target', 'temple', 'theory',
    'thread', 'thrive', 'ticket', 'timber', 'today', 'together', 'travel', 'typing', 'unique', 'update',
    'useful', 'valley', 'velvet', 'vision', 'visual', 'voyage', 'warmth', 'wealth', 'window', 'winter',
    'wisdom', 'wonder', 'worker', 'world', 'writer', 'yellow', 'zenith', 'zephyr', 'zigzag',
  ],
};

export const QUOTES_BANK: Record<Language, string[]> = {
  es: [
    'La excelencia no es un acto aislado, sino un hábito construido tecla por tecla cada día.',
    'Primero aprende la técnica correcta sin prisa; la velocidad llegará sola como recompensa a tu precisión.',
    'Tus manos recuerdan los caminos que repites con atención plena. Mantén los hombros sueltos y confía en el ritmo.',
    'Cada error detectado hoy es una conexión neuronal más fuerte mañana. Sigue adelante sin mirar abajo.',
  ],
  en: [
    'We are what we repeatedly do. Excellence, then, is not an act, but a habit forged one keystroke at a time.',
    'Slow is smooth, and smooth becomes fast. Prioritize clean accuracy today and velocity will follow tomorrow.',
    'Keep your eyes on the screen, let your thumbs hover lightly over space, and trust your tactile anchors on F and J.',
    'Deliberate practice turns conscious effort into effortless instinct. Focus on your weakest keys to unlock new speed.',
  ],
};

export const CODE_SNIPPETS: string[] = [
  'const calculateWpm = (chars: number, seconds: number) => Math.round((chars / 5) / (seconds / 60));',
  'function clamp(value: number, min: number, max: number): number { return Math.min(Math.max(value, min), max); }',
  'const weakKeys = Object.entries(metrics).filter(([, m]) => m.errors > 2).map(([key]) => key);',
  'export interface UserRank { level: number; title: string; badgeIcon: string; }',
];

function sanitizeForKeyboard(text: string, includeAccents: boolean, keyboardLayout: KeyboardLayoutId): string {
  const isSpanishKb = keyboardLayout === 'es-latam' || keyboardLayout === 'es-spain';
  if (!isSpanishKb) {
    return stripAccents(text)
      .replace(/ñ/g, 'n')
      .replace(/Ñ/g, 'N')
      .replace(/[¿¡]/g, '');
  }
  return includeAccents ? text : stripAccents(text);
}

export interface WeakKeyAnalysis {
  char: string;
  errorRate: number;
  avgLatencyMs: number;
  score: number;
  presses: number;
}

export function analyzeWeakKeys(keyMetrics: Record<string, KeyMetric>): WeakKeyAnalysis[] {
  const entries: WeakKeyAnalysis[] = [];

  for (const [char, metric] of Object.entries(keyMetrics)) {
    if (char === ' ' || metric.presses < 3) continue;
    const errorRate = metric.errors / Math.max(1, metric.presses);
    const avgLatencyMs = metric.totalLatencyMs / Math.max(1, metric.presses);
    const latencyPenalty = Math.max(0, (avgLatencyMs - 220) / 600);
    const score = errorRate * 2.5 + latencyPenalty;
    entries.push({
      char: char.toLowerCase(),
      errorRate,
      avgLatencyMs: Math.round(avgLatencyMs),
      score,
      presses: metric.presses,
    });
  }

  return entries.sort((a, b) => b.score - a.score);
}

export function generateSmartDrill(
  keyMetrics: Record<string, KeyMetric>,
  lang: Language,
  includeAccents: boolean,
  wordCount = 30,
  keyboardLayout: KeyboardLayoutId = 'es-latam'
): { text: string; targetKeys: string[] } {
  const isSpanishKb = keyboardLayout === 'es-latam' || keyboardLayout === 'es-spain';
  const ranked = analyzeWeakKeys(keyMetrics).filter((k) => isSpanishKb || (k.char !== 'ñ' && !/[áéíóú]/.test(k.char)));
  const weakChars = ranked.slice(0, 4).map((k) => k.char);
  const fallbackKeys = lang === 'es' ? ['r', 's', 'l', 'n'] : ['r', 's', 't', 'l'];
  const focusKeys = weakChars.length > 0 ? weakChars : fallbackKeys;

  const bank = WORD_BANK[lang].map((w) => sanitizeForKeyboard(w.toLowerCase(), includeAccents, keyboardLayout));

  const matchingWords = bank.filter((word) => focusKeys.some((k) => word.includes(k)));
  const pool = matchingWords.length >= 8 ? matchingWords : bank;

  const chosen: string[] = [];
  for (let i = 0; i < wordCount; i++) {
    const candidates = i % 4 !== 3 ? pool : bank;
    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    if (chosen[chosen.length - 1] !== pick) {
      chosen.push(pick);
    } else {
      chosen.push(bank[Math.floor(Math.random() * bank.length)]);
    }
  }

  return {
    text: chosen.join(' '),
    targetKeys: focusKeys,
  };
}

export function generateFreePracticeText(
  mode: 'words-25' | 'words-50' | 'quotes' | 'code',
  lang: Language,
  includeAccents: boolean,
  keyboardLayout: KeyboardLayoutId = 'es-latam'
): string {
  if (mode === 'code') {
    const shuffled = [...CODE_SNIPPETS].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 2).join(' ');
  }

  if (mode === 'quotes') {
    const quotes = QUOTES_BANK[lang];
    const picked = quotes[Math.floor(Math.random() * quotes.length)];
    return sanitizeForKeyboard(picked, includeAccents, keyboardLayout);
  }

  const count = mode === 'words-25' ? 25 : 50;
  const bank = WORD_BANK[lang].map((w) => sanitizeForKeyboard(w.toLowerCase(), includeAccents, keyboardLayout));
  const words: string[] = [];
  for (let i = 0; i < count; i++) {
    words.push(bank[Math.floor(Math.random() * bank.length)]);
  }
  return words.join(' ');
}
