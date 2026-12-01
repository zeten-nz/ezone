/**
 * Human date formatting for uz/ru. Browsers ship no Uzbek month names, so
 * `toLocaleDateString('uz-UZ', { month: 'short' })` renders "2026 M09 3".
 * Uzbek uses our own month abbreviations; Russian uses Intl as before.
 */
const UZ_MONTHS = ['yan', 'fev', 'mar', 'apr', 'may', 'iyun', 'iyul', 'avg', 'sen', 'okt', 'noy', 'dek'];

const pad2 = (n) => String(n).padStart(2, '0');

/**
 * @param {string|Date|null} value
 * @param {'uz'|'ru'} language
 * @param {{ year?: boolean, time?: boolean }} [opts] year defaults to true
 * @returns {string|null} null for empty/invalid input
 */
export const formatDate = (value, language, { year = true, time = false } = {}) => {
  if (!value) return null;
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return null;

  if (language === 'ru') {
    const options = { day: 'numeric', month: 'short' };
    if (year) options.year = 'numeric';
    if (time) Object.assign(options, { hour: '2-digit', minute: '2-digit' });
    return d.toLocaleString('ru-RU', options);
  }

  let out = `${d.getDate()}-${UZ_MONTHS[d.getMonth()]}`;
  if (year) out += `, ${d.getFullYear()}`;
  if (time) out += ` ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
  return out;
};

export default formatDate;
