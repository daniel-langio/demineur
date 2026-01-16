import { create } from 'zustand';

const useStore = create(set => ({
  isGameOver: false,
  gameOver: () => set({ isGameOver: true }),
  resetGame: () => set({isGameOver: false})
}))

export {useStore}