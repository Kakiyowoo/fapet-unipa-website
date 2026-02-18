import { useState, useEffect, useCallback } from 'react';

export function useRouter() {
  const getPath = () => {
    const hash = window.location.hash.slice(1) || '/';
    return hash;
  };

  const [currentPath, setCurrentPath] = useState(getPath);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPath(getPath());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((path: string) => {
    window.location.hash = path;
  }, []);

  return { currentPath, navigate };
}
