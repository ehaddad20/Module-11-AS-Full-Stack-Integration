import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

export function useApi<T>(endpoint: string) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { token } = useAuth();

  useEffect(() => {
    async function fetchData() {
      try {
        const headers: Record<string, string> = {};

        // send the token so the API knows who is asking
        if (token) {
          headers["Authorization"] = `Bearer ${token}`;
        }

        const response = await fetch(
          `${import.meta.env.VITE_DATA_URL}${endpoint}`,
          { headers }
        );

        if (!response.ok) {
          throw new Error("Bad response");
        }

        const result = await response.json();

        // some APIs wrap the list in a "data" field, others send the array directly
        setData(Array.isArray(result) ? result : result.data);
      } catch {
        setError("Unable to load data.");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [endpoint, token]);

  return { data, loading, error };
}
