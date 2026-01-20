import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import {
  MainTabParamList,
  ScreenNavigationProp,
} from '../../types/models/navigation.model';
import Text from '../../components/Text';
import HomeCart from '../../components/Cart/HomeCart';
import { styles } from './style';
import { colors } from '../../constants/Color/colors';

export default function Home() {
  const navigation = useNavigation<ScreenNavigationProp<MainTabParamList>>();

  return (
    <SafeAreaView style={styles.container}>
      <Text text="Ana Sayfa" style={styles.title} />
      <Text text="Hoş geldiniz!" style={styles.subtitle} />

      <HomeCart
        iconName="restaurant"
        iconColor={colors.tertiary}
        title="Yemek"
        description="Lezzetli yemekler için tıklayın"
        onPress={() => navigation.navigate('FoodStack', { screen: 'FoodHome' })}
      />

      <HomeCart
        iconName="shopping-cart"
        iconColor={colors.secondary}
        title="Market"
        description="Alışveriş için tıklayın"
        onPress={() => navigation.navigate('MarketStack', { screen: 'MarketHome' })}
      />
    </SafeAreaView>
  );
}
