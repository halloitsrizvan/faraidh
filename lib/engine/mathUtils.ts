/**
 * Greatest Common Divisor
 */
export function gcd(a: number, b: number): number {
    return b === 0 ? a : gcd(b, a % b);
}

/**
 * Least Common Multiple
 */
export function lcm(a: number, b: number): number {
    if (a === 0 || b === 0) return 0;
    return Math.abs((a * b) / gcd(a, b)); // Ensure positive
}

/**
 * Calculate LCM of an array of numbers
 */
export function calculateLCM(numbers: number[]): number {
    if (numbers.length === 0) return 1;
    if (numbers.length === 1) return numbers[0];
    return numbers.reduce((a, b) => lcm(a, b), 1);
}

/**
 * Parse a fraction string "1/2" into [numerator, denominator]
 */
export function parseFraction(fraction: string): [number, number] {
    if (!fraction.includes('/')) return [Number(fraction), 1];
    const [num, den] = fraction.split('/').map(Number);
    return [num, den];
}

/**
 * Convert fraction to decimal
 */
export function fractionToDecimal(fraction: string): number {
    const [num, den] = parseFraction(fraction);
    return num / den;
}

/**
 * Add two fractions
 */
export function addFractions(f1: string, f2: string): string {
    const [n1, d1] = parseFraction(f1);
    const [n2, d2] = parseFraction(f2);

    // Simplification might not be strictly needed for internal logic if we normalize later, 
    // but good for debug.
    const commonDen = lcm(d1, d2);
    const num = (n1 * (commonDen / d1)) + (n2 * (commonDen / d2));
    // Could simplify
    const commonDivisor = gcd(num, commonDen);
    return `${num / commonDivisor}/${commonDen / commonDivisor}`;
}

/**
 * Simplify a fraction
 */
export function simplifyFraction(num: number, den: number): string {
    const common = gcd(num, den);
    return `${num / common}/${den / common}`;
}
