import { useCallback, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getSaved, removeItem } from '../storage';
import { colors } from '../theme';
import WeaponRow from '../components/WeaponRow';

export default function SavedScreen({ navigation }) {
  const [items, setItems] = useState([]);

  // Sekmeye her dönüldüğünde kayıtları AsyncStorage'dan yeniden oku.
  useFocusEffect(
    useCallback(() => {
      getSaved().then(setItems);
    }, [])
  );

  // Yanlışlıkla silmeyi önlemek için önce onay istenir.
  const confirmRemove = (item) => {
    Alert.alert('Kayıttan çıkar', `${item.displayName} kaydedilenlerden çıkarılsın mı?`, [
      { text: 'Vazgeç', style: 'cancel' },
      {
        text: 'Çıkar',
        style: 'destructive',
        onPress: async () => setItems(await removeItem(item.uuid)),
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.uuid}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          items.length > 0 ? (
            <Text style={styles.count}>{items.length} silah kayıtlı</Text>
          ) : null
        }
        ListEmptyComponent={<Text style={styles.empty}>Henüz kayıt yok</Text>}
        renderItem={({ item }) => (
          <WeaponRow
            item={item}
            onPress={() => navigation.navigate('Detay', { item })}
            onRemove={() => confirmRemove(item)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 14, backgroundColor: colors.background },
  count: { color: colors.muted, fontSize: 13, marginBottom: 8 },
  empty: { textAlign: 'center', marginTop: 40, color: colors.muted, fontSize: 16 },
});
