import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Text from '../Text';
import { styles } from './style';

interface HeaderProps {
  title: string;
  onBackPress?: () => void;
  rightAction?: {
    icon: string;
    onPress: () => void;
    count?: number;
  };
}

export default function Header({
  title,
  onBackPress,
  rightAction,
}: HeaderProps) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        {onBackPress ? (
          <TouchableOpacity onPress={onBackPress}>
            <Icon name="arrow-back" size={24} color="#333" />
          </TouchableOpacity>
        ) : (
          <View style={styles.placeholder} />
        )}
        <Text text={title} style={styles.headerTitle} />
        {rightAction ? (
          <TouchableOpacity
            onPress={rightAction.onPress}
            style={styles.rightActionContainer}
          >
            <Icon name={rightAction.icon} size={24} color="#333" />
            {rightAction.count !== undefined && rightAction.count > 0 && (
              <View style={styles.badge}>
                <Text text={rightAction.count.toString()} style={styles.badgeText} />
              </View>
            )}
          </TouchableOpacity>
        ) : (
          <View style={styles.placeholder} />
        )}
      </View>
    </SafeAreaView>
  );
}
