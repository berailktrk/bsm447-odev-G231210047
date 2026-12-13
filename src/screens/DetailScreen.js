import { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { isSaved, removeItem, saveItem } from '../storage';
import { cardShadow, colors } from '../theme';
import DamageTable from '../components/DamageTable';
import PrimaryButton from '../components/PrimaryButton';

// "Etiket ↔ değer" biçiminde iki sütunlu satır.
function InfoRow({ label, value, last }) {
  return (
    <View style={[styles.infoRow, last && styles.lastRow]}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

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
  const magazineText = stats.magazineSize == null ? '—' : String(stats.magazineSize);
  const reloadText = stats.reloadTimeSeconds != null ? stats.reloadTimeSeconds + ' sn' : '—';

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
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.imageBox}>
        <Image source={{ uri: item.displayIcon }} style={styles.image} resizeMode="contain" />
      </View>
      <Text style={styles.title}>{item.displayName}</Text>
      <View style={styles.card}>
        <InfoRow label="Kategori" value={item.shopData?.categoryText ?? '—'} />
        <InfoRow label="Fiyat" value={priceText} />
        <InfoRow label="Şarjör" value={magazineText} />
        <InfoRow label="Ateş hızı" value={stats.fireRate ?? '—'} />
        <InfoRow label="Doldurma süresi" value={reloadText} last />
      </View>
      <DamageTable ranges={stats.damageRanges} />
      <PrimaryButton
        title={saved ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        outline={saved}
        onPress={toggle}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, gap: 16 },
  imageBox: {
    height: 180,
    borderRadius: 4,
    borderBottomWidth: 4,
    borderBottomColor: colors.primary,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: { width: '85%', height: 130 },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: colors.text,
    textAlign: 'center',
    letterSpacing: 2,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 4,
    paddingHorizontal: 16,
    ...cardShadow,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  lastRow: { borderBottomWidth: 0 },
  label: { fontSize: 16, color: colors.muted },
  value: { fontSize: 16, fontWeight: '600', color: colors.text },
});
