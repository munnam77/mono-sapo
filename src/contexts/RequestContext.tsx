'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

interface DraftItem {
  category: string;
  subcategory: string;
  brand: string;
  itemName: string;
  condition: string;
  quantity: number;
  description: string;
}

interface RequestDraft {
  items: DraftItem[];
  shippingMethod: string;
  step: number;
}

interface RequestContextType {
  draft: RequestDraft;
  updateDraft: (updates: Partial<RequestDraft>) => void;
  addItem: (item: DraftItem) => void;
  removeItem: (index: number) => void;
  resetDraft: () => void;
  hasDraft: boolean;
}

const initialDraft: RequestDraft = {
  items: [],
  shippingMethod: '',
  step: 0,
};

const RequestContext = createContext<RequestContextType>({
  draft: initialDraft,
  updateDraft: () => {},
  addItem: () => {},
  removeItem: () => {},
  resetDraft: () => {},
  hasDraft: false,
});

export function RequestProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<RequestDraft>(initialDraft);

  const updateDraft = (updates: Partial<RequestDraft>) => {
    setDraft((prev) => ({ ...prev, ...updates }));
  };

  const addItem = (item: DraftItem) => {
    setDraft((prev) => ({ ...prev, items: [...prev.items, item] }));
  };

  const removeItem = (index: number) => {
    setDraft((prev) => ({ ...prev, items: prev.items.filter((_, i) => i !== index) }));
  };

  const resetDraft = () => {
    setDraft(initialDraft);
  };

  return (
    <RequestContext.Provider value={{ draft, updateDraft, addItem, removeItem, resetDraft, hasDraft: draft.items.length > 0 }}>
      {children}
    </RequestContext.Provider>
  );
}

export function useRequestDraft() {
  return useContext(RequestContext);
}
