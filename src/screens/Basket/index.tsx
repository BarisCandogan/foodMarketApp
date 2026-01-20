import React from 'react';
import { View, FlatList } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Toast from 'react-native-toast-message';
import {
  removeFromCart,
  updateQuantity,
  clearCart,
  CartType,
} from '../../store/Slices/Cart/cartSlice';
import { useAppSelector } from '../../store/store';
import { colors } from '../../constants/Color/colors';
import Header from '../../components/Header';
import BasketCart from '../../components/Cart/BasketCart';
import BasketFooter from '../../components/BasketFooter';
import Text from '../../components/Text';
import { styles } from './style';

type RouteParams = {
  type: CartType;
};

export default function Basket() {
  const navigation = useNavigation();
  const route = useRoute();
  const dispatch = useDispatch();
  const params = (route.params as RouteParams) || { type: 'food' };
  const cartType = params.type;
  const isFood = cartType === 'food';
  const color = isFood ? colors.tertiary : colors.secondary;

  const items = useAppSelector(state => state.cart?.[cartType] || []);

  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const handleRemove = (id: number) => {
    dispatch(removeFromCart({ type: cartType, id }));
  };

  const handleQuantityChange = (id: number, quantity: number) => {
    if (quantity <= 0) {
      handleRemove(id);
    } else {
      dispatch(updateQuantity({ type: cartType, id, quantity }));
    }
  };

  const handleCheckout = () => {
    dispatch(clearCart(cartType));
    navigation.navigate('MainTabs', { screen: 'Home' });
    Toast.show({
      type: 'success',
      text1: 'Sipariş tamamlandı',
      position: 'top',
      topOffset: 70,

    });
  };

  return (
    <View style={styles.container}>
      <Header title="Sepetim" onBackPress={() => navigation.goBack()} />

      <FlatList
        data={items}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.content}
        style={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Icon name="shopping-cart" size={80} color={colors.lightGray} />
            <Text text="Sepetiniz boş" style={styles.emptyText} />
          </View>
        }
        renderItem={({ item }) => (
          <BasketCart
            name={item.title}
            price={item.price}
            image={{ uri: item.thumbnail }}
            quantity={item.quantity}
            onQuantityChange={quantity =>
              handleQuantityChange(item.id, quantity)
            }
            onRemove={() => handleRemove(item.id)}
            priceColor={color}
          />
        )}
      />

      {items.length > 0 && (
        <BasketFooter
          totalPrice={totalPrice}
          color={color}
          onCheckout={handleCheckout}
        />
      )}
    </View>
  );
}
