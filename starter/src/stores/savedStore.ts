// src/stores/savedStore.ts
// Store Zustand para gestionar glampings guardados/favoritos.

import { create } from 'zustand';
import type { Item } from '../types';

// ============================================
// INTERFACE DEL STORE
// ============================================

interface SavedStore {
  // Lista de glampings guardados
  items: Item[];

  // Agregar glamping
  addItem: (item: Item) => void;

  // Eliminar glamping
  removeItem: (id: string) => void;

  // Vaciar guardados
  clearAll: () => void;

  // Verificar si ya está guardado
  isItemSaved: (id: string) => boolean;
}

// ============================================
// STORE ZUSTAND
// ============================================

export const useSavedStore = create<SavedStore>((set, get) => ({
  items: [],

  // Agregar sin duplicados
  addItem: (item) => {
    const alreadySaved = get().items.some(
      (i) => i.id === item.id
    );

    if (alreadySaved) return;

    set((state) => ({
      items: [...state.items, item],
    }));
  },

  // Eliminar por ID
  removeItem: (id) => {
    set((state) => ({
      items: state.items.filter(
        (item) => item.id !== id
      ),
    }));
  },

  // Limpiar todos los guardados
  clearAll: () => {
    set({ items: [] });
  },

  // Verificar si existe
  isItemSaved: (id) => {
    return get().items.some(
      (item) => item.id === id
    );
  },
}));