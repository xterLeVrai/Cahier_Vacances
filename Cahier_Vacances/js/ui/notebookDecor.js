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
