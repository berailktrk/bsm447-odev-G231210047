import { Text } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ListScreen from './src/screens/ListScreen';
import SavedScreen from './src/screens/SavedScreen';
import DetailScreen from './src/screens/DetailScreen';
import { colors } from './src/theme';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Üst başlık: koyu zemin, beyaz yazı.
const headerOptions = {
  headerStyle: { backgroundColor: colors.header },
  headerTintColor: colors.text,
  headerTitleStyle: { fontWeight: '800', letterSpacing: 1 },
};

// Liste ve Kaydedilenler alt sekmelerde.
function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        ...headerOptions,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: { backgroundColor: colors.header, borderTopColor: colors.border },
      }}
    >
      <Tab.Screen
        name="Liste"
        component={ListScreen}
        options={{ tabBarIcon: () => <Text style={{ fontSize: 20 }}>🎯</Text> }}
      />
      <Tab.Screen
        name="Kaydedilenler"
        component={SavedScreen}
        options={{ tabBarIcon: () => <Text style={{ fontSize: 20 }}>⭐</Text> }}
      />
    </Tab.Navigator>
  );
}

// Detay, Stack ile sekmelerin üstünde açılır.
export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator
        screenOptions={{ ...headerOptions, contentStyle: { backgroundColor: colors.background } }}
      >
        <Stack.Screen name="Sekmeler" component={Tabs} options={{ headerShown: false }} />
        <Stack.Screen name="Detay" component={DetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
