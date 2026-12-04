import { API_URL } from './config';

// Veriyi uygulama çalışırken API'den çeker.
// Hata olursa (internet yok, sunucu hatası) istisna fırlatır; çağıran ekran yakalar.
export async function fetchItems() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error('Sunucu hatası: ' + response.status);
  }
  const json = await response.json();
  // Görseli olmayan kayıtlar listeden çıkarılır.
  return json.data.filter((item) => item.displayIcon);
}
