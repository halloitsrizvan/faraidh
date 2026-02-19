import { Heir } from "./calculateInheritance";

/**
 * Detect Umariyyah Case (Mother, Father, Spouse, No Descendants)
 * In this case, Mother receives 1/3 of the REMAINDER after spouse share.
 */
export function isUmariyyah(heirs: Heir[]): boolean {
    const types = new Set(heirs.map(h => h.type));

    // Must have Mother and Father
    if (!types.has("mother") || !types.has("father")) return false;

    // Must have exactly one Spouse (Husband OR Wife, not both - though input validation handles both)
    if (!types.has("husband") && !types.has("wife")) return false;

    // Must NOT have any descendants (Son, Daughter, Son's Son, etc.)
    // Assuming "son" and "daughter" cover current scope. 
    // If we expand to "offspring", check those too.
    if (types.has("son") || types.has("daughter")) return false;

    // Check for "two or more siblings" which would reduce mother to 1/6 anyway?
    // Umariyyah applies to "Mother, Father, Spouse" specifically. 
    // If siblings exist, Mother gets 1/6 of TOTAL, not residue. 
    // So Umariyyah is void if siblings >= 2?
    // Standard view: If siblings present (plural), Mother gets 1/6. Umariyyah logic doesn't apply.
    // Definition: Umariyyah is Husband+Mother+Father OR Wife+Mother+Father.
    // If siblings are present, they block mother from 1/3 to 1/6. 
    // If she gets 1/6, does she get 1/6 of residue? No, 1/6 of total.
    // So distinct condition: No descendants, and Sibling count < 2.

    const siblingCount = heirs
        .filter(h => h.type.includes("brother") || h.type.includes("sister"))
        .reduce((sum, h) => sum + h.quantity, 0);

    if (siblingCount >= 2) return false;

    return true;
}
