// bridge/db.mjs — SQLite instancia compartida.
// Proporciona una instancia db lista para usar.

import betterSqlite3 from 'better-sqlite3';
import { fileURLToPath } from 'url';

// Base de datos en archivo: sobrevive a reinicios del bridge.
// Se puede sobreescribir con K4ND3L_DB (p. ej. para pruebas).
const dbPath = process.env.K4ND3L_DB || fileURLToPath(new URL('./k4nd3l.db', import.meta.url));
const db = new betterSqlite3(dbPath);

db.pragma('journal_mode = WAL');
db.pragma('synchronous = NORMAL');

// Tablas básicas
db.exec(`
  CREATE TABLE IF NOT EXISTS symbols (symbol TEXT PRIMARY KEY, description TEXT,
    digits INTEGER DEFAULT 5, point REAL DEFAULT 0.00001, contract_size REAL DEFAULT 100000,
    tick_size REAL DEFAULT 0.00001, tick_value REAL DEFAULT 1, volume_min REAL DEFAULT 0.01,
    volume_max REAL DEFAULT 100, volume_step REAL DEFAULT 0.01,
    currency_base TEXT DEFAULT 'USD', currency_profit TEXT DEFAULT 'USD', type TEXT DEFAULT 'forex',
    spread INTEGER DEFAULT 0, trade_mode INTEGER DEFAULT 4);
  CREATE TABLE IF NOT EXISTS candles (symbol TEXT NOT NULL, timeframe TEXT NOT NULL, time INTEGER NOT NULL, open REAL NOT NULL, high REAL NOT NULL, low REAL NOT NULL, close REAL NOT NULL, volume INTEGER NOT NULL, PRIMARY KEY (symbol, timeframe, time));
  CREATE TABLE IF NOT EXISTS orders (id INTEGER PRIMARY KEY AUTOINCREMENT, client_order_id TEXT UNIQUE, ticket INTEGER, symbol TEXT, side TEXT, type TEXT, volume REAL, price REAL, sl REAL, tp REAL, status TEXT, timestamp INTEGER);
  CREATE TABLE IF NOT EXISTS positions (position_id TEXT PRIMARY KEY, symbol TEXT, side TEXT, volume REAL, entry_price REAL, price_current REAL, profit REAL, sl REAL, tp REAL, ticket INTEGER, status TEXT DEFAULT 'open', timestamp INTEGER);
  CREATE TABLE IF NOT EXISTS fills (fill_id TEXT PRIMARY KEY, order_id TEXT, position_id TEXT, symbol TEXT, side TEXT, volume REAL, price REAL, timestamp INTEGER);
  CREATE TABLE IF NOT EXISTS account (id INTEGER PRIMARY KEY DEFAULT 1, login INTEGER, server TEXT, name TEXT, currency TEXT DEFAULT 'USD', leverage INTEGER DEFAULT 100, balance REAL DEFAULT 0, equity REAL DEFAULT 0, margin REAL DEFAULT 0, free_margin REAL DEFAULT 0, margin_level REAL DEFAULT 0, profit REAL DEFAULT 0, timestamp INTEGER);
  CREATE TABLE IF NOT EXISTS ea_commands (seq INTEGER PRIMARY KEY AUTOINCREMENT, cmd TEXT, args TEXT, status TEXT DEFAULT 'pending', retcode INTEGER DEFAULT 0, ticket INTEGER DEFAULT 0, price REAL DEFAULT 0, volume REAL DEFAULT 0, processed INTEGER DEFAULT 0, delivered INTEGER DEFAULT 0, timestamp INTEGER);
  CREATE TABLE IF NOT EXISTS ea_heartbeat (id INTEGER PRIMARY KEY DEFAULT 1, last_seen INTEGER, connected INTEGER DEFAULT 0);
  CREATE TABLE IF NOT EXISTS subscriptions (symbol TEXT, timeframe TEXT, last_request INTEGER, PRIMARY KEY (symbol, timeframe));
`);

// Insertar símbolos seed
function insertSymbol(s) {
  db.exec(`INSERT OR REPLACE INTO symbols (symbol, description) VALUES ('${s}', '${s}')`);
}
['EURUSD', 'GBPUSD', 'XAUUSD'].forEach(insertSymbol);

// Nota: no se siembran velas. La tabla candles solo contiene datos reales
// subidos por el EA; si no hay EA, /api/candles genera velas sintéticas al vuelo.

// Fila de cuenta
db.exec(`INSERT OR REPLACE INTO account (id, balance, equity, free_margin, margin_level, timestamp) VALUES (1, 0, 0, 0, 0, ${Date.now()})`);

// Exportar la instancia compartida
export { db };