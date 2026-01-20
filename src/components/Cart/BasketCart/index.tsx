import React from 'react';
import { View, TouchableOpacity, Image } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Text from '../../Text';
import { styles } from './style';

interface BasketCartProps {
  name: string;
  price: number;
  image: any;
  quantity: number;
  onQuantityChange: (quantity: number) => void;
  onRemove: () => void;
  priceColor?: string;
}

export default function BasketCart({
  name,
  price,
  image,
  quantity,
  onQuantityChange,
  onRemove,
  priceColor 
}: BasketCartProps) {
  return (
    <View style={styles.card}>
      <View style={styles.imageContainer}>

      <Image source={image} style={styles.image} />
      </View>
      <View style={styles.cardContent}>
        <Text text={name} style={styles.cardTitle} />
        <Text text={`${price.toFixed(2)} ₺`} style={[styles.price, { color: priceColor }]} />
        <View style={styles.quantityContainer}>
          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() => onQuantityChange(quantity - 1)}
          >
            <Icon name="remove" size={20} color="#333" />
          </TouchableOpacity>
          <Text text={quantity.toString()} style={styles.quantity} />
          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() => onQuantityChange(quantity + 1)}
          >
            <Icon name="add" size={20} color="#333" />
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.removeButton} onPress={onRemove}>
          <Icon name="delete" size={20} color="#d32f2f" />
          <Text text="Kaldır" style={styles.removeButtonText} />
        </TouchableOpacity>
      </View>
    </View>
  );
}
