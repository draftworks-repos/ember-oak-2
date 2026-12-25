import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';

interface OverlayContextValue {
  hasOpenOverlay: boolean;
  registerOverlay: (id: string, isOpen: boolean) => void;
}

const OverlayContext = createContext<OverlayContextValue>({
  hasOpenOverlay: false,
  registerOverlay: () => {},
});

export function OverlayProvider({ children }: { children: React.ReactNode }) {
  const [openIds, setOpenIds] = useState<string[]>([]);

  const registerOverlay = useCallback((id: string, isOpen: boolean) => {
    setOpenIds((prev) => {
      const exists = prev.includes(id);
      if (isOpen && !exists) return [...prev, id];
      if (!isOpen && exists) return prev.filter((item) => item !== id);
      return prev;
    });
  }, []);

  const value = useMemo(
    () => ({
      hasOpenOverlay: openIds.length > 0,
      registerOverlay,
    }),
    [openIds.length, registerOverlay]
  );

  return <OverlayContext.Provider value={value}>{children}</OverlayContext.Provider>;
}

export function useOverlay() {
  return useContext(OverlayContext);
}
