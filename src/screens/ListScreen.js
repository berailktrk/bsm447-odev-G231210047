import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Button,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { fetchItems } from '../api';
import { PAGE_SIZE } from '../config';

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
        <ActivityIndicator size="large" />
        <Text style={styles.info}>Yükleniyor…</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.info}>{error}</Text>
        <Button title="Tekrar dene" onPress={load} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Ara..."
        value={query}
        onChangeText={onChangeQuery}
      />
      <FlatList
        data={visible}
        keyExtractor={(item) => item.uuid}
        ListEmptyComponent={<Text style={styles.empty}>Sonuç bulunamadı</Text>}
        ListFooterComponent={
          hasMore ? (
            <Button
              title="Daha fazla"
              onPress={() => setVisibleCount((n) => n + PAGE_SIZE)}
            />
          ) : null
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.row}
            onPress={() => navigation.navigate('Detay', { item })}
          >
            <Image source={{ uri: item.displayIcon }} style={styles.icon} />
            <View>
              <Text style={styles.title}>{item.displayName}</Text>
              {item.shopData?.categoryText ? (
                <Text style={styles.subtitle}>{item.shopData.categoryText}</Text>
              ) : null}
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  info: { fontSize: 16 },
  search: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#bbb',
  },
  icon: { width: 48, height: 48 },
  title: { fontSize: 16 },
  subtitle: { fontSize: 12, color: '#888' },
  empty: { textAlign: 'center', marginTop: 40, color: '#888' },
});
