// web/symbol-category.js — Categorización de símbolos compartida
// (buscador de símbolos y watchlist).

const CRYPTO_BASES = new Set([
    'BTC', 'ETH', 'XRP', 'LTC', 'BCH', 'ADA', 'SOL', 'DOGE', 'DOT', 'LINK',
    'AAV', 'AAVE', 'AVAX', 'MATIC', 'TRX', 'SHIB', 'UNI', 'ATOM', 'XLM', 'ETC',
    'FIL', 'NEAR', 'APT', 'ARB', 'OP', 'INJ', 'TON', 'BNB',
]);

export const CATEGORIES = {
    forex: { label: 'Forex', icon: '/web/icons/forex.svg', kind: 'forex' },
    crypto: { label: 'Crypto', icon: '/web/icons/crypto.svg', kind: 'crypto' },
    synthetic: { label: 'Synthetic Indices', icon: '/web/icons/synthetic.svg', kind: 'index' },
    stock: { label: 'Stocks', icon: '/web/icons/stock.svg', kind: 'stock' },
    index: { label: 'Indices', icon: '/web/icons/index.svg', kind: 'index' },
    commodity: { label: 'Commodities', icon: '/web/icons/commodity.svg', kind: 'futures' },
};

// Deriva la categoría de un símbolo del bridge.
// Devuelve { key, label, kind } donde kind es el tipo que el buscador reconoce.
export function categoryOf(s) {
    const symbol = String(s.symbol || '');
    const desc = String(s.description || '');
    const type = String(s.type || '').toLowerCase();
    const text = `${symbol} ${desc}`;

    // Sintéticos (Deriv y similares)
    if (/boom|crash|volatility|step index|jump|range break|drift switch|skew|multi step|bear market|bull market|dex|dfx|ladder/i.test(text)) {
        return { key: 'synthetic', ...CATEGORIES.synthetic };
    }
    // Cripto: base conocida o descripción explícita (antes que acciones,
    // porque hay símbolos cripto con punto como BTCUSD.conv)
    const m = /^([A-Z]{2,5})(?:USD|USDT|EUR|BTC)/.exec(symbol.toUpperCase());
    const base = m ? m[1] : '';
    if (CRYPTO_BASES.has(base) || /crypto|bitcoin|ether|dogecoin|solana|cardano|polkadot|ripple|litecoin|chainlink|avalanche|polygon|tron|shiba/i.test(desc) || type === 'crypto') {
        return { key: 'crypto', ...CATEGORIES.crypto };
    }
    // Acciones (típicamente con sufijo de bolsa, p. ej. AAPL.OQ)
    if (symbol.includes('.') || type === 'stock') {
        return { key: 'stock', ...CATEGORIES.stock };
    }
    // Metales y materias primas
    if (/^(XAU|XAG|XPT|XPD)|USOIL|UKOIL|BRENT|WTI|GAS/i.test(symbol) || /gold|silver|oil|gas|copper|platinum/i.test(desc)) {
        return { key: 'commodity', ...CATEGORIES.commodity };
    }
    // Índices
    if (type === 'index' || /index|indices/i.test(desc) || /^(US30|US500|NAS100|SPX500|GER40|UK100|JP225|DJ30)/i.test(symbol)) {
        return { key: 'index', ...CATEGORIES.index };
    }
    // Forex por defecto
    return { key: 'forex', ...CATEGORIES.forex };
}
