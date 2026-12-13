// API'deki hasar aralıklarını tablo satırına çevirir.
// Yakın dövüş silahında veri yoktur; boş dizi döner ve tablo gösterilmez.
export function damageRows(ranges) {
  return (ranges ?? []).map((range) => ({
    distance: `${range.rangeStartMeters}–${range.rangeEndMeters} m`,
    head: Math.round(range.headDamage),
    body: Math.round(range.bodyDamage),
    leg: Math.round(range.legDamage),
  }));
}
