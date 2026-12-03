import { useEffect, useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { isSaved, removeItem, saveItem } from '../storage';

export default function DetailScreen({ route }) {
  // Kayıt, navigasyon parametresiyle gelir (global değişken yok).
  const { item } = route.params;
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    isSaved(item.uuid).then(setSaved);
  }, [item.uuid]);

  const toggle = async () => {
    if (saved) {
      await removeItem(item.uuid);
      setSaved(false);
    } else {
      await saveItem(item);
      setSaved(true);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{item.displayName}</Text>
      <Button title={saved ? 'Kaydedilenlerden çıkar' : 'Kaydet'} onPress={toggle} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 16 },
  title: { fontSize: 22, fontWeight: 'bold' },
});
