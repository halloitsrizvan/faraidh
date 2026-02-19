import { Heir, HeirDistribution } from "./types";
import { parseFraction, gcd } from "./mathUtils";

/**
 * Assign residuary shares (Asabah) prioritizing proper Shafi'i order...
 */
export function assignAsabah(
    allHeirs: Heir[],
    fardDistributions: HeirDistribution[],
    baseDenominator: number
): HeirDistribution[] {

    // 1. Calculate remaining residue
    let usedNumerator = 0;
    fardDistributions.forEach(d => {
        const [n, den] = parseFraction(d.fraction);
        usedNumerator += (n * (baseDenominator / den));
    });

    let residueNumerator = baseDenominator - usedNumerator;
    if (residueNumerator <= 0) return fardDistributions; // No residue

    // ... (logic for class priority remains same)
    const sons = allHeirs.find(h => h.type === "son");
    const daughters = allHeirs.find(h => h.type === "daughter");
    const fathers = allHeirs.find(h => h.type === "father");
    const fullBros = allHeirs.find(h => h.type === "brother_full");
    const fullSis = allHeirs.find(h => h.type === "sister_full");
    const patBros = allHeirs.find(h => h.type === "brother_paternal");
    const patSis = allHeirs.find(h => h.type === "sister_paternal");

    let asabahGroup: Heir[] = [];
    let priorityClass = "";

    // Class 1: Offspring (Son + Daughter)
    if (sons) {
        priorityClass = "offspring";
        asabahGroup.push(sons);
        if (daughters) asabahGroup.push(daughters);
    }
    // Class 2: Ascendants (Father)
    else if (fathers) {
        const fatherFard = fardDistributions.find(d => d.type === "father");

        if (daughters) {
            priorityClass = "father_with_daughter";
            asabahGroup.push(fathers); // Adding him to receive residue
        } else {
            priorityClass = "father_sole";
            asabahGroup.push(fathers);
        }
    }
    // Class 3: Full Siblings
    else if (fullBros) {
        priorityClass = "full_siblings";
        asabahGroup.push(fullBros);
        if (fullSis) asabahGroup.push(fullSis);
    }
    // Class 4: Paternal Siblings
    else if (patBros) {
        priorityClass = "paternal_siblings";
        asabahGroup.push(patBros);
        if (patSis) asabahGroup.push(patSis);
    }

    // 3. Distribute Residue among Asabah Group
    if (asabahGroup.length > 0) {
        let totalUnits = 0;
        asabahGroup.forEach(h => {
            // Normalized check
            const t = h.type.trim().toLowerCase();
            let weight = (t === "son" || t.includes("brother") || t === "father") ? 2 : 1;
            totalUnits += (h.quantity * weight);
        });

        asabahGroup.forEach(h => {
            const t = h.type.trim().toLowerCase();
            let weight = (t === "son" || t.includes("brother") || t === "father") ? 2 : 1;

            const groupNum = residueNumerator * weight * h.quantity;
            const groupDen = baseDenominator * totalUnits;

            const common = gcd(groupNum, groupDen);
            const fracSimp = `${groupNum / common}/${groupDen / common}`;

            const explanationText = `Asabah (${priorityClass}): Receives share of residue. Ratio 2:1 applied where applicable.`;

            fardDistributions.push({
                type: h.type,
                quantity: h.quantity,
                fraction: fracSimp,
                totalFraction: fracSimp, // Default
                amount: 0,
                isAsabah: true,
                explanation: explanationText,
                reasoning: explanationText,
                inheritanceType: "asabah",
                perPersonFraction: `${(groupNum / h.quantity) / common}/${groupDen / common}`
            });
        });
    }

    return fardDistributions;
}
