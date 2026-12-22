function e(e) {
    let t = String(e?.message ?? e ?? ``);
    return /unauthorized|no authorization header/i.test(t)
}
export {
    e as t
};