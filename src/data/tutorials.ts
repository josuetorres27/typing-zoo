import { FingerId, KeyboardLayoutId, Language } from '../types';

export interface ChoreographyBeat {
  finger: FingerId;
  fromKeyId: string;
  toKeyId: string;
  holdFinger?: FingerId;
  holdKeyId?: string;
  floatingBadge?: string;
}

export interface VisualStageAnimation {
  /** Tiny ≤6-word micro-captions for the 3 visual steps (zero paragraphs!) */
  stepCaptions: [string, string, string];
  /** Looping keyframe beats for Step 2 ("Watch the Motion") */
  beats: ChoreographyBeat[];
  /** Quick 4-key interactive tap sequence that auto-starts the stage! */
  warmupKeys: string[];
}

export function getStageVisualAnimation(
  lessonId: string,
  lang: Language,
  layout: KeyboardLayoutId
): VisualStageAnimation {
  const isSpanishKb = layout === 'es-latam' || layout === 'es-spain';
  const rightPinkyId = isSpanishKb ? 'ñ' : ';';
  const rightPinkyDisplay = isSpanishKb ? 'Ñ' : ';';

  const tryCaption =
    lang === 'es' ? '¡Pulsa las 4 teclas para jugar!' : 'Tap the 4 keys to start!';

  switch (lessonId) {
    case 'hr-1-fj':
      return {
        stepCaptions: [
          lang === 'es' ? 'Siente las marcas en F y J' : 'Feel the bumps on F & J',
          lang === 'es' ? 'Alterna índices y pulgar' : 'Alternate index fingers & thumb',
          tryCaption,
        ],
        beats: [
          { finger: 'left-index', fromKeyId: 'f', toKeyId: 'f', floatingBadge: 'F•' },
          { finger: 'right-index', fromKeyId: 'j', toKeyId: 'j', floatingBadge: 'J•' },
          { finger: 'thumb', fromKeyId: ' ', toKeyId: ' ', floatingBadge: '␣' },
        ],
        warmupKeys: ['f', 'j', ' ', 'f'],
      };

    case 'hr-2-dk':
      return {
        stepCaptions: [
          lang === 'es' ? 'F y J fijos → activa D y K' : 'Anchor F & J → add D & K',
          lang === 'es' ? 'Dedos medios firmes en D y K' : 'Strong middle fingers tap D & K',
          tryCaption,
        ],
        beats: [
          { finger: 'left-middle', fromKeyId: 'd', toKeyId: 'd', holdFinger: 'left-index', holdKeyId: 'f' },
          { finger: 'right-middle', fromKeyId: 'k', toKeyId: 'k', holdFinger: 'right-index', holdKeyId: 'j' },
          { finger: 'left-index', fromKeyId: 'f', toKeyId: 'f' },
          { finger: 'right-index', fromKeyId: 'j', toKeyId: 'j' },
        ],
        warmupKeys: ['d', 'k', 'f', 'j'],
      };

    case 'hr-3-sl':
      return {
        stepCaptions: [
          lang === 'es' ? 'Centro firme → suma anulares S y L' : 'Center anchored → add ring fingers S & L',
          lang === 'es' ? 'Pulsa S y L sin despegar F y J' : 'Tap S & L while keeping F & J steady',
          tryCaption,
        ],
        beats: [
          { finger: 'left-ring', fromKeyId: 's', toKeyId: 's', holdFinger: 'left-index', holdKeyId: 'f' },
          { finger: 'right-ring', fromKeyId: 'l', toKeyId: 'l', holdFinger: 'right-index', holdKeyId: 'j' },
          { finger: 'left-middle', fromKeyId: 'd', toKeyId: 'd' },
          { finger: 'right-middle', fromKeyId: 'k', toKeyId: 'k' },
        ],
        warmupKeys: ['s', 'l', 'd', 'k'],
      };

    case 'hr-4-an':
      return {
        stepCaptions: [
          lang === 'es'
            ? `Fila guía completa: A S D F • J K L ${rightPinkyDisplay}`
            : `Full 8-finger base: A S D F • J K L ${rightPinkyDisplay}`,
          lang === 'es'
            ? `Meñiques suaves en A y ${rightPinkyDisplay}`
            : `Light pinky taps on A & ${rightPinkyDisplay}`,
          tryCaption,
        ],
        beats: [
          { finger: 'left-pinky', fromKeyId: 'a', toKeyId: 'a' },
          { finger: 'right-pinky', fromKeyId: rightPinkyId, toKeyId: rightPinkyId, floatingBadge: rightPinkyDisplay },
          { finger: 'left-ring', fromKeyId: 's', toKeyId: 's' },
          { finger: 'right-ring', fromKeyId: 'l', toKeyId: 'l' },
        ],
        warmupKeys: ['a', rightPinkyId, 's', 'l'],
      };

    case 'hr-5-gh':
      return {
        stepCaptions: [
          lang === 'es' ? 'Ancla tus 8 dedos en la base' : 'Park all 8 fingers on Home Row',
          lang === 'es' ? 'Estira F → G y J → H, ¡y vuelve!' : 'Stretch F → G and J → H, snap back!',
          tryCaption,
        ],
        beats: [
          { finger: 'left-index', fromKeyId: 'f', toKeyId: 'g', floatingBadge: 'F → G' },
          { finger: 'left-index', fromKeyId: 'f', toKeyId: 'f', floatingBadge: '↩ F•' },
          { finger: 'right-index', fromKeyId: 'j', toKeyId: 'h', floatingBadge: 'J ← H' },
          { finger: 'right-index', fromKeyId: 'j', toKeyId: 'j', floatingBadge: 'J• ↪' },
        ],
        warmupKeys: ['f', 'g', 'j', 'h'],
      };

    case 'tr-1-ei':
      return {
        stepCaptions: [
          lang === 'es' ? 'Índices anclados en F y J' : 'Keep index anchors on F & J',
          lang === 'es' ? 'Sube dedos medios: D ↑ E y K ↑ I' : 'Lift middle fingers: D ↑ E & K ↑ I',
          tryCaption,
        ],
        beats: [
          { finger: 'left-middle', fromKeyId: 'd', toKeyId: 'e', holdFinger: 'left-index', holdKeyId: 'f', floatingBadge: 'D ↑ E' },
          { finger: 'right-middle', fromKeyId: 'k', toKeyId: 'i', holdFinger: 'right-index', holdKeyId: 'j', floatingBadge: 'K ↑ I' },
        ],
        warmupKeys: ['e', 'i', 'd', 'k'],
      };

    case 'tr-2-ru':
      return {
        stepCaptions: [
          lang === 'es' ? 'Manos listas en la Fila Guía' : 'Hands ready on Home Row',
          lang === 'es' ? 'Sube índices: F ↑ R y J ↑ U' : 'Reach index fingers: F ↑ R & J ↑ U',
          tryCaption,
        ],
        beats: [
          { finger: 'left-index', fromKeyId: 'f', toKeyId: 'r', floatingBadge: 'F ↑ R' },
          { finger: 'right-index', fromKeyId: 'j', toKeyId: 'u', floatingBadge: 'J ↑ U' },
        ],
        warmupKeys: ['r', 'u', 'f', 'j'],
      };

    case 'tr-3-wo':
      return {
        stepCaptions: [
          lang === 'es' ? 'Muñecas relajadas en la base' : 'Keep wrists level on Home Row',
          lang === 'es' ? 'Sube anulares: S ↑ W y L ↑ O' : 'Lift ring fingers: S ↑ W & L ↑ O',
          tryCaption,
        ],
        beats: [
          { finger: 'left-ring', fromKeyId: 's', toKeyId: 'w', holdFinger: 'left-index', holdKeyId: 'f', floatingBadge: 'S ↑ W' },
          { finger: 'right-ring', fromKeyId: 'l', toKeyId: 'o', holdFinger: 'right-index', holdKeyId: 'j', floatingBadge: 'L ↑ O' },
        ],
        warmupKeys: ['w', 'o', 's', 'l'],
      };

    case 'tr-4-qpty':
      return {
        stepCaptions: [
          lang === 'es' ? 'Posición base de 8 dedos' : '8-finger Home Row base',
          lang === 'es'
            ? `A↑Q, F↗T, J↖Y, ${rightPinkyDisplay}↑P`
            : `A↑Q, F↗T, J↖Y, ${rightPinkyDisplay}↑P`,
          tryCaption,
        ],
        beats: [
          { finger: 'left-pinky', fromKeyId: 'a', toKeyId: 'q', floatingBadge: 'A ↑ Q' },
          { finger: 'left-index', fromKeyId: 'f', toKeyId: 't', floatingBadge: 'F ↗ T' },
          { finger: 'right-index', fromKeyId: 'j', toKeyId: 'y', floatingBadge: 'J ↖ Y' },
          { finger: 'right-pinky', fromKeyId: rightPinkyId, toKeyId: 'p', floatingBadge: `${rightPinkyDisplay} ↑ P` },
        ],
        warmupKeys: ['q', 't', 'y', 'p'],
      };

    case 'br-1-vmbn':
      return {
        stepCaptions: [
          lang === 'es' ? 'Ancla F y J en el centro' : 'Anchor F & J in the center',
          lang === 'es' ? 'Baja índices: F↓V/B y J↓N/M' : 'Curl index down: F↓V/B & J↓N/M',
          tryCaption,
        ],
        beats: [
          { finger: 'left-index', fromKeyId: 'f', toKeyId: 'v', floatingBadge: 'F ↓ V' },
          { finger: 'left-index', fromKeyId: 'f', toKeyId: 'b', floatingBadge: 'F ↘ B' },
          { finger: 'right-index', fromKeyId: 'j', toKeyId: 'n', floatingBadge: 'J ↙ N' },
          { finger: 'right-index', fromKeyId: 'j', toKeyId: 'm', floatingBadge: 'J ↓ M' },
        ],
        warmupKeys: ['v', 'b', 'n', 'm'],
      };

    case 'br-2-cxz':
      return {
        stepCaptions: [
          lang === 'es' ? '8 dedos listos en la fila guía' : '8 fingers parked on Home Row',
          lang === 'es' ? 'Baja D↓C, S↓X, A↓Z, K↓, y L↓.' : 'Curl D↓C, S↓X, A↓Z, K↓, & L↓.',
          tryCaption,
        ],
        beats: [
          { finger: 'left-middle', fromKeyId: 'd', toKeyId: 'c', floatingBadge: 'D ↓ C' },
          { finger: 'left-ring', fromKeyId: 's', toKeyId: 'x', floatingBadge: 'S ↓ X' },
          { finger: 'left-pinky', fromKeyId: 'a', toKeyId: 'z', floatingBadge: 'A ↓ Z' },
          { finger: 'right-middle', fromKeyId: 'k', toKeyId: ',', floatingBadge: 'K ↓ ,' },
          { finger: 'right-ring', fromKeyId: 'l', toKeyId: '.', floatingBadge: 'L ↓ .' },
        ],
        warmupKeys: ['c', 'x', ',', '.'],
      };

    case 'cp-1-shift':
      return {
        stepCaptions: [
          lang === 'es' ? 'Dos teclas Shift = manos cruzadas' : 'Two Shift keys = opposite hands',
          lang === 'es' ? 'Sostén Shift contrario + pulsa letra' : 'Hold opposite Shift + tap letter',
          tryCaption,
        ],
        beats: [
          {
            finger: 'left-pinky',
            fromKeyId: 'a',
            toKeyId: 'a',
            holdFinger: 'right-pinky',
            holdKeyId: 'shift-right',
            floatingBadge: 'Shift Der + A',
          },
          {
            finger: 'right-index',
            fromKeyId: 'j',
            toKeyId: 'm',
            holdFinger: 'left-pinky',
            holdKeyId: 'shift-left',
            floatingBadge: 'Shift Izq + M',
          },
        ],
        warmupKeys: ['A', 'M', 'S', 'L'],
      };

    case 'ac-1-tildes':
      return isSpanishKb
        ? {
            stepCaptions: [
              lang === 'es' ? 'Tilde (´): toque rápido sin sostener' : 'Dead-key (´): tap & release first',
              lang === 'es' ? '① Toca ´ (meñique) → ② Toca vocal' : '① Tap ´ (pinky) → ② Tap vowel',
              tryCaption,
            ],
            beats: [
              { finger: 'right-pinky', fromKeyId: rightPinkyId, toKeyId: 'dead-acute', floatingBadge: '① ´' },
              { finger: 'left-pinky', fromKeyId: 'a', toKeyId: 'a', floatingBadge: '② → á' },
              { finger: 'right-pinky', fromKeyId: rightPinkyId, toKeyId: 'dead-acute', floatingBadge: '① ´' },
              { finger: 'left-middle', fromKeyId: 'd', toKeyId: 'e', floatingBadge: '② → é' },
            ],
            warmupKeys: ['á', 'é', 'ó', 'n'],
          }
        : {
            stepCaptions: [
              lang === 'es' ? 'Meñique derecho en ; (EN-US)' : 'Right pinky anchored on ; (EN-US)',
              lang === 'es' ? "Alcanza ; → ' y -" : "Reach ; → ' and - cleanly",
              tryCaption,
            ],
            beats: [
              { finger: 'right-pinky', fromKeyId: ';', toKeyId: ';', floatingBadge: ';' },
              { finger: 'right-pinky', fromKeyId: ';', toKeyId: "'", floatingBadge: "; → '" },
              { finger: 'right-pinky', fromKeyId: ';', toKeyId: '-', floatingBadge: '; → -' },
            ],
            warmupKeys: [';', "'", '-', 'a'],
          };

    case 'num-1-row':
      return {
        stepCaptions: [
          lang === 'es' ? 'Mantén F y J como referencia' : 'Keep F & J tactile tethers',
          lang === 'es' ? 'Sube dos filas hacia 1 – 0' : 'Reach up two rows for 1 – 0',
          tryCaption,
        ],
        beats: [
          { finger: 'left-pinky', fromKeyId: 'a', toKeyId: '1', floatingBadge: 'A ↑↑ 1' },
          { finger: 'left-index', fromKeyId: 'f', toKeyId: '4', floatingBadge: 'F ↑↑ 4' },
          { finger: 'right-index', fromKeyId: 'j', toKeyId: '7', floatingBadge: 'J ↑↑ 7' },
          { finger: 'right-pinky', fromKeyId: rightPinkyId, toKeyId: '0', floatingBadge: `${rightPinkyDisplay} ↑↑ 0` },
        ],
        warmupKeys: ['1', '4', '7', '0'],
      };

    default:
      // 4-2 & 4-❄️ Speed / Grandmaster Flow
      return {
        stepCaptions: [
          lang === 'es' ? '8 dedos ligeros y sin tensión' : '8 fingers light and relaxed',
          lang === 'es' ? 'Ojos una palabra por delante' : 'Scan eyes one word ahead',
          tryCaption,
        ],
        beats: [
          { finger: 'left-index', fromKeyId: 'f', toKeyId: 'r', floatingBadge: '👀 →' },
          { finger: 'left-middle', fromKeyId: 'd', toKeyId: 'e', floatingBadge: '👀 →' },
          { finger: 'thumb', fromKeyId: ' ', toKeyId: ' ', floatingBadge: '␣' },
          { finger: 'right-index', fromKeyId: 'j', toKeyId: 'u', floatingBadge: '⚡' },
        ],
        warmupKeys: ['f', 'j', 'd', 'k'],
      };
  }
}
