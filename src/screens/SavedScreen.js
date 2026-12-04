import { useCallback, useState } from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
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
            <Image source={{ uri: item.displayIcon }} style={styles.icon} />
            <Text style={styles.title}>{item.displayName}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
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
  empty: { textAlign: 'center', marginTop: 40, color: '#888' },
});
