import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MainTabParamList } from '../../types/models/navigation.model';
import Home from '../../screens/Home/index';
import Profile from '../../screens/Profile/index';
import { FoodStackNavigator, MarketStackNavigator } from '../Main/AppNavigator';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useAppSelector } from '../../store/store';
import { Alert } from 'react-native';
import { colors } from '../../constants/Color/colors';

const Tab = createBottomTabNavigator<MainTabParamList>();

export default function BottomTabNavigator() {
  const isAuthenticated = useAppSelector(state => state.auth?.isAuthenticated);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color }) => {
          let iconName: string;

          if (route.name === 'Home') {
            iconName = 'home';
          } else if (route.name === 'FoodStack') {
            iconName = 'restaurant';
          } else if (route.name === 'MarketStack') {
            iconName = 'shopping-cart';
          } else if (route.name === 'Profile') {
            iconName = 'person';
          } else {
            iconName = 'help';
          }

          return <Icon name={iconName} size={20} color={color} />;
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.gray,
        headerShown: false,
        tabBarStyle: {
          height: 80,
          paddingBottom: 5,
          paddingTop: 5,
        },
        tabBarLabelStyle: {
          marginTop: 2,
        },
        tabBarItemStyle: {
          paddingVertical: 0,
        },
      })}
      screenListeners={({ navigation, route }) => ({
        tabPress: e => {
          if (
            (route.name === 'FoodStack' || route.name === 'MarketStack') &&
            !isAuthenticated
          ) {
            e.preventDefault();
            Alert.alert(
              'Giriş Gerekli',
              'Bu özelliği kullanmak için lütfen giriş yapın.',
            );
          }
        },
      })}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen
        name="FoodStack"
        component={FoodStackNavigator}
        options={{ title: 'Yemek' }}
      />
      <Tab.Screen
        name="MarketStack"
        component={MarketStackNavigator}
        options={{ title: 'Market' }}
      />
      <Tab.Screen name="Profile" component={Profile} />
    </Tab.Navigator>
  );
}
