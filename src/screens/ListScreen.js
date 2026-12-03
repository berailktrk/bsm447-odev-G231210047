import { useState } from 'react';
import { FlatList, Text, TextInput, TouchableOpacity, StyleSheet, View } from 'react-native';

// GEÇİCİ: Varyant belli olunca bu dizi API'den (fetch + useEffect) gelecek.
const DEMO = [
  { uuid: 'demo-1', displayName: 'Örnek Kayıt 1' },
  { uuid: 'demo-2', displayName: 'Örnek Kayıt 2' },
];

export default function ListScreen({ navigation }) {
  const [query, setQuery] = useState('');

  // Arama büyük/küçük harfe duyarsız.
  const filtered = DEMO.filter((item) =>
    item.displayName.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Ara..."
        value={query}
        onChangeText={setQuery}
      />
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.uuid}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.row}
            onPress={() => navigation.navigate('Detay', { item })}
          >
            <Text style={styles.title}>{item.displayName}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  search: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  row: { padding: 14, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: '#bbb' },
  title: { fontSize: 16 },
});
