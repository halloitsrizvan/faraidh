import { Heir } from "./types";
import { HijbReport } from "./types";
import hijbRulesData from "@/data/hijbRules.json";

const hijbRules = hijbRulesData as Record<string, string[]>;

/**
 * Filter blocked heirs and generate a report
 */
export function applyHijb(heirs: Heir[]): { activeHeirs: Heir[], report: HijbReport[] } {
    const presentHeirTypes = new Set(heirs.map(h => h.type));
    const report: HijbReport[] = [];
    const activeHeirs: Heir[] = [];

    heirs.forEach(heir => {
        const blockerTypes = hijbRules[heir.type];
        let isBlocked = false;
        let reason = "";

        if (blockerTypes) {
            // Find which blocker is present
            const blockingHeir = blockerTypes.find(blocker => presentHeirTypes.has(blocker));
            if (blockingHeir) {
                isBlocked = true;
                // Basic reasoning - can remain simple or become more descriptive map later
                reason = `Blocked by presence of ${blockingHeir} (Hijb Hirman).`;
            }
        }

        if (isBlocked) {
            report.push({
                heirType: heir.type,
                status: "blocked",
                reason: reason
            });
        } else {
            activeHeirs.push(heir);
            report.push({
                heirType: heir.type,
                status: "active",
                reason: "Eligible for inheritance." // Default reason, can be refined later based on Furud/Asabah logic
            });
        }
    });

    return { activeHeirs, report };
}
