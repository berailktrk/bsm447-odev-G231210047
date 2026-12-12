// I, ı, İ, i aramada aynı harf sayılır: hem "silah" hem "ODIN" bulunabilsin.
// Düz toLowerCase() "SİLAHI" sözcüğündeki İ ve I harflerini bozar.
const normalize = (text) => text.toLocaleUpperCase('tr-TR').replace(/İ/g, 'I');

export function matchesQuery(name, query) {
  return normalize(name).includes(normalize(query.trim()));
}
