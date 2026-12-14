import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { priceText } from '../price';
import { cardShadow, colors } from '../theme';

// Liste ve Kaydedilenler ekranlarında ortak kullanılan silah satırı.
// onRemove verilirse sağda ok yerine kaldırma düğmesi çıkar.
export default function WeaponRow({ item, onPress, onRemove }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.85 }]}
    >
      <View style={styles.imageBox}>
        <Image source={{ uri: item.displayIcon }} style={styles.image} resizeMode="contain" />
      </View>
      <View style={styles.texts}>
        <Text style={styles.title}>{item.displayName}</Text>
        {item.shopData?.categoryText ? (
          <Text style={styles.subtitle}>{item.shopData.categoryText.toLocaleUpperCase('tr-TR')}</Text>
        ) : null}
        {item.shopData?.cost != null ? (
          <Text style={styles.price}>{priceText(item.shopData.cost)}</Text>
        ) : null}
      </View>
      {onRemove ? (
        <Pressable
          onPress={onRemove}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={`${item.displayName} kaydını kaldır`}
          style={({ pressed }) => [styles.remove, pressed && { opacity: 0.6 }]}
        >
          <Text style={styles.removeText}>✕</Text>
        </Pressable>
      ) : (
        <Text style={styles.chevron}>›</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 4,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
    padding: 10,
    marginBottom: 10,
    ...cardShadow,
  },
  imageBox: {
    width: 84,
    height: 56,
    borderRadius: 4,
    backgroundColor: colors.imageBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: { width: 72, height: 44 },
  texts: { flex: 1, marginLeft: 14 },
  title: { fontSize: 17, fontWeight: '800', color: colors.text, letterSpacing: 1 },
  subtitle: {
    fontSize: 12,
    color: colors.primary,
    marginTop: 3,
    letterSpacing: 0.5,
  },
  price: { fontSize: 13, color: colors.muted, marginTop: 3 },
  remove: {
    width: 40,
    height: 40,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeText: { fontSize: 16, color: colors.primary, fontWeight: '800' },
  chevron: { fontSize: 28, color: colors.muted, marginRight: 4 },
});
