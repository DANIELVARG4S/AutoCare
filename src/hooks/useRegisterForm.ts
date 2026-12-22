
import { useState } from "react";
import { Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import axios from "axios";
import client from "../api/client";
import type { RootStackParams } from "../navigation/MainNavigator";

export interface RegisterFormState {
  name: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

type RegisterNavigation = NativeStackNavigationProp<RootStackParams>;

const defaultRegisterState: RegisterFormState = {
  name: "",
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  confirmPassword: "",
};

export const useRegisterForm = (
  initialState: RegisterFormState = defaultRegisterState,
) => {
  const [formData, setFormData] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const navigation = useNavigation<RegisterNavigation>();

  const handleChange = (name: keyof RegisterFormState) => (value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrorMessage(null);
  };

  const handleSubmit = async () => {
    if (formData.password !== formData.confirmPassword) {
      setErrorMessage("Las contraseñas no coinciden.");
      return;
    }

    if (!formData.email.trim() || !formData.password) {
      setErrorMessage("Ingresa un email y una contraseña.");
      return;
    }

    setLoading(true);
    setErrorMessage(null);
    try {
      await client.post("/auth/register", {
        nombre: formData.name,
        apellido_paterno: formData.firstName,
        apellido_materno: formData.lastName,
        email: formData.email.trim(),
        password: formData.password,
      });
      
      setFormData(initialState);
      Alert.alert("Registro", "Usuario registrado con éxito.", [
        { text: "Continuar", onPress: () => navigation.replace("Login") },
      ]);
    } catch (error: unknown) {
      const message = axios.isAxiosError(error)
        ? error.response?.data?.message ?? "Error al registrar."
        : error instanceof Error
          ? error.message
          : "Error al registrar.";
      setErrorMessage(message);
      Alert.alert("Registro", message);
    } finally {
      setLoading(false);
    }
  };

  return { formData, handleChange, handleSubmit, loading, errorMessage };
};