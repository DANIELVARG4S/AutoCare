import { useState } from "react";
import { Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import client from "../api/client";
import { saveAuthToken } from "../utils/token-storage";
import type { RootStackParams } from "../navigation/MainNavigator";

export interface LoginFormState {
  email: string;
  password: string;
}

interface LoginResponse {
  token?: string;
  access_token?: string;
}

type LoginNavigation = NativeStackNavigationProp<RootStackParams>;

export const useLoginForm = (
  initialState: LoginFormState = { email: "", password: "" },
) => {
  const [formData, setFormData] = useState<LoginFormState>(initialState);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const navigation = useNavigation<LoginNavigation>();

  const handleChange = (name: keyof LoginFormState) => (value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrorMessage(null);
  };

  const handleSubmit = async () => {
    const email = formData.email.trim();

    if (!email || !formData.password) {
      setErrorMessage("Ingresa tu email y contraseña.");
      return;
    }

    setLoading(true);
    setErrorMessage(null);

    try {
      const response = await client.post<LoginResponse>("/auth/login", {
        email,
        password: formData.password,
      });

      const token = response.data.token ?? response.data.access_token;

      if (!token) {
        throw new Error("La respuesta del servidor no contiene un token.");
      }

      await saveAuthToken(token);
      setFormData(initialState);
      navigation.replace("Dashboard");
    } catch (error: unknown) {
      const message = error instanceof Error
        ? error.message
        : "No se pudo iniciar sesión.";

      setErrorMessage(message);
      Alert.alert("Inicio de sesión", message);
    } finally {
      setLoading(false);
    }
  };

  return { formData, handleChange, handleSubmit, loading, errorMessage };
};