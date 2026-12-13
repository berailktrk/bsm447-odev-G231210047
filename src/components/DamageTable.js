import { StyleSheet, Text, View } from 'react-native';
import { damageRows } from '../damage';
import { cardShadow, colors } from '../theme';

// Bir satır: mesafe + kafa, gövde, bacak sütunları.
function Row({ cells, header }) {
  return (
    <View style={[styles.row, header && styles.headerRow]}>
      {cells.map((cell, index) => (
        <Text
          key={index}
          style={[styles.cell, index === 0 && styles.first, header && styles.headerText]}
        >
          {cell}
        </Text>
      ))}
    </View>
  );
}

// Mesafeye göre hasar tablosu. Verisi olmayan silahta hiç çizilmez.
export default function DamageTable({ ranges }) {
  const rows = damageRows(ranges);
  if (rows.length === 0) return null;

  return (
    <View>
      <Text style={styles.title}>HASAR</Text>
      <View style={styles.card}>
        <Row header cells={['Mesafe', 'Kafa', 'Gövde', 'Bacak']} />
        {rows.map((row) => (
          <Row key={row.distance} cells={[row.distance, row.head, row.body, row.leg]} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 8,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 4,
    paddingHorizontal: 16,
    ...cardShadow,
  },
  row: {
    flexDirection: 'row',
    paddingVertical: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  headerRow: { borderTopWidth: 0 },
  headerText: { color: colors.muted, fontSize: 13, fontWeight: '400' },
  cell: { flex: 1, textAlign: 'right', fontSize: 16, fontWeight: '600', color: colors.text },
  first: { flex: 1.4, textAlign: 'left' },
});
