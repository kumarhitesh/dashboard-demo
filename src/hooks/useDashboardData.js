import { useEffect, useState } from 'react';

export function useDashboardData() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let ignoreResponse = false;

    async function loadDashboardData() {
      try {
        setIsLoading(true);
        setError(null);

        const response = await fetch('/api/mockData.json');

        if (!response.ok) {
          throw new Error(`Failed to load dashboard data: ${response.status}`);
        }

        const dashboardData = await response.json();

        if (!ignoreResponse) {
          setData(dashboardData);
        }
      } catch (loadError) {
        if (!ignoreResponse) {
          setError(loadError);
        }
      } finally {
        if (!ignoreResponse) {
          setIsLoading(false);
        }
      }
    }

    loadDashboardData();

    return () => {
      ignoreResponse = true;
    };
  }, []);

  return { data, error, isLoading };
}
