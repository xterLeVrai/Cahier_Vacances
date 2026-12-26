// Petits éléments graphiques partagés pour le thème « cahier de vacances »

export const SUBJECT_THEMES = {
  francais: {
    accent: '#8b5cf6',
    accentDark: '#6d3fd8',
    soft: '#f2ebff',
    tape: '#ffd166'
  },
  maths: {
    accent: '#3b82f6',
    accentDark: '#2563eb',
    soft: '#e8f1ff',
    tape: '#ffb4a2'
  },
  geometrie: { accent: '#0e9f8e', accentDark: '#0b6e63', soft: '#e0f6f3', tape: '#ffd6a5' },
  sciences_hg: {
    accent: '#20a497',
    accentDark: '#168277',
    soft: '#e2f7f4',
    tape: '#ffe08a'
  },
  anglais: {
    accent: '#ff8a3d',
    accentDark: '#e66f22',
    soft: '#fff0e2',
    tape: '#a5d8ff'
  },
  histoire_geo: { accent: '#b7791f', accentDark: '#8a5a12', soft: '#fdf2dc', tape: '#bde0fe' },
  logique: { accent: '#6366f1', accentDark: '#4338ca', soft: '#eceeff', tape: '#c7f9cc' },
  musique: { accent: '#c026d3', accentDark: '#a21caf', soft: '#fbe8fd', tape: '#ffd6a5' },
  arts: { accent: '#f43f5e', accentDark: '#be123c', soft: '#ffe9ed', tape: '#bde0fe' },
  sante: { accent: '#ef6c35', accentDark: '#c2410c', soft: '#fff0e8', tape: '#d9ed92' },
  nature: { accent: '#4d8b31', accentDark: '#356422', soft: '#ecf6e6', tape: '#ffe08a' },
  emc: {
    accent: '#e11d74',
    accentDark: '#b8145c',
    soft: '#ffe8f2',
    tape: '#b9fbc0'
  }
};

export function getSubjectTheme(subjectId) {
  return SUBJECT_THEMES[subjectId] || SUBJECT_THEMES.francais;
}

export function notebookThemeStyle(subjectId) {
  const theme = getSubjectTheme(subjectId);
  return `--subject-color: ${theme.accent}; --subject-color-dark: ${theme.accentDark}; --subject-soft: ${theme.soft}; --subject-tape: ${theme.tape};`;
}

export function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/** Génère les anneaux de reliure d'une feuille de cahier. */
export function notebookRings(count = 10) {
  return `<div class="cahier-rings" aria-hidden="true">${'<span class="cahier-ring"></span>'.repeat(count)}</div>`;
}
