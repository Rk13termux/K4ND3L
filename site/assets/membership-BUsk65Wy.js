var e = `https://t.deriv.link/?t=6PT53XX5UA5E`,
    t = `tc-copy-invite`;

function n(e) {
    return new Date(new Date(e).getTime() - 18e6).toISOString().slice(0, 7)
}

function r(e, t = Date.now()) {
    return /^\d{4}-\d{2}$/.test(e) && e < n(t)
}

function i(e) {
    let t = e.trim();
    return ((/[?&]academia=([a-z0-9-]+)/i.exec(t) ?? /\/a\/([a-z0-9-]+)/i.exec(t))?.[1] ?? t).toLowerCase()
}
export {
    r as i, e as n, i as r, t
};