import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

const PLUS_STORAGE_KEY = 'hexboard_plus_status_v1';
const VALID_CODES = new Set(['VALEN-PLUS', 'AEGIS-PLUS', 'HEXBOARD-PLUS', 'PRO-2026', 'TFT-PLUS']);

interface PlusContextValue {
  isPlus: boolean;
  modalOpen: boolean;
  modalReason: string | null;
  openUpgradeModal: (reason?: string) => void;
  closeUpgradeModal: () => void;
  activateDemoPlus: () => void;
  deactivatePlus: () => void;
  redeemCode: (code: string) => { ok: boolean; message: string };
}

const PlusContext = createContext<PlusContextValue | null>(null);

export const PlusProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isPlus, setIsPlus] = useState<boolean>(() => {
    try {
      return localStorage.getItem(PLUS_STORAGE_KEY) === 'active';
    } catch {
      return false;
    }
  });
  const [modalOpen, setModalOpen] = useState(false);
  const [modalReason, setModalReason] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(PLUS_STORAGE_KEY, isPlus ? 'active' : 'free');
    } catch {
      // Ignore storage errors
    }
  }, [isPlus]);

  const openUpgradeModal = useCallback((reason?: string) => {
    setModalReason(reason ?? null);
    setModalOpen(true);
  }, []);

  const closeUpgradeModal = useCallback(() => {
    setModalOpen(false);
    setModalReason(null);
  }, []);

  const activateDemoPlus = useCallback(() => {
    setIsPlus(true);
    setModalOpen(false);
    setModalReason(null);
  }, []);

  const deactivatePlus = useCallback(() => {
    setIsPlus(false);
  }, []);

  const redeemCode = useCallback((code: string) => {
    const normalized = code.trim().toUpperCase();
    if (VALID_CODES.has(normalized)) {
      setIsPlus(true);
      setModalOpen(false);
      setModalReason(null);
      return { ok: true, message: 'Valen Plus berhasil diaktifkan!' };
    }
    return {
      ok: false,
      message: 'Kode tidak valid. Gunakan kode demo VALEN-PLUS untuk mencoba fitur Plus.',
    };
  }, []);

  return (
    <PlusContext.Provider
      value={{
        isPlus,
        modalOpen,
        modalReason,
        openUpgradeModal,
        closeUpgradeModal,
        activateDemoPlus,
        deactivatePlus,
        redeemCode,
      }}
    >
      {children}
    </PlusContext.Provider>
  );
};

export function usePlus(): PlusContextValue {
  const ctx = useContext(PlusContext);
  if (!ctx) {
    throw new Error('usePlus must be used inside PlusProvider');
  }
  return ctx;
}
