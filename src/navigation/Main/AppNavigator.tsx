import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  RootStackParamList,
  FoodStackParamList,
  MarketStackParamList,
} from '../../types/models/navigation.model';
import Login from '../../screens/Login/index';
import BottomTabNavigator from '../Bottom/BottomTabNavigator';
import { useAppSelector } from '../../store/store';
import Basket from '../../screens/Basket/index';
import FoodHome from '../../screens/Food';
import MarketHome from '../../screens/Market';

export type RootNavigationProp = NativeStackNavigationProp<RootStackParamList>;

const Stack = createNativeStackNavigator<RootStackParamList>();
const FoodStack = createNativeStackNavigator<FoodStackParamList>();
const MarketStack = createNativeStackNavigator<MarketStackParamList>();

function FoodStackNavigator() {
  return (
    <FoodStack.Navigator screenOptions={{ headerShown: false }}>
      <FoodStack.Screen name="FoodHome" component={FoodHome} />
    </FoodStack.Navigator>
  );
}

function MarketStackNavigator() {
  return (
    <MarketStack.Navigator screenOptions={{ headerShown: false }}>
      <MarketStack.Screen name="MarketHome" component={MarketHome} />
    </MarketStack.Navigator>
  );
}

export { FoodStackNavigator, MarketStackNavigator };

export default function AppNavigator() {
  const isAuthenticated = useAppSelector(state => state.auth.isAuthenticated);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!isAuthenticated ? (
        <Stack.Screen name="Login" component={Login} />
      ) : (
        <>
          <Stack.Screen name="MainTabs" component={BottomTabNavigator} />
          <Stack.Screen name="Basket" component={Basket} />
        </>
      )}
    </Stack.Navigator>
  );
}