import { Heir, HeirDistribution } from "./calculateInheritance";

/**
 * Apply Male:Female Ratio (2:1) to a group of Asabah heirs
 * e.g. Sons + Daughters sharing residue
 */
export function applyMaleFemaleRatio(
    heirs: { type: string; quantity: number }[],
    totalResidue: number, // As a ratio of Net Estate (0.0 to 1.0)
    baseDenominator: number
): HeirDistribution[] {
    const distributions: HeirDistribution[] = [];

    // Calculate total "units"
    // Males = 2 units, Females = 1 unit.
    let totalUnits = 0;

    // Determine types involved (e.g. Son+Daughter, Brother+Sister)
    // We assume the input `heirs` list is homogeneous or grouped properly (e.g. all offspring).

    // Group analysis
    heirs.forEach(h => {
        if (h.type === "son" || h.type.includes("brother") || h.type === "father" || h.type === "grandfather" || h.type === "husband") {
            totalUnits += (h.quantity * 2);
            // Note: Husband/Father usually Fard+Asabah separate logic. 
            // Here we are strictly splitting RESIDUE among a class.
            // If Father is sole Asabah, he takes all (unit logic still works if 1 unit type).
            // But if Son+Daughter:
            // Son=2, Daughter=1.
        } else {
            totalUnits += (h.quantity * 1);
        }
    });

    if (totalUnits === 0) return [];

    const unitValue = totalResidue / totalUnits;

    // Create distribution entries
    heirs.forEach(h => {
        let weight = 1;
        if (h.type === "son" || h.type.includes("brother") || h.type === "father") weight = 2; // Generic male weight

        let shareFractionPerPerson = unitValue * weight;
        let totalShareForType = shareFractionPerPerson * h.quantity;

        // Convert to fraction string based on baseDenominator if possible, 
        // or keep as decimal for final Amount calculation.
        // We'll store formatted string for display.

        // Fraction Logic:
        // Total Share = (ResidueNumerator / BaseDenom) * (TypeUnits / TotalUnits)
        // Example: Residue 7/24. Son(1)+Daughter(2). Units = 2+2=4.
        // Son (2 units) gets 2/4 of 7/24 = 1/2 * 7/24 = 7/48.
        // Daughter (1 unit each) gets 1/4 of 7/24 = 7/96 per person. Total 14/96.

        distributions.push({
            type: h.type,
            quantity: h.quantity,
            fraction: `Asabah`, // Placeholder
            amount: 0, // Calculated later
            isAsabah: true,
            totalFraction: (totalShareForType).toFixed(4), // Approximation for now
            explanation: `Receives residue based on 2:1 ratio.`,
            perPersonFraction: (shareFractionPerPerson).toFixed(4)
        });
    });

    return distributions;
}
