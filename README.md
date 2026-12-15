# BSM447 Mobil Uygulama Geliştirme · Dönem Ödevi

- **Öğrenci no:** G231210047
- **Konu ve varyant:** K18 · Valorant Rehberi · b) Silahlar
- **API:** https://valorant-api.com/v1/weapons?language=tr-TR
- **Ek kural:** 6 · 10'ar 10'ar gösterme (listede önce 10 kayıt görünür, "Daha fazla" ile 10 kayıt daha eklenir)
- **Kalıcı veri yöntemi:** AsyncStorage (`@react-native-async-storage/async-storage`). Kaydedilen silahlar tek bir anahtarda JSON olarak saklanır; uygulama kapatılıp açılınca yerinde durur.

## Ekranlar

- **Liste:** Her satırda silahın görseli, türü ve fiyatı yazar. Silahlar API'den çalışma anında çekilir (`fetch` + `useEffect`), `FlatList` ile listelenir. Üstteki arama kutusu büyük/küçük harfe duyarsız süzer, altındaki kategori düğmeleri listeyi silah türüne göre daraltır. Liste aşağı çekilerek yenilenir. Yükleniyor göstergesi ve hata durumunda "Tekrar dene" düğmesi vardır.
- **Detay:** Silahın görseli, kategorisi, fiyatı, şarjör kapasitesi, ateş hızı ve doldurma süresi; altında mesafeye göre kafa, gövde ve bacak hasarı tablosu. "Kaydet / Kaydedilenlerden çıkar" düğmesi burada.
- **Kaydedilenler:** Kaydedilen silahlar ve sayısı. Satırdaki ✕ düğmesi onay sorup kaydı çıkarır. Boşken "Henüz kayıt yok" yazar.

Düzen: Liste ve Kaydedilenler alt sekmelerde (Bottom Tab), Detay Stack ile bunların üstünde açılır. Detay kaydı `route.params` ile alır.

## Proje yapısı

| Dosya | Görevi |
|---|---|
| `App.js` | Alt sekmeler ve Stack navigasyonu |
| `src/screens/` | Liste, Detay ve Kaydedilenler ekranları |
| `src/components/` | Ortak bileşenler: silah satırı, düğme, kategori seçimi, hasar tablosu |
| `src/api.js` | API'den veri çeker, yalnızca kullanılan alanları alır |
| `src/storage.js` | AsyncStorage ile kaydetme, silme ve okuma |
| `src/search.js` | Türkçe harflere uygun arama |
| `src/damage.js` | Hasar verisini tablo satırlarına çevirir |
| `src/price.js` | Fiyatı metne çevirir |
| `src/config.js` | API adresi ve sayfa boyutu (10) |
| `src/theme.js` | Renkler |

## Veri akışı

1. Liste açılınca `fetchItems()` API'den silahları çeker, görseli olmayanları eler.
2. Arama ve kategori listeyi süzer; süzülen listenin ilk 10 kaydı gösterilir. Arama veya kategori değişince sayı yine 10'a döner.
3. Satıra dokununca kayıt `route.params` ile Detay ekranına gider.
4. "Kaydet" kaydı AsyncStorage'a yazar. Kaydedilenler sekmesi her açılışta listeyi yeniden okur (`useFocusEffect`).

## Çalıştırma

```
npm install
npx expo start
```

Testleri çalıştırmak için: `npm test`

## APK üretme

Ayarlar `eas.json` içindeki `preview` profilindedir (APK, dahili dağıtım). Expo hesabı gerekir:

```
npx eas-cli login
npx eas-cli build -p android --profile preview
```

## Ekran görüntüleri

| Liste | Detay | Kaydedilenler |
|---|---|---|
| <img src="docs/1-liste.png" width="240" alt="Liste ekranı"> | <img src="docs/2-detay.png" width="240" alt="Detay ekranı"> | <img src="docs/3-kaydedilenler.png" width="240" alt="Kaydedilenler ekranı"> |

## APK

[APK'yı indir ve kur (Expo build sayfası)](https://expo.dev/accounts/brahirabe/projects/bsm447-odev-G231210047/builds/b885e48a-7125-467f-aca8-d89f85344293)

Android telefonda bağlantıyı açıp APK'yı indirerek kurulur; `preview` profiliyle üretildi.

## Ekran kaydı

[Uygulama tanıtım videosu (1 dakikadan kısa, Android emülatör)](docs/ekran-kaydi.mp4)
