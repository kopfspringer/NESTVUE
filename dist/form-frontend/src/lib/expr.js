export function normalizeExpr(expr) {
    if (!expr)
        return null;
    let s = String(expr).trim();
    if (s.startsWith('='))
        s = s.slice(1).trim();
    s = s.replace(/;+\s*$/, '');
    return s || null;
}
export function evalExpr(expr, ctx) {
    const e = normalizeExpr(expr);
    if (!e)
        return true;
    try {
        const fn = new Function('ctx', `with (ctx) { return !!(${e}); }`);
        return !!fn(ctx);
    }
    catch {
        return true;
    }
}
//# sourceMappingURL=expr.js.map