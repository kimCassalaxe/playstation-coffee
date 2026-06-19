import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('pscafe.db');

export const initDatabase = () => {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      consoleId INTEGER,
      customerName TEXT,
      startTime TEXT,
      endTime TEXT,
      durationMin INTEGER,
      amountPaid REAL,
      status TEXT DEFAULT 'ACTIVE',
      synced INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS consoles (
      id INTEGER PRIMARY KEY,
      name TEXT,
      type TEXT,
      status TEXT DEFAULT 'AVAILABLE',
      establishmentId INTEGER
    );

    CREATE TABLE IF NOT EXISTS vouchers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      code TEXT UNIQUE,
      minutes INTEGER,
      price REAL,
      status TEXT DEFAULT 'UNUSED',
      synced INTEGER DEFAULT 0
    );
  `);
};

export default db;
