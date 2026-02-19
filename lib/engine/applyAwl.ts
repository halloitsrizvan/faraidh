import { HeirDistribution } from "./calculateInheritance";
import { parseFraction, gcd } from "./mathUtils";

export function applyAwl(distributions: HeirDistribution[], baseDenominator: number): { awlApplied: boolean; newDenominator: number } {
    let totalNumerator = 0;

    // Sum weighted numerators to match base denominator
    distributions.forEach(d => {
        const [num, den] = parseFraction(d.fraction);
        totalNumerator += num * (baseDenominator / den);
    });

    // If total parts exceed denominator, perform Awl
    if (totalNumerator > baseDenominator) {
        // New denominator becomes the sum of parts (Total Numerator)
        // Shares reduce proportionally: (N/Base) -> (N/TotalNum)
        // Example: Base 6, Total 7. Shares become N/7.
        return { awlApplied: true, newDenominator: totalNumerator };
    }

    return { awlApplied: false, newDenominator: baseDenominator };
}
