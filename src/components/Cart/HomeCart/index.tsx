import React from 'react';
import { TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Text from '../../Text';
import { styles } from './style';

interface HomeCartProps {
  iconName: string;
  iconColor: string;
  title: string;
  description: string;
  onPress: () => void;
}

export default function HomeCart({
  iconName,
  iconColor,
  title,
  description,
  onPress,
}: HomeCartProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Icon name={iconName} size={40} color={iconColor} />
      <Text text={title} style={styles.cardTitle} />
      <Text text={description} style={styles.cardDescription} />
    </TouchableOpacity>
  );
}
