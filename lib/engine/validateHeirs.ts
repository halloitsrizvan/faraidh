import { Heir } from "./types";

/**
 * Validates the input state for basic errors and conflicts
 */
export function validateHeirs(heirs: Heir[]): string[] {
    const errors: string[] = [];

    // Max 1 Husband, 1 Wife (or 4? Spec says "Allow 1-4 wives", "Prevent husband + wife together", "Husband remains max 1")
    const husbands = heirs.filter(h => h.type === "husband");
    const wives = heirs.filter(h => h.type === "wife");

    if (husbands.reduce((acc, h) => acc + h.quantity, 0) > 1) errors.push("Maximum 1 husband allowed.");
    if (wives.length > 0) {
        const wifeCount = wives.reduce((s, w) => s + w.quantity, 0);
        if (wifeCount > 4) errors.push("Maximum 4 wives allowed.");
    }

    if (husbands.length > 0 && wives.length > 0) errors.push("Cannot have both husband and wife.");

    // Max 1 Mother/Father
    const mothers = heirs.filter(h => h.type === "mother");
    const fathers = heirs.filter(h => h.type === "father");
    if (mothers.reduce((s, m) => s + m.quantity, 0) > 1) errors.push("Maximum 1 mother allowed.");
    if (fathers.reduce((s, f) => s + f.quantity, 0) > 1) errors.push("Maximum 1 father allowed.");

    // Conflict Checks (Father + Grandfather usually coexist but GF blocked? Spec: "Prevent father + grandfather conflict (future-ready)")
    // If father exists, grandfather is blocked. Hijb handles this. Validation purely checks impossible states?
    // "Prevent conflict" implies maybe UI error or engine warning.
    // Let's allow engine to block properly via Hijb, but warn if logic is ambiguous? 
    // Hijb handles "Father blocks Grandfather". Safe.

    return errors;
}
