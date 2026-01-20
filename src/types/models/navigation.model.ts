import { NavigatorScreenParams, ParamListBase } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Login: undefined;
  MainTabs: NavigatorScreenParams<MainTabParamList>;
  Basket: { type: 'food' | 'market' } | undefined;
};

export type MainTabParamList = {
  Home: undefined;
  FoodStack: NavigatorScreenParams<FoodStackParamList>;
  MarketStack: NavigatorScreenParams<MarketStackParamList>;
  Profile: undefined;
};

export type FoodStackParamList = {
  FoodHome: undefined;
  Basket: { type: 'food' } | undefined;
};

export type MarketStackParamList = {
  MarketHome: undefined;
  Basket: { type: 'market' } | undefined;
};

export type ScreenNavigationProp<
  T extends ParamListBase,
  K extends keyof T = keyof T,
> = NativeStackNavigationProp<T, K>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList { }
  }
}
