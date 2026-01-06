// compiler/cloneIR.ts
export function cloneIR(source) {
    return {
        ...structuredClone(source),
        id: crypto.randomUUID(),
        version: source.version + 1,
    };
}
//# sourceMappingURL=cloneIR.js.map