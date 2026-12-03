import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'kaydedilenler';

// Kaydedilen kayıtların tamamını diziyle döndürür (yoksa boş dizi).
export async function getSaved() {
  const raw = await AsyncStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : [];
}

async function writeSaved(list) {
  await AsyncStorage.setItem(KEY, JSON.stringify(list));
}

export async function isSaved(uuid) {
  const list = await getSaved();
  return list.some((item) => item.uuid === uuid);
}

export async function saveItem(item) {
  const list = await getSaved();
  if (list.some((x) => x.uuid === item.uuid)) return list;
  const next = [...list, item];
  await writeSaved(next);
  return next;
}

export async function removeItem(uuid) {
  const list = await getSaved();
  const next = list.filter((x) => x.uuid !== uuid);
  await writeSaved(next);
  return next;
}
