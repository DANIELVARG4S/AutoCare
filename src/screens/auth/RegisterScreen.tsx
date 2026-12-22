import React from 'react'
import { ActivityIndicator, SafeAreaView, Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Input } from '../../components/Input';
import { useRegisterForm } from '../../hooks/useRegisterForm';
import type { RootStackParams } from '../../navigation/MainNavigator';

type RegisterNavigation = NativeStackNavigationProp<RootStackParams>;

export const RegisterScreen = () => {
  const navigation = useNavigation<RegisterNavigation>();
  const { formData, handleChange, handleSubmit, loading, errorMessage } = useRegisterForm();
  return (
    <SafeAreaView className="flex-1 bg-[#F4F7F9]">
      <View className="flex-1 px-6 pt-5">
        <View className="mb-7 flex-row items-center justify-between">
          <Text className="text-sm font-bold tracking-[2px] text-[#17807E]">AUTOCARE</Text>
        </View>
        <View className="mb-7 flex-row items-center justify-between">
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="rounded-full bg-white px-4 py-2 shadow-md active:opacity-70"
          >
            <Text className="text-sm font-bold text-[#17807E]">Volver</Text>
          </TouchableOpacity>
        </View>
        <View className="mb-5">
          <Text className="text-3xl font-extrabold text-[#102A2A]">Crea tu cuenta</Text>
          <Text className="mt-2 text-sm text-[#6C7A7A]">Registra tus datos para comenzar.</Text>
        </View>

        <View className="flex-1 rounded-t-[28px] bg-white px-6 pb-8 pt-7">
          <Text className="mb-4 text-xl font-bold text-gray-800">Datos personales</Text>
          <Input
            label="Nombre"
            value={formData.name}
            onChangeText={handleChange('name')}
            placeholder="Ingresa tu nombre"
          />
          <Input
            label="Apellido paterno"
            value={formData.firstName}
            onChangeText={handleChange('firstName')}
            placeholder="Ingresa tu apellido paterno"
          />
          <Input
            label="Apellido materno"
            value={formData.lastName}
            onChangeText={handleChange('lastName')}
            placeholder="Ingresa tu apellido materno"
          />
          <Input
            label="Email"
            value={formData.email}
            onChangeText={handleChange('email')}
            placeholder="Ingresa tu correo"
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <Input
            label="Password"
            value={formData.password}
            onChangeText={handleChange('password')}
            placeholder="Ingresa tu contraseña"
            secureTextEntry
            className="mb-4"
          />
          <Input
            label="Confirm Password"
            value={formData.confirmPassword}
            onChangeText={handleChange('confirmPassword')}
            placeholder="Confirma tu contraseña"
            secureTextEntry
            className="mb-4"
          />
          <TouchableOpacity
            className="items-center rounded-xl bg-[#FACC15] py-4 active:opacity-80"
            onPress={() => handleSubmit().catch(() => undefined)}
            disabled={loading}
          >
            <Text
            className="text-base font-extrabold text-[#263238]"
            >
              {loading ? <ActivityIndicator color="#374151" /> : 'Register'}
            </Text>
          </TouchableOpacity>
          {errorMessage && (
            <Text className="mt-3 text-center text-red-600">{errorMessage}</Text>
          )}
        </View>
          <View className="mt-6 flex-row justify-center">
            <Text className="text-sm text-gray-500">¿Ya tienes una cuenta? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text className="text-sm font-bold text-[#17807E]">Inicia sesión</Text>
            </TouchableOpacity>
          </View>
      </View>
    </SafeAreaView>
  );
};
