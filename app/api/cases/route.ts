import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Case from '@/models/Case';
import { calculateInheritance } from '@/lib/engine/calculateInheritance';

export async function POST(req: Request) {
    try {
        await dbConnect();

        const body = await req.json();
        const { totalWealth, debts, funeralCost, willAmount, heirs } = body;

        // Validation
        if (totalWealth < 0 || debts < 0 || funeralCost < 0 || willAmount < 0) {
            return NextResponse.json({ success: false, error: "Values cannot be negative" }, { status: 400 });
        }

        if (!heirs || !Array.isArray(heirs) || heirs.length === 0) {
            return NextResponse.json({ success: false, error: "At least one heir is required" }, { status: 400 });
        }

        // Calculate
        const calculationResult = calculateInheritance(heirs, {
            totalWealth,
            debts,
            funeralCost,
            willAmount
        });

        // Save to DB
        const newCase = await Case.create({
            totalWealth,
            debts,
            funeralCost,
            willAmount,
            heirs,
            netEstate: calculationResult.netEstate,
            baseDenominator: calculationResult.baseDenominator,
            awlApplied: calculationResult.awlApplied,
            hijbReport: calculationResult.hijbReport,
            explanationSteps: calculationResult.explanationSteps,
            specialCase: calculationResult.specialCase,
            distribution: calculationResult.distribution.map(d => ({
                type: d.type,
                quantity: d.quantity,
                fraction: d.fraction,
                amount: d.amount,
                isAsabah: d.isAsabah,
                totalFraction: d.totalFraction,
                perPersonFraction: d.perPersonFraction,
                amountPerPerson: d.amountPerPerson,
                inheritanceType: d.inheritanceType,
                reasoning: d.reasoning,
                explanation: d.explanation
            }))
        });

        return NextResponse.json({ success: true, caseId: newCase._id }, { status: 201 });

    } catch (error: any) {
        console.error("Error creating case:", error);
        return NextResponse.json({ success: false, error: error.message || "Server Error" }, { status: 500 });
    }
}
