import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { colors } from '../theme';

// Yatay kaydırılan kategori seçimi; null "Tümü" demektir.
export default function CategoryChips({ categories, selected, onSelect }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.row}
      contentContainerStyle={styles.content}
    >
      {[null, ...categories].map((category) => {
        const active = category === selected;
        return (
          <Pressable
            key={category ?? 'tumu'}
            onPress={() => onSelect(category)}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            style={[styles.chip, active && styles.active]}
          >
            <Text style={[styles.text, active && styles.activeText]}>{category ?? 'Tümü'}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  // flexShrink: 0 olmazsa alttaki liste satırı sıkıştırıp yazıları keser.
  row: { flexGrow: 0, flexShrink: 0, marginBottom: 10 },
  content: { gap: 8 },
  chip: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 4,
    backgroundColor: colors.card,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  active: { backgroundColor: colors.primary, borderColor: colors.primary },
  text: { color: colors.muted, fontSize: 13, fontWeight: '600' },
  activeText: { color: '#fff' },
});
