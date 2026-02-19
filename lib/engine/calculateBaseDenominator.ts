import { HeirDistribution } from "./calculateInheritance";
import { parseFraction, gcd } from "./mathUtils";

/**
 * Identify the lowest common denominator for the set of fractions
 */
export function calculateBaseDenominator(distributions: HeirDistribution[]): number {
    const denominators = distributions.map(d => parseFraction(d.fraction)[1]);

    // LCM of all denominators
    const lcmResult = distributions.length > 0 ? calculateLCM(denominators) : 1;

    return lcmResult;
}

/**
 * Calculate LCM of an array of numbers
 */
function calculateLCM(numbers: number[]): number {
    if (numbers.length === 0) return 1;
    return numbers.reduce((a, b) => lcm(a, b));
}

function lcm(a: number, b: number): number {
    return (a * b) / gcd(a, b);
}
