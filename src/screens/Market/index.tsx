import React, { useMemo, useState, useCallback } from 'react';
import {
  FlatList,
  View,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {
  MarketStackParamList,
  ScreenNavigationProp,
} from '../../types/models/navigation.model';
import { useDispatch } from 'react-redux';
import {
  addToCart,
  updateQuantity,
  removeFromCart,
} from '../../store/Slices/Cart/cartSlice';
import { useAppSelector } from '../../store/store';
import { ProductModel } from '../../types/models/product.model';
import { filterProducts } from '../../api/services/product.service';
import { useGetProductsQuery } from '../../store/Services/productsApi';
import Header from '../../components/Header';
import ProductCart from '../../components/Cart/ProductCart';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Text from '../../components/Text';
import Empty from '../../components/Empty';
import { styles } from './style';
import { colors } from '../../constants/Color/colors';

const PAGE_SIZE = 5;

export default function MarketHome() {
  const navigation = useNavigation<ScreenNavigationProp<MarketStackParamList>>();
  const dispatch = useDispatch();
  const cartItems = useAppSelector(state => state.cart?.market || []);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const [page, setPage] = useState(1);
  const [refreshing, setRefreshing] = useState(false);

  const { data, isLoading, isFetching, isError, refetch } = useGetProductsQuery(
    { limit: 100, skip: 0 },
  );

  const allProducts = useMemo<ProductModel[]>(() => {
    const products = data?.products ?? [];
    return filterProducts(products, 'market');
  }, [data]);

  const displayedProducts = useMemo(() => {
    return allProducts.slice(0, page * PAGE_SIZE);
  }, [allProducts, page]);

  const hasMore = displayedProducts.length < allProducts.length;

  const getCartQuantity = useCallback(
    (id: number) => {
      const cartItem = cartItems.find(item => item.id === id);
      return cartItem?.quantity || 0;
    },
    [cartItems],
  );

  const handleAddToCart = (item: ProductModel) => {
    dispatch(addToCart({ type: 'market', item: { ...item, quantity: 1 } }));
  };

  const handleIncrement = (item: ProductModel) => {
    const currentQty = getCartQuantity(item.id);
    dispatch(updateQuantity({ type: 'market', id: item.id, quantity: currentQty + 1 }));
  };

  const handleDecrement = (item: ProductModel) => {
    const currentQty = getCartQuantity(item.id);
    if (currentQty <= 1) {
      dispatch(removeFromCart({ type: 'market', id: item.id }));
    } else {
      dispatch(updateQuantity({ type: 'market', id: item.id, quantity: currentQty - 1 }));
    }
  };

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    setPage(1);
    await refetch();
    setRefreshing(false);
  }, [refetch]);

  const handleLoadMore = useCallback(() => {
    if (hasMore && !isLoading && !isFetching) {
      setPage(prev => prev + 1);
    }
  }, [hasMore, isLoading, isFetching]);

  const renderFooter = () => {
    if (isLoading || isFetching) {
      return (
        <View style={styles.footer}>
          <ActivityIndicator size="small" color={colors.secondary} />
        </View>
      );
    }
    if (!hasMore && displayedProducts.length > 0) {
      return (
        <View style={styles.footer}>
          <Icon name="check-circle" size={24} color={colors.secondary} />
          <Text text="Tüm ürünler yüklendi" style={styles.footerText} />
        </View>
      );
    }
    return null;
  };

  return (
    <View style={styles.container}>
      <Header
        title="Market"
        rightAction={{
          icon: 'shopping-cart',
          onPress: () => {
            (navigation as any).getParent()?.navigate('Basket', { type: 'market' });
          },
          count: cartCount,
        }}
      />

      <FlatList
        data={displayedProducts}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={[colors.secondary]}
            tintColor={colors.secondary}
          />
        }
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.000000005}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={
          <Empty isLoading={isLoading} isFetching={isFetching} isError={isError} />
        }
        renderItem={({ item }) => (
          <ProductCart
            name={item.title}
            price={item.price}
            image={{ uri: item.thumbnail }}
            description={item.description}
            onAddToCart={() => handleAddToCart(item)}
            onIncrement={() => handleIncrement(item)}
            onDecrement={() => handleDecrement(item)}
            quantity={getCartQuantity(item.id)}
            color={colors.secondary}
          />
        )}
      />
    </View>
  );
}
