export function normalizeExpr(expr?: string | null): string | null {
    if (!expr) return null;
    let s = String(expr).trim();
    if (s.startsWith('=')) s = s.slice(1).trim();
    s = s.replace(/;+\s*$/, '');
    return s || null;
}

export function evalExpr(expr: string | null | undefined, ctx: Record<string, any>): boolean {
    const e = normalizeExpr(expr);
    if (!e) return true;

    try {
        // eslint-disable-next-line no-new-func
        const fn = new Function('ctx', `with (ctx) { return !!(${e}); }`);
        return !!fn(ctx);
    } catch {
        // bei Fehler: lieber anzeigen / editierbar lassen
        return true;
    }
}
