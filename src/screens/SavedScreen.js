import { useCallback, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getSaved } from '../storage';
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

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.uuid}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<Text style={styles.empty}>Henüz kayıt yok</Text>}
        renderItem={({ item }) => (
          <WeaponRow item={item} onPress={() => navigation.navigate('Detay', { item })} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 14, backgroundColor: colors.background },
  empty: { textAlign: 'center', marginTop: 40, color: colors.muted, fontSize: 16 },
});
