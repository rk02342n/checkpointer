import { useEffect, useState } from "react";

export function useReviews() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true; // prevents state updates if component unmounts
    const fetchData = async () => {
        try {
            setLoading(true);
            const response = await fetch(`http://localhost:8000/api/reviews`);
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
