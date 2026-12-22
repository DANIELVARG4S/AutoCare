import client from './client';

export interface Vehicle {
  id: number;
  marca: string;
  modelo: string;
  anio: number;
  color: string;
  placa: string;
  kilometraje: number | string;
}

export interface CreateVehiclePayload {
  usuario_id: number;
  marca: string;
  modelo: string;
  anio: number;
  color: string;
  placa: string;
  kilometraje: number;
}

export interface UpdateVehiclePayload {
  marca: string;
  modelo: string;
  anio: number;
  color: string;
  placa: string;
  kilometraje: number;
}

export const getVehicle = async (id: number): Promise<Vehicle> => {
  const response = await client.get<Vehicle>(`/vehicles/${id}`);
  return response.data;
};

export const createVehicle = async (
  payload: CreateVehiclePayload,
): Promise<Vehicle> => {
  const response = await client.post<Vehicle>('/vehicles', payload);
  return response.data;
};

export const updateVehicle = async (
  id: number,
  payload: UpdateVehiclePayload,
): Promise<Vehicle> => {
  const response = await client.put<Vehicle>(`/vehicles/${id}`, payload);
  return response.data;
};
