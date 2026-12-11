import { Language } from '../types';

export interface TranslationDictionary {
  page_title: string;
  brand_name: string;

  // Navigation
  nav_map: string;
  nav_practice: string;
  nav_smart: string;
  nav_stats: string;

  // Language & Keyboard Switchers (Independent!)
  aria_lang_selection: string;
  aria_switch_en: string;
  aria_switch_es: string;
  kb_layout_short_latam: string;
  kb_layout_short_spain: string;
  kb_layout_short_us: string;
  kb_layout_name_latam: string;
  kb_layout_name_spain: string;
  kb_layout_name_us: string;
  kb_selector_title: string;
  accents_on: string;
  accents_off: string;
  accents_toggle_title: string;
  aria_toggle_sound: string;
  aria_toggle_theme: string;
  aria_open_settings: string;

  // Zoo Character Selector
  zoo_selector_title: string;
  zoo_selector_subtitle: string;
  zoo_unlocked_badge: string;
  zoo_world_short: string;
  zoo_new_animal_toast: string;

  // Overworld Map
  map_aria_label: string;
  map_svg_aria: string;
  map_stages_cleared: string;
  map_golden_stars: string;
  map_coins_earned: string;
  map_star_island_title: string;
  map_star_island_sub: string;
  map_legend_clear_text: string;
  map_legend_beat_timer: string;
  map_legend_boss: string;
  map_hint_move: string;
  map_hint_play: string;
  map_stage_prefix: string;
  map_goal_accuracy: string;
  map_goal_time_trial: string;
  map_goal_boss: string;
  map_new_keys: string;
  map_for_two_stars: string;
  map_best_record: string;
  map_btn_play: string;
  map_btn_replay: string;
  map_btn_tutorial: string;
  map_btn_locked: string;
  map_btn_star_island: string;
  map_world: string;
  map_worlds_aria: string;
  map_prev_world: string;
  map_next_world: string;
  map_world_locked: string;
  map_reward_next: string;
  map_reward_secret: string;
  map_reward_done: string;
  zoo_secret_name: string;
  zoo_editor_link: string;

  // Pre-Level Tutorial & Finger Placement Guide
  tut_badge: string;
  tut_how_to_begin: string;
  tut_why_these_keys: string;
  tut_ergonomic_tips: string;
  tut_kb_distribution_label: string;
  tut_kb_distribution_note: string;
  tut_home_position_title: string;
  tut_home_left_hand: string;
  tut_home_right_hand: string;
  tut_home_thumbs: string;
  tut_warmup_title: string;
  tut_warmup_prompt: string;
  tut_warmup_done: string;
  tut_btn_start_stage: string;
  tut_btn_back_map: string;
  tut_reopen_btn: string;

  // Typing Arena
  arena_back_map: string;
  arena_beat_timer_badge: string;
  arena_smart_title: string;
  arena_practice_quotes: string;
  arena_practice_words25: string;
  arena_practice_timer35: string;
  arena_practice_code: string;
  arena_toggle_keyboard: string;
  arena_toggle_hands: string;
  metric_wpm: string;
  metric_accuracy: string;
  metric_time: string;
  metric_countdown: string;
  metric_level: string;
  hint_restart: string;
  sr_type_prompt: string;
  btn_restart: string;
  btn_new_text: string;
  btn_world_map: string;

  // Visual Keyboard & Finger Guide
  kb_target_finger: string;
  kb_combo_hint: string;
  kb_hand_left: string;
  kb_hand_right: string;
  kb_space_label: string;

  // Stage Results
  res_stage_cleared: string;
  res_timeout: string;
  res_low_accuracy: string;
  res_speed: string;
  res_accuracy: string;
  btn_next_stage: string;
  btn_try_again: string;
  btn_back_to_map: string;

  // Stats View
  stats_best_speed: string;
  stats_level_prefix: string;
  stats_avg_accuracy: string;
  stats_sessions_recorded: string;
  stats_daily_goal: string;
  stats_days: string;
  stats_min_today: string;
  stats_weak_keys_title: string;
  stats_weak_keys_sub: string;
  stats_btn_practice_weak: string;
  stats_weak_empty: string;
  stats_acc_short: string;
  stats_achievements_title: string;
  stats_recent_history: string;
  stats_history_empty: string;
  stats_col_stage: string;
  stats_col_result: string;
  stats_col_time: string;
  stats_fail_timeout: string;
  stats_fail_accuracy: string;

  // Settings Modal
  settings_title: string;
  settings_close_aria: string;
  settings_player_name: string;
  settings_ui_idiom: string;
  settings_ui_idiom_note: string;
  settings_kb_layout: string;
  settings_kb_layout_note: string;
  settings_practice_lang: string;
  settings_animal_label: string;
  settings_sound: string;
  settings_sound_mech: string;
  settings_sound_retro: string;
  settings_sound_soft: string;
  settings_sound_off: string;
  settings_auto_tutorial: string;
  settings_auto_tutorial_note: string;
  settings_sandbox: string;
  settings_sandbox_note: string;
  settings_reset_btn: string;
  settings_reset_confirm: string;
  account_title: string;
  account_guest: string;
  account_guest_sub: string;
  account_signed_sub: string;
  account_sign_in: string;
  account_sign_out: string;
  account_not_enabled: string;
  account_sign_in_note: string;
  account_welcome: string;
  account_signed_out: string;
  account_sync_error: string;
  account_sign_in_error: string;
  account_open_aria: string;
  settings_reset_yes: string;
  settings_reset_cancel: string;

  // Achievement Toast
  toast_unlocked: string;
}

export const I18N: Record<Language, TranslationDictionary> = {
  en: {
    page_title: 'Typing Zoo — Zoo Habitats Touch Typing',
    brand_name: 'Typing Zoo',

    nav_map: 'Habitat Map',
    nav_practice: 'Practice',
    nav_smart: 'Weak Keys',
    nav_stats: 'Stats',

    aria_lang_selection: 'Page language selection (independent of keyboard layout)',
    aria_switch_en: 'Switch page language to English',
    aria_switch_es: 'Switch page language to Spanish',
    kb_layout_short_latam: 'ES-LatAm',
    kb_layout_short_spain: 'ES-Spain',
    kb_layout_short_us: 'EN-US',
    kb_layout_name_latam: 'Spanish (Latin America — Ñ, ´ next to P)',
    kb_layout_name_spain: 'Spanish (Spain — Ñ, ´ next to Ñ)',
    kb_layout_name_us: 'English (US QWERTY — ; next to L)',
    kb_selector_title: 'Physical keyboard distribution (independent of page language)',
    accents_on: 'Accents: ON',
    accents_off: 'Accents: OFF',
    accents_toggle_title: 'Toggle written accents in optional exercises',
    aria_toggle_sound: 'Toggle keystroke sound',
    aria_toggle_theme: 'Toggle light or dark theme',
    aria_open_settings: 'Open profile and keyboard settings',

    zoo_selector_title: 'Zoo Companions',
    zoo_selector_subtitle: 'Pass all levels in a habitat world to unlock the next biome & animal!',
    zoo_unlocked_badge: 'Unlocked',
    zoo_world_short: 'Habitat',
    zoo_new_animal_toast: 'NEW BIOME & ANIMAL UNLOCKED!',

    map_aria_label: 'Zoo Habitats Map',
    map_svg_aria: 'Interactive 2D zoo habitats world map',
    map_stages_cleared: 'Stages cleared',
    map_golden_stars: 'Golden stars',
    map_coins_earned: 'Coins earned',
    map_star_island_title: 'SANCTUARY ISLAND',
    map_star_island_sub: 'Weak Keys Training',
    map_legend_clear_text: 'Clear Text',
    map_legend_beat_timer: 'Beat Timer',
    map_legend_boss: 'Habitat Guardian',
    map_hint_move: 'move',
    map_hint_play: 'play',
    map_stage_prefix: 'STAGE',
    map_goal_accuracy: 'Goal: Accuracy ≥',
    map_goal_time_trial: 'Time Trial: beat',
    map_goal_boss: 'Guardian Time Trial',
    map_new_keys: 'New keys:',
    map_for_two_stars: 'WPM for ★★',
    map_best_record: 'Best:',
    map_btn_play: 'Play Stage!',
    map_btn_replay: 'Replay Stage',
    map_btn_tutorial: 'Lesson Guide',
    map_btn_locked: 'Clear previous stage first',
    map_btn_star_island: 'Sanctuary Island (Weak Keys)',
    map_world: 'World',
    map_worlds_aria: 'Zoo worlds',
    map_prev_world: 'Previous world',
    map_next_world: 'Next world',
    map_world_locked: 'Clear the world before this one to come in',
    map_reward_next: 'Unlocks',
    map_reward_secret: 'A secret...',
    map_reward_done: 'You finished the zoo!',
    zoo_secret_name: '???',
    zoo_editor_link: 'Sprite workshop',

    tut_badge: 'TECHNIQUE & ERGONOMICS BRIEFING',
    tut_how_to_begin: '1. How to Place Your Hands & Begin',
    tut_why_these_keys: '2. Why Do We Practice These Specific Keys Now?',
    tut_ergonomic_tips: 'Posture & Rhythm Checklist',
    tut_kb_distribution_label: 'Your Physical Keyboard Distribution:',
    tut_kb_distribution_note: 'Notice: Page language and keyboard distribution work independently!',
    tut_home_position_title: 'Base Home-Row Finger Placement',
    tut_home_left_hand: 'Left Hand Base',
    tut_home_right_hand: 'Right Hand Base',
    tut_home_thumbs: 'Both Thumbs → Hover lightly over Spacebar',
    tut_warmup_title: '3. Interactive Finger Check (Optional Warm-Up)',
    tut_warmup_prompt: 'Place all 8 fingers on the Home Row above and press these keys on your real keyboard:',
    tut_warmup_done: 'Awesome! Your fingers are calibrated on the right keys!',
    tut_btn_start_stage: 'Start Stage Now',
    tut_btn_back_map: 'Back to Map',
    tut_reopen_btn: 'Tutorial & Hand Position',

    arena_back_map: 'Map',
    arena_beat_timer_badge: 'Beat the Timer!',
    arena_smart_title: 'Adaptive Weak-Key Drill:',
    arena_practice_quotes: 'Sentences & Quotes',
    arena_practice_words25: '25 Words',
    arena_practice_timer35: 'Beat 35s Timer',
    arena_practice_code: 'Code TS/JS',
    arena_toggle_keyboard: 'Keyboard',
    arena_toggle_hands: 'Hands',
    metric_wpm: 'WPM',
    metric_accuracy: 'ACCURACY',
    metric_time: 'TIME',
    metric_countdown: 'COUNTDOWN',
    metric_level: 'LEVEL',
    hint_restart: 'restart',
    sr_type_prompt: 'Type the displayed text',
    btn_restart: 'Restart',
    btn_new_text: 'New text',
    btn_world_map: 'Habitat Map',

    kb_target_finger: 'Recommended finger:',
    kb_combo_hint: 'Key combo:',
    kb_hand_left: 'LEFT',
    kb_hand_right: 'RIGHT',
    kb_space_label: 'Space',

    res_stage_cleared: 'Stage Cleared!',
    res_timeout: "Time's Up! The countdown reached 00:00",
    res_low_accuracy: 'Accuracy below minimum target',
    res_speed: 'Speed',
    res_accuracy: 'Accuracy',
    btn_next_stage: 'Next Stage',
    btn_try_again: 'Try Again',
    btn_back_to_map: 'Back to Map',

    stats_best_speed: 'Best Speed',
    stats_level_prefix: 'Level',
    stats_avg_accuracy: 'Average Accuracy',
    stats_sessions_recorded: 'sessions recorded',
    stats_daily_goal: 'Daily Goal & Streak',
    stats_days: 'days',
    stats_min_today: 'min today',
    stats_weak_keys_title: 'Your Weakest Keys (Personalized)',
    stats_weak_keys_sub: 'Computed from your per-key error rate and finger response latency',
    stats_btn_practice_weak: 'Practice Weak Keys',
    stats_weak_empty: 'Complete a couple of stages to unlock your personalized key map!',
    stats_acc_short: 'Acc:',
    stats_achievements_title: 'Achievements & Badges',
    stats_recent_history: 'Recent Sessions',
    stats_history_empty: 'No sessions recorded yet.',
    stats_col_stage: 'Stage / Mode',
    stats_col_result: 'Result',
    stats_col_time: 'Time',
    stats_fail_timeout: 'Timeout',
    stats_fail_accuracy: 'Accuracy',

    settings_title: 'Profile, Language & Keyboard',
    settings_close_aria: 'Close settings',
    settings_player_name: 'Player Name',
    settings_ui_idiom: 'Page Idiom (UI & Tutorials Language)',
    settings_ui_idiom_note: 'Changes interface and tutorial explanations without altering your keyboard layout.',
    settings_kb_layout: 'Physical Keyboard Distribution',
    settings_kb_layout_note: 'Adapts finger guides, home-row keys (Ñ vs ;), and dead-key accents to your real hardware.',
    settings_practice_lang: 'Word & Sentence Language (for Text Drills)',
    settings_animal_label: 'Active Zoo Companion',
    settings_sound: 'Keystroke Sound',
    settings_sound_mech: 'Mechanical Switch',
    settings_sound_retro: '8-Bit Arcade',
    settings_sound_soft: 'Soft Cushion',
    settings_sound_off: 'Muted',
    settings_auto_tutorial: 'Show Tutorial Automatically on New Stages',
    settings_auto_tutorial_note: 'Opens the finger-placement & ergonomic guide the first time you enter a stage.',
    settings_sandbox: 'Sandbox Mode (Unlock all habitats & animals)',
    settings_sandbox_note: 'Preview every natural habitat and play with any Zoo animal immediately.',
    settings_reset_btn: 'Reset all saved progress',
    settings_reset_confirm: 'Are you sure?',
    account_title: 'Account',
    account_guest: 'Guest',
    account_guest_sub: 'Your progress is saved only on this device.',
    account_signed_sub: 'Your progress is saved to your account and follows you to any device.',
    account_sign_in: 'Sign in with Google',
    account_sign_out: 'Sign out',
    account_not_enabled: 'Accounts are not enabled on this site yet. In the meantime, your progress is saved on this device.',
    account_sign_in_note: 'Sign in to save your progress in the cloud. What you have already played here is added to your account.',
    account_welcome: 'Hi, {name}. Your progress is now saved to your account.',
    account_signed_out: 'Signed out. This device is back in guest mode.',
    account_sync_error: 'Your account could not be synced. Your progress is still on this device.',
    account_sign_in_error: 'Could not sign in.',
    account_open_aria: 'Account',
    settings_reset_yes: 'Yes, reset everything',
    settings_reset_cancel: 'Cancel',

    toast_unlocked: 'ACHIEVEMENT UNLOCKED!',
  },

  es: {
    page_title: 'Typing Zoo — Mecanografía en Hábitats del Zoo',
    brand_name: 'Typing Zoo',

    nav_map: 'Mapa del Zoo',
    nav_practice: 'Practicar teclado',
    nav_smart: 'Teclas débiles',
    nav_stats: 'Estadísticas',

    aria_lang_selection: 'Selección de idioma de la página (independiente del teclado)',
    aria_switch_en: 'Cambiar idioma de la página a Inglés',
    aria_switch_es: 'Cambiar idioma de la página a Español',
    kb_layout_short_latam: 'ES-LatAm',
    kb_layout_short_spain: 'ES-España',
    kb_layout_short_us: 'EN-US',
    kb_layout_name_latam: 'Español (Latinoamérica — Ñ, ´ junto a P)',
    kb_layout_name_spain: 'Español (España — Ñ, ´ junto a Ñ)',
    kb_layout_name_us: 'Inglés (US QWERTY — ; junto a L)',
    kb_selector_title: 'Distribución física del teclado (independiente del idioma de la página)',
    accents_on: 'Con tildes',
    accents_off: 'Sin tildes',
    accents_toggle_title: 'Alternar tildes en los ejercicios opcionales',
    aria_toggle_sound: 'Alternar sonido de teclas',
    aria_toggle_theme: 'Cambiar entre tema claro y oscuro',
    aria_open_settings: 'Abrir perfil y configuración de teclado',

    zoo_selector_title: 'Compañeros del Zoo',
    zoo_selector_subtitle: '¡Supera todos los niveles de un mundo para desbloquear el siguiente bioma y su animal!',
    zoo_unlocked_badge: 'Desbloqueados',
    zoo_world_short: 'Hábitat',
    zoo_new_animal_toast: '¡NUEVO BIOMA Y ANIMAL DESBLOQUEADO!',

    map_aria_label: 'Mapa de Hábitats del Zoo',
    map_svg_aria: 'Mapa interactivo 2D de hábitats naturales',
    map_stages_cleared: 'Niveles superados',
    map_golden_stars: 'Estrellas doradas',
    map_coins_earned: 'Monedas ganadas',
    map_star_island_title: 'ISLA SANTUARIO',
    map_star_island_sub: 'Teclas Débiles',
    map_legend_clear_text: 'Superar Texto',
    map_legend_beat_timer: 'Contrarreloj',
    map_legend_boss: 'Guardián del Hábitat',
    map_hint_move: 'moverse',
    map_hint_play: 'jugar',
    map_stage_prefix: 'NIVEL',
    map_goal_accuracy: 'Meta: Precisión ≥',
    map_goal_time_trial: 'Contrarreloj: vence antes de',
    map_goal_boss: 'Guardián Contrarreloj',
    map_new_keys: 'Teclas nuevas:',
    map_for_two_stars: 'PPM para ★★',
    map_best_record: 'Récord:',
    map_btn_play: '¡Jugar Nivel!',
    map_btn_replay: 'Repetir Nivel',
    map_btn_tutorial: 'Guía del Nivel',
    map_btn_locked: 'Supera el nivel anterior',
    map_btn_star_island: 'Isla Santuario (Teclas Débiles)',
    map_world: 'Mundo',
    map_worlds_aria: 'Mundos del zoo',
    map_prev_world: 'Mundo anterior',
    map_next_world: 'Mundo siguiente',
    map_world_locked: 'Supera el mundo anterior para entrar',
    map_reward_next: 'Desbloquea',
    map_reward_secret: 'Un secreto...',
    map_reward_done: '¡Terminaste el zoo!',
    zoo_secret_name: '???',
    zoo_editor_link: 'Taller de sprites',

    tut_badge: 'TUTORIAL DE TÉCNICA Y ERGONOMÍA',
    tut_how_to_begin: '1. Cómo Colocar tus Dedos y Empezar',
    tut_why_these_keys: '2. ¿Por Qué Practicamos Estas Teclas Ahora?',
    tut_ergonomic_tips: 'Postura y Ritmo Clave',
    tut_kb_distribution_label: 'Distribución de tu Teclado Físico:',
    tut_kb_distribution_note: '¡Nota: el idioma de la página y la distribución del teclado son independientes!',
    tut_home_position_title: 'Posición Base en la Fila Guía',
    tut_home_left_hand: 'Mano Izquierda (Base)',
    tut_home_right_hand: 'Mano Derecha (Base)',
    tut_home_thumbs: 'Ambos Pulgares → Flotan suaves sobre Espacio',
    tut_warmup_title: '3. Prueba Interactiva de Posición (Calentamiento Opcional)',
    tut_warmup_prompt: 'Coloca tus 8 dedos en la Fila Guía y presiona estas teclas en tu teclado físico:',
    tut_warmup_done: '¡Excelente! Tus dedos ya están calibrados en su posición correcta.',
    tut_btn_start_stage: '¡Empezar Nivel Ahora!',
    tut_btn_back_map: 'Volver al Mapa',
    tut_reopen_btn: 'Tutorial y Posición de Manos',

    arena_back_map: 'Mapa',
    arena_beat_timer_badge: '¡Vence al reloj!',
    arena_smart_title: 'Entrenamiento Adaptativo:',
    arena_practice_quotes: 'Frases y Textos',
    arena_practice_words25: '25 Palabras',
    arena_practice_timer35: 'Contrarreloj 35s',
    arena_practice_code: 'Código TS/JS',
    arena_toggle_keyboard: 'Teclado',
    arena_toggle_hands: 'Manos',
    metric_wpm: 'PPM',
    metric_accuracy: 'PRECISIÓN',
    metric_time: 'TIEMPO',
    metric_countdown: 'CONTRARRELOJ',
    metric_level: 'NIVEL',
    hint_restart: 'reiniciar',
    sr_type_prompt: 'Escribe el texto mostrado',
    btn_restart: 'Reiniciar',
    btn_new_text: 'Nuevo texto',
    btn_world_map: 'Mapa del Zoo',

    kb_target_finger: 'Dedo recomendado:',
    kb_combo_hint: 'Combinación:',
    kb_hand_left: 'IZQ',
    kb_hand_right: 'DER',
    kb_space_label: 'Espacio',

    res_stage_cleared: '¡Nivel Superado!',
    res_timeout: '¡Tiempo Agotado! El reloj llegó a 00:00',
    res_low_accuracy: 'Precisión por debajo del mínimo',
    res_speed: 'Velocidad',
    res_accuracy: 'Precisión',
    btn_next_stage: 'Siguiente Nivel',
    btn_try_again: 'Intentar de nuevo',
    btn_back_to_map: 'Volver al Mapa',

    stats_best_speed: 'Mejor Velocidad',
    stats_level_prefix: 'Nivel',
    stats_avg_accuracy: 'Precisión Media',
    stats_sessions_recorded: 'sesiones completadas',
    stats_daily_goal: 'Meta Diaria y Racha',
    stats_days: 'días',
    stats_min_today: 'min hoy',
    stats_weak_keys_title: 'Teclas a Reforzar (Personalizado)',
    stats_weak_keys_sub: 'Calculado según tu tasa de error y tiempo de respuesta por tecla',
    stats_btn_practice_weak: 'Entrenar Ahora',
    stats_weak_empty: '¡Juega un par de niveles para descubrir tu mapa personalizado de teclas!',
    stats_acc_short: 'Precisión:',
    stats_achievements_title: 'Logros y Medallas',
    stats_recent_history: 'Historial Reciente',
    stats_history_empty: 'Aún no hay partidas registradas.',
    stats_col_stage: 'Nivel / Modo',
    stats_col_result: 'Resultado',
    stats_col_time: 'Tiempo',
    stats_fail_timeout: 'Tiempo',
    stats_fail_accuracy: 'Precisión',

    settings_title: 'Perfil, Idioma y Teclado',
    settings_close_aria: 'Cerrar configuración',
    settings_player_name: 'Nombre del Jugador',
    settings_ui_idiom: 'Idioma de la Página (Interfaz y Tutoriales)',
    settings_ui_idiom_note: 'Cambia los menús y explicaciones sin alterar la distribución de tu teclado.',
    settings_kb_layout: 'Distribución de tu Teclado Físico',
    settings_kb_layout_note: 'Adapta la guía de dedos, fila base (Ñ vs ;) y tildes a tu teclado real.',
    settings_practice_lang: 'Idioma de Palabras y Textos de Práctica',
    settings_animal_label: 'Compañero Activo del Zoo',
    settings_sound: 'Sonido de Teclas',
    settings_sound_mech: 'Switch Mecánico',
    settings_sound_retro: 'Arcade 8-Bits',
    settings_sound_soft: 'Suave',
    settings_sound_off: 'Silencio',
    settings_auto_tutorial: 'Mostrar Tutorial Automáticamente en Niveles Nuevos',
    settings_auto_tutorial_note: 'Abre la guía de postura y colocación de dedos la primera vez que entras a un nivel.',
    settings_sandbox: 'Modo Exploración Libre (Desbloquear hábitats y animales)',
    settings_sandbox_note: 'Prueba cualquier bioma y elige cualquier animal del Zoo de inmediato.',
    settings_reset_btn: 'Borrar progreso guardado',
    settings_reset_confirm: '¿Seguro?',
    account_title: 'Cuenta',
    account_guest: 'Invitado',
    account_guest_sub: 'Tu progreso se guarda solo en este dispositivo.',
    account_signed_sub: 'Tu progreso se guarda en tu cuenta y te sigue a cualquier dispositivo.',
    account_sign_in: 'Iniciar sesión con Google',
    account_sign_out: 'Cerrar sesión',
    account_not_enabled: 'Las cuentas todavía no están activadas en este sitio. Mientras tanto, tu progreso se guarda en este dispositivo.',
    account_sign_in_note: 'Inicia sesión para guardar tu progreso en la nube. Lo que ya jugaste aquí se suma a tu cuenta.',
    account_welcome: 'Hola, {name}. Tu progreso ahora se guarda en tu cuenta.',
    account_signed_out: 'Sesión cerrada. Este dispositivo vuelve a modo invitado.',
    account_sync_error: 'No se pudo sincronizar tu cuenta. Tu progreso sigue en este dispositivo.',
    account_sign_in_error: 'No se pudo iniciar sesión.',
    account_open_aria: 'Cuenta',
    settings_reset_yes: 'Sí, reiniciar de cero',
    settings_reset_cancel: 'Cancelar',

    toast_unlocked: '¡LOGRO DESBLOQUEADO!',
  },
};
