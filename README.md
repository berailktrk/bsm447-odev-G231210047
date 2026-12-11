# BSM447 Mobil Uygulama Geliştirme · Dönem Ödevi

- **Öğrenci no:** G231210047
- **Konu ve varyant:** K18 · Valorant Rehberi · b) Silahlar
- **API:** https://valorant-api.com/v1/weapons?language=tr-TR
- **Ek kural:** 6 · 10'ar 10'ar gösterme (listede önce 10 kayıt görünür, "Daha fazla" ile 10 kayıt daha eklenir)
- **Kalıcı veri yöntemi:** AsyncStorage (`@react-native-async-storage/async-storage`). Kaydedilen silahlar tek bir anahtarda JSON olarak saklanır; uygulama kapatılıp açılınca yerinde durur.

## Ekranlar

- **Liste:** Silahlar API'den çalışma anında çekilir (`fetch` + `useEffect`), `FlatList` ile listelenir. Üstteki arama kutusu büyük/küçük harfe duyarsız süzer, altındaki kategori düğmeleri listeyi silah türüne göre daraltır. Liste aşağı çekilerek yenilenir. Yükleniyor göstergesi ve hata durumunda "Tekrar dene" düğmesi vardır.
- **Detay:** Silahın görseli, kategorisi, fiyatı, şarjör kapasitesi, ateş hızı ve doldurma süresi. "Kaydet / Kaydedilenlerden çıkar" düğmesi burada.
- **Kaydedilenler:** Kaydedilen silahlar. Boşken "Henüz kayıt yok" yazar.

Düzen: Liste ve Kaydedilenler alt sekmelerde (Bottom Tab), Detay Stack ile bunların üstünde açılır. Detay kaydı `route.params` ile alır.

## Çalıştırma

```
npm install
npx expo start
```

## APK üretme

Ayarlar `eas.json` içindeki `preview` profilindedir (APK, dahili dağıtım). Expo hesabı gerekir:

```
npx eas-cli login
npx eas-cli build -p android --profile preview
```

## Ekran görüntüleri

_Eklenecek._

## APK

_Eklenecek._

## Ekran kaydı

_Eklenecek._
