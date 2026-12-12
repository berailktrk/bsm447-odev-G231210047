import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { fetchItems } from '../api';
import { PAGE_SIZE } from '../config';
import { matchesQuery } from '../search';
import { colors } from '../theme';
import CategoryChips from '../components/CategoryChips';
import PrimaryButton from '../components/PrimaryButton';
import WeaponRow from '../components/WeaponRow';

export default function ListScreen({ navigation }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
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

  // Aşağı çekince yeniler; hata olursa eldeki liste ekranda kalır.
  const refresh = async () => {
    setRefreshing(true);
    try {
      setItems(await fetchItems());
    } catch (e) {
      Alert.alert('Bağlantı yok', 'Liste yenilenemedi.');
    } finally {
      setRefreshing(false);
    }
  };

  // Kategoriler API'den gelen kayıtlardan çıkarılır.
  const categories = [...new Set(items.map((item) => item.shopData?.categoryText).filter(Boolean))];

  // Arama (büyük/küçük harfe duyarsız, bkz. search.js) ve kategori birlikte süzer.
  const filtered = items.filter(
    (item) =>
      matchesQuery(item.displayName, query) &&
      (category === null || item.shopData?.categoryText === category)
  );

  // Süzülmüş listenin yalnızca ilk visibleCount kaydı gösterilir.
  const visible = filtered.slice(0, visibleCount);
  const hasMore = filtered.length > visibleCount;

  // Arama değişince sayfalama başa döner.
  const onChangeQuery = (text) => {
    setQuery(text);
    setVisibleCount(PAGE_SIZE);
  };

  const onSelectCategory = (value) => {
    setCategory(value);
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
      <CategoryChips categories={categories} selected={category} onSelect={onSelectCategory} />
      <Text style={styles.count}>
        {visible.length} / {filtered.length} silah gösteriliyor
      </Text>
      <FlatList
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
            colors={[colors.primary]}
            progressBackgroundColor={colors.card}
            tintColor={colors.primary}
          />
        }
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
  count: { color: colors.muted, fontSize: 13, marginBottom: 8 },
  empty: { textAlign: 'center', marginTop: 40, color: colors.muted, fontSize: 16 },
});
