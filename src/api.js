import { API_URL } from './config';

// Veriyi uygulama çalışırken API'den çeker.
// Hata olursa (internet yok, sunucu hatası) istisna fırlatır; çağıran ekran yakalar.
export async function fetchItems() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error('Sunucu hatası: ' + response.status);
  }
  const json = await response.json();
  return (
    json.data
      // Görseli olmayan kayıtlar listeden çıkarılır.
      .filter((item) => item.displayIcon)
      // Ham kayıt ~170 KB (yüzlerce kaplama içerir); yalnızca kullandığımız alanları
      // tutarız ki AsyncStorage'a yazılan kayıtlar küçük kalsın.
      .map((item) => ({
        uuid: item.uuid,
        displayName: item.displayName,
        displayIcon: item.displayIcon,
        shopData: { cost: item.shopData?.cost, categoryText: item.shopData?.categoryText },
        weaponStats: {
          magazineSize: item.weaponStats?.magazineSize,
          fireRate: item.weaponStats?.fireRate,
          reloadTimeSeconds: item.weaponStats?.reloadTimeSeconds,
          damageRanges: item.weaponStats?.damageRanges,
        },
      }))
  );
}
