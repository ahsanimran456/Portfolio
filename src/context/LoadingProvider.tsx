import {
  createContext,
  PropsWithChildren,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Loading from "../components/Loading";

interface LoadingType {
  isLoading: boolean;
  setIsLoading: (state: boolean) => void;
  setLoading: (percent: number) => void;
}

export const LoadingContext = createContext<LoadingType | null>(null);

export const LoadingProvider = ({ children }: PropsWithChildren) => {
  const [isLoading, setIsLoading] = useState(() => {
    if (window.innerWidth <= 1024) return false;
    return true;
  });
  const [loading, setLoading] = useState(0);
  const startedFX = useRef(false);

  const startSite = () => {
    if (startedFX.current) return;
    startedFX.current = true;
    setIsLoading(false);
    setLoading(100);
    import("../components/utils/initialFX").then((module) => {
      module.initialFX?.();
    });
  };

  const value = {
    isLoading,
    setIsLoading: (state: boolean) => {
      if (!state) {
        startedFX.current = true;
      }
      setIsLoading(state);
    },
    setLoading,
  };

  useEffect(() => {
    if (window.innerWidth <= 1024) {
      window.setTimeout(startSite, 50);
      return;
    }

    const failsafe = window.setTimeout(startSite, 5000);
    return () => window.clearTimeout(failsafe);
  }, []);

  return (
    <LoadingContext.Provider value={value as LoadingType}>
      {isLoading && <Loading percent={loading} />}
      <main className="main-body">{children}</main>
    </LoadingContext.Provider>
  );
};

export const useLoading = () => {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error("useLoading must be used within a LoadingProvider");
  }
  return context;
};
