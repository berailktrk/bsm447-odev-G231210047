import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { fetchItems } from '../api';
import { PAGE_SIZE } from '../config';
import { colors } from '../theme';
import PrimaryButton from '../components/PrimaryButton';
import WeaponRow from '../components/WeaponRow';

export default function ListScreen({ navigation }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState('');
  // Ek kural 6: ekranda kaç kayıt görünüyor (önce 10).
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setItems(await fetchItems());
    } catch (e) {
      setError('Bağlantı yok. Veri alınamadı.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Ekran ilk açıldığında veriyi bir kez çeker.
  useEffect(() => {
    load();
  }, [load]);

  // Arama büyük/küçük harfe duyarsız.
  const filtered = items.filter((item) =>
    item.displayName.toLowerCase().includes(query.trim().toLowerCase())
  );

  // Süzülmüş listenin yalnızca ilk visibleCount kaydı gösterilir.
  const visible = filtered.slice(0, visibleCount);
  const hasMore = filtered.length > visibleCount;

  // Arama değişince sayfalama başa döner.
  const onChangeQuery = (text) => {
    setQuery(text);
    setVisibleCount(PAGE_SIZE);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.info}>Yükleniyor…</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.info}>{error}</Text>
        <PrimaryButton title="Tekrar dene" onPress={load} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Silah ara..."
        placeholderTextColor={colors.muted}
        value={query}
        onChangeText={onChangeQuery}
      />
      <FlatList
        data={visible}
        keyExtractor={(item) => item.uuid}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<Text style={styles.empty}>Sonuç bulunamadı</Text>}
        ListFooterComponent={
          hasMore ? (
            <PrimaryButton
              title="Daha fazla"
              outline
              onPress={() => setVisibleCount((n) => n + PAGE_SIZE)}
            />
          ) : null
        }
        renderItem={({ item }) => (
          <WeaponRow item={item} onPress={() => navigation.navigate('Detay', { item })} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 14, backgroundColor: colors.background },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
    backgroundColor: colors.background,
  },
  info: { fontSize: 16, color: colors.text },
  search: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 4,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 12,
    color: colors.text,
  },
  empty: { textAlign: 'center', marginTop: 40, color: colors.muted, fontSize: 16 },
});
