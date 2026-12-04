// Іконки переваг роботи в компанії (контурні, 24×24) — спільні для sidebar.html і company.html.
// Іконку добираємо за ключовим словом у назві переваги; якщо збігу немає — галочка.
window.BENEFIT_ICONS = {
  'Офіційне': '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 13l2 2 3-4"/>',
  'навчання': '<path d="m3 9 9-4 9 4-9 4z"/><path d="M7 11v5c3 2 7 2 10 0v-5"/>',
  'лікар': '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/>',
  'обіди': '<path d="M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10M16 3c-2 1-3 3-3 6s1 4 3 4v8"/>',
  'харчування': '<path d="M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10M16 3c-2 1-3 3-3 6s1 4 3 4v8"/>',
  'графік': '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>',
  'Знижки': '<path d="M4 12V4h8l8 8-8 8z"/><circle cx="8.5" cy="8.5" r="1"/>',
  'Бонуси': '<rect x="3" y="8" width="18" height="13" rx="1"/><path d="M12 8v13M3 12h18M12 8c-1-3-5-4-5-1.5S12 8 12 8s5 1 5-1.5S13 5 12 8"/>',
  'страхування': '<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/><path d="M12 9v6M9 12h6"/>',
  'проїзду': '<rect x="4" y="3" width="16" height="14" rx="2"/><path d="M4 11h16M7 21v-4M17 21v-4"/>',
};
window.benefitIcon = t =>
  window.BENEFIT_ICONS[Object.keys(window.BENEFIT_ICONS).find(k => t.includes(k))] || '<path d="m5 12 4.5 4.5L19 7"/>';

// Ключ, під яким sidebar.html передає дані профілю на company.html
window.COMPANY_KEY = 'roboton:company';
