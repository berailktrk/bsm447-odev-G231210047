// Silah fiyatını ekranda gösterilecek metne çevirir.
// Yakın dövüş silahında fiyat verisi yoktur; "—" döner.
export function priceText(cost) {
  if (cost == null) return '—';
  return cost === 0 ? 'Ücretsiz' : cost + ' kredi';
}
