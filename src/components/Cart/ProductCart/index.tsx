import React from 'react';
import { View, TouchableOpacity, Image } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Text from '../../Text';
import { styles } from './style';

interface ProductCartProps {
  name: string;
  price: number;
  image: any;
  description: string;
  onAddToCart: () => void;
  onIncrement?: () => void;
  onDecrement?: () => void;
  quantity?: number;
  color?: string;
}

export default function ProductCart({
  name,
  price,
  image,
  description,
  onAddToCart,
  onIncrement,
  onDecrement,
  quantity = 0,
  color,
}: ProductCartProps) {
  const isInCart = quantity > 0;

  return (
    <View style={styles.card}>
      <Image source={image} style={styles.image} />
      <View style={styles.cardContent}>
        <Text text={name} style={styles.cardTitle} />
        <Text text={description} style={styles.cardDescription} />
        <View style={styles.cardFooter}>
          <Text text={`${price.toFixed(2)} ₺`} style={[styles.price, { color: color }]} />
          {isInCart ? (
            <View style={[styles.quantityContainer, { borderColor: color }]}>
              <TouchableOpacity
                style={[styles.quantityButton, { backgroundColor: color }]}
                onPress={onDecrement}
              >
                <Icon name="remove" size={20} color="#fff" />
              </TouchableOpacity>
              <Text text={quantity.toString()} style={[styles.quantityText, { color }]} />
              <TouchableOpacity
                style={[styles.quantityButton, { backgroundColor: color }]}
                onPress={onIncrement}
              >
                <Icon name="add" size={20} color="#fff" />
              </TouchableOpacity>
            </View>
          ) : (
          <TouchableOpacity
            style={[styles.addButton, { backgroundColor: color }]}
            onPress={onAddToCart}
          >
            <Icon name="add" size={20} color="#fff" />
            <Text text="Sepete Ekle" style={styles.addButtonText} />
          </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
}
