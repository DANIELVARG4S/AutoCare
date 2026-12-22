import React from 'react';
import { Pressable, Text, View } from 'react-native';
import type { Vehiculo } from './hooks/useVehicles';

type VehicleFormProps = {
    vehiculos: Vehiculo[];
    onEdit: (vehiculo: Vehiculo) => void;
};

export const VehicleFormScreen = ({ vehiculos, onEdit }: VehicleFormProps) => {
  return (
        <View className="gap-3">
            {vehiculos.map((vehiculo) => (
                <View key={vehiculo.id} className="rounded-xl bg-white p-4 shadow-md">
                    <View className="flex-row items-start justify-between">
                        <View className="flex-1">
                            <Text className="text-lg font-bold text-[#102A2A]">
                                {vehiculo.marca} {vehiculo.modelo}
                            </Text>
                            <Text className="mt-1 text-sm text-[#6C7A7A]">
                                {vehiculo.anio} · {vehiculo.color || 'Color no indicado'}
                            </Text>
    </View>
                        <View className="rounded-md bg-[#D9EFEC] px-3 py-1">
                            <Text className="font-bold uppercase text-[#17807E]">{vehiculo.placa}</Text>
                        </View>
                    </View>
                    <Text className="mt-4 text-sm text-[#416261]">
                        Kilometraje: {vehiculo.kilometraje || 0} km
                    </Text>
                    <Pressable
                        accessibilityRole="button"
                        onPress={() => onEdit(vehiculo)}
                        className="mt-4 items-center rounded-lg bg-[#17807E] py-3 active:opacity-70"
                    >
                        <Text className="font-bold text-white">Editar vehículo</Text>
                    </Pressable>
                </View>
            ))}
        </View>
    );
};
