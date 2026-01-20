import React from 'react';
import {
  View,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useDispatch } from 'react-redux';
import { login } from '../../store/Slices/Auth/authSlice';
import Toast from 'react-native-toast-message';
import Button from '../../components/Button';
import Text from '../../components/Text';
import { styles } from './style';

const schema = yup.object().shape({
  email: yup
    .string()
    .email('Geçerli bir email giriniz')
    .required('Email gereklidir'),
  password: yup
    .string()
    .min(6, 'Şifre en az 6 karakter olmalıdır')
    .required('Şifre gereklidir'),
});

export default function Login() {
  const dispatch = useDispatch();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = (data: { email: string; password: string }) => {
    dispatch(
      login({
        email: data.email,
        name: data.email.split('@')[0],
      }),
    );
    Toast.show({
      type: 'success',
      text1: 'Giriş başarılı, hoş geldiniz.',
      position: 'top',
      topOffset: 70,
    });
  };
  

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.content}>
        <Text text="Giriş Yap" style={styles.title} />

        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, onBlur, value } }) => (
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="E-posta"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                keyboardType="email-address"
                autoCapitalize="none"
              />
              {errors.email && (
                <Text text={errors.email.message || ''} style={styles.errorText} />
              )}
            </View>
          )}
        />

        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, onBlur, value } }) => (
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="Şifre"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                secureTextEntry
              />
              {errors.password && (
                <Text text={errors.password.message || ''} style={styles.errorText} />
              )}
            </View>
          )}
        />

        <Button
          title="Giriş Yap"
          onPress={handleSubmit(onSubmit)}
          backgroundColor="#4CAF50"
          style={styles.button}
        />
      </View>
    </KeyboardAvoidingView>
  );
}
