import { Heir, HeirDistribution } from "./types";
import furudRulesData from "@/data/furudRules.json";
import { isUmariyyah } from "./detectSpecialCases";

// Typed representation of the rule structure
interface FurudRules {
    husband?: { noChildren: string; withChildren: string };
    wife?: { noChildren: string; withChildren: string };
    mother?: { default: string; withChildrenOrMultipleSiblings: string };
    father?: { withChildren: string };
    daughter?: { one: string; multiple: string };
    // Not strictly needed if logic is complex
}

const furudRules = furudRulesData as FurudRules;

/**
 * Assign fixed shares (Furud) with new logic (Multiple Wives, Umariyyah)
 */
export function assignFurud(heirs: Heir[]): HeirDistribution[] {
    const presentTypes = new Set(heirs.map(h => h.type));
    const hasChildren = presentTypes.has("son") || presentTypes.has("daughter"); // Or lower descendants

    // Count specific heirs
    // ... (rest of logic mostly same)
    const daughterCount = heirs.find(h => h.type === "daughter")?.quantity || 0;
    const siblingCount = heirs
        .filter(h => h.type.includes("brother") || h.type.includes("sister"))
        .reduce((sum, h) => sum + h.quantity, 0);

    // Check Umariyyah
    const isUmariyyahCase = isUmariyyah(heirs);

    const distribution: HeirDistribution[] = [];

    heirs.forEach(heir => {
        let fraction = "";
        let explanation = ""; // Kept for legacy support but mapped to reasoning
        let specialCaseTag = "";

        switch (heir.type) {
            case "husband":
                if (hasChildren) {
                    fraction = "1/4";
                    explanation = "Receives 1/4 due to presence of children.";
                } else {
                    fraction = "1/2";
                    explanation = "Receives 1/2 due to absence of children.";
                }
                break;

            case "wife":
                if (hasChildren) {
                    fraction = "1/8";
                    explanation = `Receives 1/8 due to presence of children. Shared among ${heir.quantity} wives.`;
                } else {
                    fraction = "1/4";
                    explanation = `Receives 1/4 due to absence of children. Shared among ${heir.quantity} wives.`;
                }
                break;

            case "mother":
                if (isUmariyyahCase) {
                    if (presentTypes.has("husband")) {
                        fraction = "1/6"; // Effective share of total (1/3 of residue 1/2)
                        explanation = "Receives 1/3 of residue (Umariyyah case: Mother + Father + Husband). Effective share 1/6.";
                    } else {
                        fraction = "1/4"; // Effective share of total (1/3 of residue 3/4)
                        explanation = "Receives 1/3 of residue (Umariyyah case: Mother + Father + Wife). Effective share 1/4.";
                    }
                    specialCaseTag = "umariyyah";
                } else if (hasChildren || siblingCount > 1) {
                    fraction = "1/6";
                    explanation = hasChildren
                        ? "Receives 1/6 due to presence of children."
                        : "Receives 1/6 due to presence of multiple siblings.";
                } else {
                    fraction = "1/3";
                    explanation = "Receives 1/3 due to absence of children and multiple siblings.";
                }
                break;

            case "father":
                if (hasChildren) {
                    fraction = "1/6";
                    explanation = "Receives 1/6 due to presence of children (plus potential residue if daughters only).";
                }
                break;

            case "daughter":
                if (!presentTypes.has("son")) {
                    if (daughterCount > 1) {
                        fraction = "2/3";
                        explanation = `Receives 2/3 shared among ${daughterCount} daughters (no sons present).`;
                    } else {
                        fraction = "1/2";
                        explanation = "Receives 1/2 (single daughter, no sons).";
                    }
                }
                break;

            case "brother_maternal":
            case "sister_maternal": // Assuming distinct types or combined logic
                // Logic for maternal siblings
                if (heir.quantity > 1) {
                    fraction = "1/3";
                    explanation = `Maternal siblings receive 1/3 shared equally.`;
                } else {
                    fraction = "1/6";
                    explanation = "Single maternal sibling receives 1/6.";
                }
                break;

            // Add other cases as needed
        }

        if (fraction) {
            distribution.push({
                type: heir.type,
                quantity: heir.quantity,
                fraction: fraction,
                totalFraction: fraction, // Default equal to base fraction
                amount: 0,
                isAsabah: false,
                explanation: explanation,
                reasoning: explanation, // Map directly
                inheritanceType: "furud",
                specialCase: specialCaseTag
            });
        }
    });

    return distribution;
}
