import { useCallback, useEffect, useState } from "react";
import client from "../api/client";

export interface User {
  id: number;
  nombre: string;
  apellido_paterno: string;
  apellido_materno?: string;
  email: string;
  telefono?: string;
  rol_id: number;
}

export const useCurrentUser = () => {
  const [data, setData] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<unknown>(null);

  const fetchCurrentUser = useCallback(async () => {
    try {
      setLoading(true);
      const response = await client.get<User>("/auth/me");
      setData(response.data);
      setError(null);
    } catch (err: unknown) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCurrentUser().catch(() => undefined);
  }, [fetchCurrentUser]);

  return { data, loading, error, refresh: fetchCurrentUser };
};
