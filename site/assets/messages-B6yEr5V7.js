var e = e => e <= 0 ? `` : e > 99 ? `99+` : String(e),
    t = e => e <= 0 ? `` : e === 1 ? `Tienes 1 mensaje nuevo de tu master.` : `Tienes ${e} mensajes nuevos de tu master.`;

function n(e) {
    let t = e.replace(/\s+/g, ` `).trim();
    return t.length <= 120 ? t : `${t.slice(0,117).trimEnd()}…`
}
export {
    e as n, t as r, n as t
};