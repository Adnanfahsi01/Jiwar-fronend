import { create } from "zustand";

export const useDiscoverStore = create((set) => ({
  query: "",
  sortBy: "nearby",
  category: "all",
  selectedShop: null,
  radiusKm: 8,
  userPosition: { lat: 33.5731, lng: -7.5898 },
  setQuery: (query) => set({ query }),
  setSortBy: (sortBy) => set({ sortBy }),
  setCategory: (category) => set({ category }),
  setSelectedShop: (selectedShop) => set({ selectedShop }),
  setRadiusKm: (radiusKm) => set({ radiusKm }),
  setUserPosition: (userPosition) => set({ userPosition })
}));
