import React from 'react';
import { View } from 'react-native';
import { useDispatch } from 'react-redux';
import { logout } from '../../store/Slices/Auth/authSlice';
import { useAppSelector } from '../../store/store';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Header from '../../components/Header';
import Button from '../../components/Button';
import Text from '../../components/Text';
import { styles } from './style';

export default function Profile() {
  const dispatch = useDispatch();
  const user = useAppSelector(state => state.auth?.user);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <>
      <Header title="Profil" />
      <View style={styles.content}>
        <View style={styles.profileHeader}>
          <Icon name="account-circle" size={80} color="#4CAF50" />
          <Text text={user?.name || 'Kullanıcı'} style={styles.name} />
          <Text text={user?.email || ''} style={styles.email} />
        </View>

        <Button
          title="Çıkış Yap"
          onPress={handleLogout}
          backgroundColor="#d32f2f"
          iconName="logout"
          style={styles.logoutButton}
        />
      </View>
    </>
  );
}
