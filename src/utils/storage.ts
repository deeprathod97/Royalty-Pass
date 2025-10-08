import { RoyaltyPass } from '../types/RoyaltyPass';

const STORAGE_KEY = 'royalty_passes';

export const storageUtils = {
  getAllPasses: (): RoyaltyPass[] => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  getPassById: (id: string): RoyaltyPass | null => {
    const passes = storageUtils.getAllPasses();
    return passes.find(pass => pass.id === id) || null;
  },

  addPass: (pass: RoyaltyPass): void => {
    const passes = storageUtils.getAllPasses();
    passes.push(pass);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(passes));
  },

  updatePass: (id: string, updatedPass: RoyaltyPass): void => {
    const passes = storageUtils.getAllPasses();
    const index = passes.findIndex(pass => pass.id === id);
    if (index !== -1) {
      passes[index] = { ...updatedPass, updatedAt: new Date().toISOString() };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(passes));
    }
  },

  deletePass: (id: string): void => {
    const passes = storageUtils.getAllPasses();
    const filtered = passes.filter(pass => pass.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  },

  generatePassNumber: (): string => {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 10000);
    return `QL${timestamp}${random}`;
  }
};
