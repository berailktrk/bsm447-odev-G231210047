import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { cardShadow, colors } from '../theme';

// Liste ve Kaydedilenler ekranlarında ortak kullanılan silah satırı.
export default function WeaponRow({ item, onPress }) {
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
          <Text style={styles.subtitle}>{item.shopData.categoryText}</Text>
        ) : null}
      </View>
      <Text style={styles.chevron}>›</Text>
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
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  chevron: { fontSize: 28, color: colors.muted, marginRight: 4 },
});
