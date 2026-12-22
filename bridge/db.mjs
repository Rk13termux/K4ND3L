// bridge/db.mjs — SQLite instancia compartida.
// Proporciona una instancia db lista para usar.

import betterSqlite3 from 'better-sqlite3';

const db = new betterSqlite3(':memory:');

db.pragma('journal_mode = WAL');
db.pragma('synchronous = NORMAL');

// Tablas básicas
db.exec(`
  CREATE TABLE IF NOT EXISTS symbols (symbol TEXT PRIMARY KEY, description TEXT);
  CREATE TABLE IF NOT EXISTS candles (symbol TEXT NOT NULL, timeframe TEXT NOT NULL, time INTEGER NOT NULL, open REAL NOT NULL, high REAL NOT NULL, low REAL NOT NULL, close REAL NOT NULL, volume INTEGER NOT NULL, PRIMARY KEY (symbol, timeframe, time));
  CREATE TABLE IF NOT EXISTS orders (id INTEGER PRIMARY KEY AUTOINCREMENT, client_order_id TEXT UNIQUE, symbol TEXT, side TEXT, type TEXT, volume REAL, price REAL, status TEXT, timestamp INTEGER);
  CREATE TABLE IF NOT EXISTS account (id INTEGER PRIMARY KEY DEFAULT 1, balance REAL DEFAULT 10000, equity REAL DEFAULT 10000, free_margin REAL DEFAULT 9900, margin_level REAL DEFAULT 0, timestamp INTEGER);
`);

// Insertar símbolos seed
function insertSymbol(s) {
  db.exec(`INSERT OR REPLACE INTO symbols (symbol, description) VALUES ('${s}', '${s}')`);
}
['EURUSD', 'GBPUSD', 'XAUUSD'].forEach(insertSymbol);

// Insertar velas de ejemplo (10 por símbolo/timeframe)
const bases = { EURUSD: 1.085, GBPUSD: 1.27, XAUUSD: 2650 };
const points = { EURUSD: 0.00001, GBPUSD: 0.00001, XAUUSD: 0.01 };
const tfMap = { '1m': 60000, '5m': 300000, '15m': 900000, '1h': 3600000, '4h': 14400000, '1d': 86400000 };

for (const [symbol, base] of Object.entries(bases)) {
  for (const [tf, ms] of Object.entries(tfMap)) {
    for (let i = 0; i < 10; i++) {
      const t = Date.now() - (10 - i) * ms;
      const price = base + (Math.random() - 0.5) * points[symbol] * 2;
      db.exec(`INSERT OR IGNORE INTO candles (symbol, timeframe, time, open, high, low, close, volume) VALUES ('${symbol}', '${tf}', ${t}, ${price}, ${price + points[symbol]}, ${price - points[symbol]}, ${price}, ${100 + i})`);
    }
  }
}

// Fila de cuenta
db.exec(`INSERT OR REPLACE INTO account (id, balance, equity, free_margin, margin_level, timestamp) VALUES (1, 10000, 10000, 9900, 0, ${Date.now()})`);

// Exportar la instancia compartida
export { db };