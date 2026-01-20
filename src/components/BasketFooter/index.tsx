import React from 'react';
import { View } from 'react-native';
import Button from '../Button';
import Text from '../Text';
import { styles } from './style';

interface BasketFooterProps {
  totalPrice: number;
  color: string;
  onCheckout: () => void;
}

export default function BasketFooter({
  totalPrice,
  color,
  onCheckout,
}: BasketFooterProps) {
  return (
    <View style={styles.footer}>
      <View style={styles.totalContainer}>
        <Text text="Toplam:" style={styles.totalLabel} />
        <Text text={`${totalPrice.toFixed(2)} ₺`} style={[styles.totalPrice, { color }]} />
      </View>
      <Button
        title="Siparişi Tamamla"
        onPress={onCheckout}
        backgroundColor={color}
        style={styles.checkoutButton}
      />
    </View>
  );
}
