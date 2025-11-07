import { useProgress } from '@react-three/drei';
import { useEffect, useMemo, useState } from 'react';

function useLoaded(delay: number = 200) {
  const { progress, loaded, total } = useProgress();

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (loaded === total && total > 0) {
      const timer = setTimeout(() => {
        setIsLoading(true);
      }, delay);

      return () => clearTimeout(timer);
    }
  }, [delay, loaded, total]);

  const values = useMemo(
    () => ({
      progress,
      isDone: loaded === total && isLoading,
    }),
    [isLoading, loaded, progress, total]
  );

  return values;
}

export default useLoaded;
