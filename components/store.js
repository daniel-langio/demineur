import { create } from 'zustand';
import { saveSettings, loadSettings } from '../services/settingsService';
import { saveGame, loadGame, deleteGame, initDb } from '../services/dbService';

const levels = {
  Easy: { width: 4, height: 4, mines: 4 },
  Medium: { width: 6, height: 6, mines: 10 },
  Hard: { width: 8, height: 10, mines: 20 },
};

function generateMines(mineAmount, width, height) {
  let minesCoords = []
  while (minesCoords.length < mineAmount) {
    const coord = [Math.floor(Math.random() * width), Math.floor(Math.random() * height)];
    if (!minesCoords.some(m => m[0] === coord[0] && m[1] === coord[1])) {
      minesCoords.push(coord);
    }
  }
  return minesCoords;
}

export const useStore = create((set, get) => ({
  // Settings
  volume: 50,
  level: 'Easy',
  vibration: true,

  // Game State
  width: 4,
  height: 4,
  mines: [],
  revealed: [],
  status: 'menu', // 'menu', 'playing', 'won', 'lost'
  hasSavedGame: false,

  setSettings: async (newSettings) => {
    set((state) => ({ ...state, ...newSettings }));
    const state = get();
    await saveSettings({
      volume: state.volume,
      level: state.level,
      vibration: state.vibration,
    });
  },

  loadAllSettings: async () => {
    const settings = await loadSettings();
    if (settings) {
      set(settings);
    }
  },

  checkSavedGame: async () => {
    await initDb();
    const game = await loadGame();
    set({ hasSavedGame: !!game });
  },

  startNewGame: async () => {
    const levelConfig = levels[get().level];
    const { width, height, mines: mineAmount } = levelConfig;
    const newMines = generateMines(mineAmount, width, height);

    const newState = {
      width,
      height,
      mines: newMines,
      revealed: [],
      status: 'playing',
    };

    set(newState);
    await saveGame(newState);
    set({ hasSavedGame: true });
  },

  continueGame: async () => {
    const game = await loadGame();
    if (game) {
      set({
        width: game.width,
        height: game.height,
        mines: game.mines,
        revealed: game.revealed,
        status: game.status,
      });
    }
  },

  revealCell: async (x, y) => {
    if (get().status !== 'playing') return;

    const revealed = [...get().revealed];
    // Check if already revealed
    if (revealed.some(c => c[0] === x && c[1] === y)) return;

    revealed.push([x, y]);

    let newStatus = 'playing';
    // Check if mine
    if (get().mines.some(m => m[0] === x && m[1] === y)) {
      newStatus = 'lost';
    } else {
      // Check win condition
      const totalCells = get().width * get().height;
      if (revealed.length === totalCells - get().mines.length) {
        newStatus = 'won';
      }
    }

    set({ revealed, status: newStatus });

    if (newStatus === 'playing') {
      await saveGame({
        width: get().width,
        height: get().height,
        mines: get().mines,
        revealed: revealed,
        status: newStatus
      });
    } else {
      await deleteGame();
      set({ hasSavedGame: false });
    }
  },

  goToMenu: () => {
    set({ status: 'menu' });
    get().checkSavedGame();
  }
}));
