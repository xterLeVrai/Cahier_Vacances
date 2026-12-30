/** Décor d'hiver pendant les vacances de Noël (du 18 décembre au 4 janvier). */
export const isWinterHolidays = (date = new Date()) => (date.getMonth() === 11 && date.getDate() >= 18) || (date.getMonth() === 0 && date.getDate() <= 4);

export function initSeason(theme) {
  const active = theme === 'noel' || (theme !== 'nouvelan' && isWinterHolidays());
  document.documentElement.classList.toggle('winter', active);
  if (!active) {
    document.querySelectorAll('.winter-garland,.winter-snow').forEach(el => el.remove());
    return;
  }
  if (document.querySelector('.winter-garland')) return;

  const garland = document.createElement('div');
  garland.className = 'winter-garland';
  garland.setAttribute('aria-hidden', 'true');
  garland.innerHTML = '<i></i>'.repeat(48);

  const snow = document.createElement('div');
  snow.className = 'winter-snow';
  snow.setAttribute('aria-hidden', 'true');
  snow.innerHTML = Array.from({ length: 22 }, (_, i) => {
    const seconds = 11 + Math.random() * 12;
    return `<i style="left:${(i * 4.6 + Math.random() * 3).toFixed(1)}%;font-size:${(10 + Math.random() * 12).toFixed(0)}px;animation-duration:${seconds.toFixed(1)}s;animation-delay:-${(Math.random() * seconds).toFixed(1)}s">❄</i>`;
  }).join('');

  document.body.prepend(garland);
  document.body.append(snow);
}
