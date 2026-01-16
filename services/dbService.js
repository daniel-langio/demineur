import * as SQLite from 'expo-sqlite';

const dbName = 'minesweeper.db';

export const initDb = async () => {
  const db = await SQLite.openDatabaseAsync(dbName);
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS game_state (
      id INTEGER PRIMARY KEY NOT NULL,
      width INTEGER,
      height INTEGER,
      mines TEXT,
      revealed TEXT,
      status TEXT
    );
  `);
  return db;
};

export const saveGame = async (gameData) => {
  const db = await SQLite.openDatabaseAsync(dbName);
  const { width, height, mines, revealed, status } = gameData;
  const minesStr = JSON.stringify(mines);
  const revealedStr = JSON.stringify(revealed);

  await db.runAsync(
    'INSERT OR REPLACE INTO game_state (id, width, height, mines, revealed, status) VALUES (?, ?, ?, ?, ?, ?)',
    [1, width, height, minesStr, revealedStr, status]
  );
};

export const loadGame = async () => {
  const db = await SQLite.openDatabaseAsync(dbName);
  const result = await db.getFirstAsync('SELECT * FROM game_state WHERE id = 1');
  if (result) {
    return {
      ...result,
      mines: JSON.parse(result.mines),
      revealed: JSON.parse(result.revealed)
    };
  }
  return null;
};

export const deleteGame = async () => {
  const db = await SQLite.openDatabaseAsync(dbName);
  await db.runAsync('DELETE FROM game_state WHERE id = 1');
};
