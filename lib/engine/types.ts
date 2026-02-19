
export interface Heir {
    type: string;
    quantity: number;
}

export type HijbStatus = "active" | "blocked";

export interface HijbReport {
    heirType: string;
    status: HijbStatus;
    reason?: string;
}

export type InheritanceType = "furud" | "asabah";

export interface HeirDistribution {
    type: string;
    quantity: number;
    fraction: string; // Internal calculation fraction (e.g., "1/8")
    amount: number;
    isAsabah: boolean;

    // Display fields
    totalFraction: string;
    perPersonFraction?: string;
    totalAmount?: number;
    amountPerPerson?: number;

    explanation?: string; // Legacy field, keeping for compatibility if needed, but 'reasoning' is preferred
    reasoning?: string; // Standardized reasoning field
    inheritanceType?: InheritanceType;
    specialCase?: string;
}

export interface ExplanationStep {
    step: number;
    title: string;
    description: string;
}

export interface CaseDistributions {
    awlApplied: boolean;
    baseDenominator: number;
    netEstate: number;
    distribution: HeirDistribution[];
    hijbReport: HijbReport[];
    explanationSteps: ExplanationStep[];
    specialCase?: string;
    error?: string;
}
