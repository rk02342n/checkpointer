import { useEffect, useState } from "react";

export function useUser() {
  const [data, setData] = useState();
  const [loading, setLoading] = useState(false);
  const [error, setError]= useState();

  useEffect(() => {
    let isMounted = true; // prevents state updates if component unmounts
    const fetchData = async () => {
        try {
            setLoading(true);
            const response = await fetch(`http://localhost:8000/api/user`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const result = await response.json();
            if (isMounted) setData(result);
        } catch (err) {
            if (isMounted) setError(err.message);
          } finally {
            if (isMounted) setLoading(false);
          }
      };

    fetchData();
    return () => {
      isMounted = false; // cleanup
    };
  }, []);

  return data;
}
