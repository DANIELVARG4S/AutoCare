import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import { Input } from '../../components/Input';
import type { RootStackParams } from '../../navigation/MainNavigator';
import type { Vehiculo } from './hooks/useVehicles';
import { getVehicle, updateVehicle } from './services/vehicleService';

type VehicleDetailNavigation = NativeStackNavigationProp<RootStackParams>;
type VehicleDetailRoute = RouteProp<RootStackParams, 'VehicleDetail'>;

type VehicleForm = {
  marca: string;
  modelo: string;
  anio: string;
  color: string;
  placa: string;
  kilometraje: string;
};

const emptyForm: VehicleForm = {
  marca: '',
  modelo: '',
  anio: '',
  color: '',
  placa: '',
  kilometraje: '',
};

export const VehicleDetailScreen = () => {
  const navigation = useNavigation<VehicleDetailNavigation>();
  const route = useRoute<VehicleDetailRoute>();
  const { vehicleId } = route.params;
  const [form, setForm] = useState<VehicleForm>(emptyForm);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [saving, setSaving] = useState(false);

  const loadVehicle = useCallback(async () => {
    setLoading(true);
    setLoadError(false);
    try {
      const vehicle = await getVehicle(vehicleId) as Vehiculo;
      setForm({
        marca: vehicle.marca ?? '',
        modelo: vehicle.modelo ?? '',
        anio: String(vehicle.anio ?? ''),
        color: vehicle.color ?? '',
        placa: vehicle.placa ?? '',
        kilometraje: String(vehicle.kilometraje ?? ''),
      });
    } catch {
      setLoadError(true);
    } finally {
      setLoading(false);
    }
  }, [vehicleId]);

  useEffect(() => {
    loadVehicle().catch(() => undefined);
  }, [loadVehicle]);

  const updateField = (field: keyof VehicleForm) => (value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async () => {
    const anio = Number(form.anio);
    const kilometraje = Number(form.kilometraje);

    if (!form.marca.trim() || !form.modelo.trim() || !form.color.trim() || !form.placa.trim()) {
      Alert.alert('Vehículo', 'Marca, modelo, color y placa son obligatorios.');
      return;
    }
    if (!Number.isInteger(anio) || anio < 1900) {
      Alert.alert('Vehículo', 'Ingresa un año válido.');
      return;
    }
    if (form.kilometraje.trim() === '' || !Number.isFinite(kilometraje) || kilometraje < 0) {
      Alert.alert('Vehículo', 'Ingresa un kilometraje válido.');
      return;
    }

    setSaving(true);
    try {
      await updateVehicle(vehicleId, {
        marca: form.marca.trim(),
        modelo: form.modelo.trim(),
        anio,
        color: form.color.trim(),
        placa: form.placa.trim(),
        kilometraje,
      });
      Alert.alert('Vehículo', 'Vehículo actualizado correctamente.', [
        { text: 'Aceptar', onPress: () => navigation.goBack() },
      ]);
    } catch (error: unknown) {
      const message = error instanceof Error
        ? error.message
        : 'No se pudo actualizar el vehículo.';
      Alert.alert('Vehículo', message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-[#EAF4F3]">
        <ActivityIndicator size="large" color="#17807E" />
      </View>
    );
  }

  if (loadError) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-[#EAF4F3] p-6">
        <Text className="mb-4 text-center text-base text-[#9B3E3E]">No se pudo cargar el vehículo.</Text>
        <Pressable
          className="rounded-[10px] bg-[#17807E] px-[22px] py-3 active:opacity-70"
          onPress={() => loadVehicle().catch(() => undefined)}
        >
          <Text className="text-sm font-bold text-white">Reintentar</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-[#EAF4F3]">
      <View pointerEvents="none" className="absolute inset-0 overflow-hidden">
        <View className="absolute -right-[90px] -top-[155px] h-[310px] w-[310px] rounded-full bg-[#CBE8E4]" />
        <View className="absolute -bottom-[75px] -left-[75px] h-[190px] w-[190px] rounded-full bg-[#D8EFEC]" />
      </View>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1"
      >
        <ScrollView className="px-6 py-6" keyboardShouldPersistTaps="handled">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Volver a mis vehículos"
            onPress={() => navigation.canGoBack() ? navigation.goBack() : navigation.navigate('Vehicles')}
            className="mb-6 self-start rounded-full bg-white px-4 py-2 shadow-md active:opacity-70"
          >
            <Text className="text-sm font-bold text-[#17807E]">Volver</Text>
          </Pressable>

          <Text className="text-[30px] font-extrabold text-[#102A2A]">Detalle del vehículo</Text>
          <Text className="mb-[22px] mt-1.5 text-sm text-[#6C7A7A]">Edita la información de tu vehículo.</Text>

          <Input label="Marca" value={form.marca} onChangeText={updateField('marca')} />
          <Input label="Modelo" value={form.modelo} onChangeText={updateField('modelo')} />
          <Input label="Año" value={form.anio} onChangeText={updateField('anio')} keyboardType="number-pad" />
          <Input label="Color" value={form.color} onChangeText={updateField('color')} />
          <Input label="Placa" value={form.placa} onChangeText={updateField('placa')} autoCapitalize="characters" />
          <Input label="Kilometraje" value={form.kilometraje} onChangeText={updateField('kilometraje')} keyboardType="decimal-pad" />

          <Pressable
            onPress={() => handleSubmit().catch(() => undefined)}
            disabled={saving}
            className="mt-3 items-center rounded-xl bg-[#17807E] p-4 active:opacity-70"
          >
            {saving
              ? <ActivityIndicator color="#FFFFFF" />
              : <Text className="text-[15px] font-bold text-white">Guardar cambios</Text>}
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
