import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ListScreen from './src/screens/ListScreen';
import SavedScreen from './src/screens/SavedScreen';
import DetailScreen from './src/screens/DetailScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Liste ve Kaydedilenler alt sekmelerde.
function Tabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen
        name="Liste"
        component={ListScreen}
        options={{ tabBarIcon: () => <Text style={{ fontSize: 20 }}>🔫</Text> }}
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
      <Stack.Navigator>
        <Stack.Screen name="Sekmeler" component={Tabs} options={{ headerShown: false }} />
        <Stack.Screen name="Detay" component={DetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
