import { useEffect, useState } from 'react';
import { Button, Image, StyleSheet, Text, View } from 'react-native';
import { isSaved, removeItem, saveItem } from '../storage';

export default function DetailScreen({ route, navigation }) {
  // Kayıt, navigasyon parametresiyle gelir (global değişken yok).
  const { item } = route.params;
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    isSaved(item.uuid).then(setSaved);
  }, [item.uuid]);

  // Üst başlık seçilen kaydın adı olsun.
  useEffect(() => {
    navigation.setOptions({ title: item.displayName });
  }, [navigation, item.displayName]);

  // Yakın dövüş silahında shopData ve weaponStats boştur; "—" gösterilir.
  const cost = item.shopData?.cost;
  const priceText = cost == null ? '—' : cost === 0 ? 'Ücretsiz' : cost + ' kredi';
  const stats = item.weaponStats ?? {};
  const magazine = stats.magazineSize;
  const magazineText = magazine == null ? '—' : String(magazine);

  const toggle = async () => {
    if (saved) {
      await removeItem(item.uuid);
      setSaved(false);
    } else {
      await saveItem(item);
      setSaved(true);
    }
  };

  return (
    <View style={styles.container}>
      <Image source={{ uri: item.displayIcon }} style={styles.image} resizeMode="contain" />
      <Text style={styles.title}>{item.displayName}</Text>
      <Text style={styles.line}>Kategori: {item.shopData?.categoryText ?? '—'}</Text>
      <Text style={styles.line}>Fiyat: {priceText}</Text>
      <Text style={styles.line}>Şarjör: {magazineText}</Text>
      <Text style={styles.line}>Ateş hızı: {stats.fireRate ?? '—'}</Text>
      <Text style={styles.line}>
        Doldurma süresi: {stats.reloadTimeSeconds != null ? stats.reloadTimeSeconds + ' sn' : '—'}
      </Text>
      <Button title={saved ? 'Kaydedilenlerden çıkar' : 'Kaydet'} onPress={toggle} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 16, alignItems: 'center' },
  image: { width: 200, height: 200 },
  title: { fontSize: 22, fontWeight: 'bold' },
  line: { fontSize: 16 },
});
