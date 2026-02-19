
import { applyHijb } from "./applyHijb";
import { assignFurud } from "./assignFurud";
import { applyAwl } from "./applyAwl";
import { assignAsabah } from "./assignAsabah";
import { calculateBaseDenominator } from "./calculateBaseDenominator";
import { parseFraction, gcd } from "./mathUtils";
import { validateHeirs } from "./validateHeirs";
import {
    Heir,
    CaseDistributions,
    ExplanationStep,
    HeirDistribution,
    HijbReport
} from "./types";

// Re-export types that might be needed by consumers (though they should use types.ts)
// Alternatively, remove local interface definitions since we import them.
export type { Heir, CaseDistributions, HeirDistribution };

export function calculateInheritance(
    heirsInput: Heir[],
    estateValues: { totalWealth: number; debts: number; funeralCost: number; willAmount: number }
): CaseDistributions {

    // 0. Pre-process: Aggregate heirs of same type
    // This ensures consistent handling if multiple entries exist for the same heir type (e.g. multiple "Son" rows)
    const aggregatedHeirsMap = new Map<string, number>();
    heirsInput.forEach(h => {
        const current = aggregatedHeirsMap.get(h.type) || 0;
        aggregatedHeirsMap.set(h.type, current + h.quantity);
    });

    const aggregatedHeirs: Heir[] = Array.from(aggregatedHeirsMap.entries()).map(([type, quantity]) => ({
        type,
        quantity
    }));

    // 0. Validate Inputs using Aggregated Heirs
    const validationErrors = validateHeirs(aggregatedHeirs);
    if (validationErrors.length > 0) {
        return {
            awlApplied: false, baseDenominator: 1, distribution: [], netEstate: 0,
            hijbReport: [], explanationSteps: [],
            error: validationErrors.join("; ")
        };
    }




    const explanationSteps: ExplanationStep[] = [];
    let stepCounter = 1;

    // 1. Calculate Net Estate
    let netEstate = estateValues.totalWealth - estateValues.debts - estateValues.funeralCost;
    const maxWill = netEstate / 3;
    const validWill = Math.min(estateValues.willAmount, maxWill);
    netEstate = netEstate - validWill;

    if (netEstate <= 0) {
        explanationSteps.push({
            step: stepCounter++,
            title: "Estate Depleted",
            description: "After debts and funeral costs, no estate remains for distribution."
        });
        return {
            awlApplied: false, baseDenominator: 1, distribution: [], netEstate: 0,
            hijbReport: [], explanationSteps
        };
    }

    explanationSteps.push({
        step: stepCounter++,
        title: "Calculate Net Estate",
        description: `Total Wealth (${estateValues.totalWealth}) - Debts (${estateValues.debts}) - Funeral (${estateValues.funeralCost}) - Valid Will (${validWill}) = Net Estate ${netEstate}`
    });

    // 2. Apply Hijb (Blocking)
    const { activeHeirs, report: hijbReport } = applyHijb(aggregatedHeirs);

    const blockedCount = hijbReport.filter(r => r.status === "blocked").length;
    explanationSteps.push({
        step: stepCounter++,
        title: "Determine Eligible Heirs",
        description: `Found ${activeHeirs.length} eligible heirs. ${blockedCount} heirs were blocked (Hijb).`
    });

    // 3. Assign Furud (Fixed Shares)
    let distributions = assignFurud(activeHeirs);

    // Explain Furud
    distributions.forEach(d => {
        if (d.inheritanceType === "furud") {
            explanationSteps.push({
                step: stepCounter++,
                title: `Determine Share for ${d.type.replace(/_/g, " ")}`,
                description: d.explanation || d.reasoning || `Received fixed share of ${d.fraction}.`
            });

            if (d.quantity > 1) {
                // Determine per-person fraction logic just for explanation context
                // Actual math is below, but describing the split is good here
                explanationSteps.push({
                    step: stepCounter++,
                    title: `Divide ${d.type.replace(/_/g, " ")} Share`,
                    description: `There are ${d.quantity} ${d.type}s. The share ${d.fraction} is divided among them.`
                });
            }
        }
    });

    // 4. Base Denominator (Mas'ala)
    let baseDenominator = calculateBaseDenominator(distributions);
    explanationSteps.push({
        step: stepCounter++,
        title: "Calculate Base Denominator (Mas'ala)",
        description: `The least common multiple of denominators is ${baseDenominator}.`
    });

    // 5. Asabah Logic & Awl Logic
    // Convert all fractions to use Base Denominator for comparison
    let totalNumerator = 0;
    distributions.forEach(d => {
        const [n, den] = parseFraction(d.fraction);
        totalNumerator += n * (baseDenominator / den);
    });

    let awlApplied = false;
    let finalDenominator = baseDenominator;

    // Check Total Shares
    if (totalNumerator > baseDenominator) {
        // AWL CASE
        awlApplied = true;
        finalDenominator = totalNumerator;

        explanationSteps.push({
            step: stepCounter++,
            title: "Apply Awl (Increase Denominator)",
            description: `Total shares (${totalNumerator}/${baseDenominator}) exceed 1. The denominator is increased to ${finalDenominator} to reduce shares proportionally.`
        });

    } else if (totalNumerator < baseDenominator) {
        // ASABAH CASE
        const remainingFraction = `${baseDenominator - totalNumerator}/${baseDenominator}`;
        explanationSteps.push({
            step: stepCounter++,
            title: "Calculate Residue",
            description: `Total fixed shares equal ${totalNumerator}/${baseDenominator}. Remaining residue is ${remainingFraction}.`
        });

        const withAsabah = assignAsabah(activeHeirs, distributions, baseDenominator);
        distributions = withAsabah;

        // Recalculate denominator to account for new Asabah fractions
        baseDenominator = calculateBaseDenominator(distributions);
        finalDenominator = baseDenominator;

        // Explain Asabah
        distributions.forEach(d => {
            if (d.inheritanceType === "asabah") {
                explanationSteps.push({
                    step: stepCounter++,
                    title: `Assign Residue to ${d.type.replace(/_/g, " ")}`,
                    description: d.explanation || d.reasoning || "Received residue share."
                });
            }
        });
    }

    // 6. Calculate Monetary Values & Format
    distributions.forEach(d => {
        const [n, den] = parseFraction(d.fraction);

        // Effective Share Ratio = (NumeratorInBase * (Base/Den)) / FinalDenominator
        const numInBase = Math.round(n * (baseDenominator / den)); // Ensure integer
        const shareRatio = numInBase / finalDenominator;

        d.amount = shareRatio * netEstate;
        d.totalAmount = d.amount;
        d.totalFraction = `${numInBase}/${finalDenominator}`;

        // Per Person Logic
        if (d.quantity > 0) {
            const ppNum = numInBase;
            const ppDen = finalDenominator * d.quantity;
            const common = gcd(ppNum, ppDen);
            d.perPersonFraction = `${ppNum / common}/${ppDen / common}`;
            d.amountPerPerson = d.amount / d.quantity;
        }
    });

    return {
        awlApplied,
        baseDenominator: finalDenominator,
        distribution: distributions,
        netEstate,
        hijbReport,
        explanationSteps,
        specialCase: distributions.some(d => d.specialCase === "umariyyah") ? "umariyyah" : undefined
    };
}
