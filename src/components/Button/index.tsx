import React from 'react';
import { TouchableOpacity, Text, ViewStyle, TextStyle } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { styles } from './style';

interface ButtonProps {
  title: string;
  onPress: () => void;
  backgroundColor?: string;
  iconName?: string;
  iconSize?: number;
  iconColor?: string;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export default function Button({
  title,
  onPress,
  backgroundColor,
  iconName,
  iconSize = 24,
  iconColor = '#fff',
  style,
  textStyle,
}: ButtonProps) {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        backgroundColor && { backgroundColor },
        iconName && styles.buttonWithIcon,
        style,
      ]}
      onPress={onPress}
    >
      {iconName && (
        <Icon name={iconName} size={iconSize} color={iconColor} />
      )}
      <Text style={[styles.buttonText, iconName && styles.buttonTextWithIcon, textStyle]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}
