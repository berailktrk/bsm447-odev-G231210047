import { useCallback, useState } from 'react';
import { FlatList, Text, TouchableOpacity, StyleSheet, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getSaved } from '../storage';

export default function SavedScreen({ navigation }) {
  const [items, setItems] = useState([]);

  // Sekmeye her dönüldüğünde kayıtları AsyncStorage'dan yeniden oku.
  useFocusEffect(
    useCallback(() => {
      getSaved().then(setItems);
    }, [])
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.uuid}
        ListEmptyComponent={<Text style={styles.empty}>Henüz kayıt yok</Text>}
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
  row: { padding: 14, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: '#bbb' },
  title: { fontSize: 16 },
  empty: { textAlign: 'center', marginTop: 40, color: '#888' },
});
