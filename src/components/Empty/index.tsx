import React from 'react';
import Text from '../Text';
import { styles } from './style';

interface EmptyProps {
  isLoading?: boolean;
  isFetching?: boolean;
  isError?: boolean;
}

export default function Empty({
  isLoading = false,
  isFetching = false,
  isError = false,
}: EmptyProps) {
  const getMessage = () => {
    if (isLoading || isFetching) {
      return 'Yükleniyor...';
    }
    if (isError) {
      return 'Ürünler yüklenemedi';
    }
    return 'Ürün bulunamadı';
  };

  return <Text text={getMessage()} style={styles.emptyText} />;
}
