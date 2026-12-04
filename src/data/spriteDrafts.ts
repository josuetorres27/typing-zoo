import { OUTLINE, PixelGrid, WHITE } from '../components/PixelArt';

/**
 * Animal sketches drawn in the same chibi style that are not companions in the game yet.
 * The sprite editor (#editor) opens them so they can be tweaked before they join the zoo.
 */
export const SPRITE_DRAFTS = {
  // Cheetah: the Lion's speedy cousin, golden spotted fur and tear marks
  cheetah: {
    palette: { K: OUTLINE, O: '#e8a93c', C: '#fbe3c4' },
    rows: [
      '................',
      '..KKK......KKK..',
      '.KOCOKKKKKKOCOK.',
      '.KOOOKOOOOKOOOK.',
      'KOKOOOOOOOOOOKOK',
      'KOOOOKOOOOKOOOOK',
      'KOOOOKOOOOKOOOOK',
      'KOOOKOOCCOOKOOOK',
      'KOKOKOCKKCOKOKOK',
      '.KOOOCCCCCCOOOK.',
      '..KOOCCCCCCOOK..',
      '...KKOOOOOOKK...',
      '...KOOCCCCOOK...',
      '...KOKCCCCKOK...',
      '...KOOKOOKOOK...',
      '...KKKKKKKKKK...',
    ],
  },
  // Zebra: striped face and body with a gray muzzle
  zebra: {
    palette: { K: OUTLINE, W: WHITE, D: '#5b5b63' },
    rows: [
      '..KK..KKKK..KK..',
      '.KWWK.KWKK.KWWK.',
      '.KWWKKKKKKKKWWK.',
      '..KKWWKWWKWWKK..',
      '..KWWKWWWWKWWK..',
      '..KWWKWWWWKWWK..',
      '..KKWWWWWWWWKK..',
      '...KDDDDDDDDK...',
      '...KDKDDDDKDK...',
      '....KKKKKKKK....',
      '...KWWWWWWWWK...',
      '...KKKWWWWKKK...',
      '...KWWWWWWWWK...',
      '...KKKWWWWKKK...',
      '...KWKKKKKKWK...',
      '...KKK....KKK...',
    ],
  },
  // Crocodile: front view with eyes on top and a toothy grin
  crocodile: {
    palette: { K: OUTLINE, W: WHITE, G: '#5cb85c', L: '#b5dd7a' },
    rows: [
      '................',
      '..KKKK....KKKK..',
      '.KGWKGKKKKGKWGK.',
      '.KGGGGGGGGGGGGK.',
      'KGGGGGGGGGGGGGGK',
      'KGGGGKGGGGKGGGGK',
      'KGGGGGGGGGGGGGGK',
      'KGKGWGWGGWGWGKGK',
      'KGGKKKKKKKKKKGGK',
      '.KGGLLLLLLLLGGK.',
      '..KKKLLLLLLKKK..',
      '.KGKGLLLLLLGKGK.',
      'KGGKGLLLLLLGKGGK',
      '.KKKGLLLLLLGKKK.',
      '...KGGGGGGGGK...',
      '...KKK....KKK...',
    ],
  },
  // Bear: brown fur, round ears and a light muzzle
  bear: {
    palette: { K: OUTLINE, B: '#8a5a3b', C: '#d9a877' },
    rows: [
      '................',
      '..KKK......KKK..',
      '.KBCBK....KBCBK.',
      '.KBBBKKKKKKBBBK.',
      'KBBBBBBBBBBBBBBK',
      'KBBBBBBBBBBBBBBK',
      'KBBBKBBBBBBKBBBK',
      'KBBBKBBBBBBKBBBK',
      'KBBBBBCCCCBBBBBK',
      'KBBBBCCKKCCBBBBK',
      '.KBBBCCCCCCBBBK.',
      '..KBBBCCCCBBBK..',
      '..KKBBBBBBBBKK..',
      '.KBBKCCCCCCKBBK.',
      '.KBBKCCCCCCKBBK.',
      '..KKKKKKKKKKKK..',
    ],
  },
  // Hippo: lilac body with a big pink muzzle and little tusks
  hippo: {
    palette: { K: OUTLINE, W: WHITE, P: '#f4b6c8', H: '#9b8bc4' },
    rows: [
      '................',
      '...KK......KK...',
      '..KPHK....KHPK..',
      '..KHHKKKKKKHHK..',
      '.KHHHHHHHHHHHHK.',
      '.KHHKHHHHHHKHHK.',
      '.KHHKHHHHHHKHHK.',
      '.KHHHHHHHHHHHHK.',
      'KPPPPPPPPPPPPPPK',
      'KPPKKPPPPPPKKPPK',
      'KPPKKKKKKKKKKPPK',
      'KPPPWPPPPPPWPPPK',
      '.KPPPPPPPPPPPPK.',
      '..KKHHHHHHHHKK..',
      '..KHHKHHHHKHHK..',
      '..KKKK....KKKK..',
    ],
  },
} satisfies Record<string, PixelGrid>;

export type DraftId = keyof typeof SPRITE_DRAFTS;
