import { useCallback, useEffect, useState } from "react";

function useResource(api) {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setIsLoading(true);
    setError("");

    try {
      const result = await api.getAll();
      setData(Array.isArray(result) ? result : []);
    } catch (loadError) {
      setError(loadError.message);
    } finally {
      setIsLoading(false);
    }
  }, [api]);

  useEffect(() => {
    load();
  }, [load]);

  return { data, error, isLoading, load, setData };
}

export default useResource;
