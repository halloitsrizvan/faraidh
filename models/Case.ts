import mongoose from "mongoose";

const HeirSchema = new mongoose.Schema({
    type: { type: String, required: true },
    quantity: { type: Number, required: true }
}, { _id: false });

const HijbReportSchema = new mongoose.Schema({
    heirType: String,
    status: String,
    reason: String
}, { _id: false });

const ExplanationStepSchema = new mongoose.Schema({
    step: Number,
    title: String,
    description: String
}, { _id: false });

const DistributionSchema = new mongoose.Schema({
    type: String,
    quantity: Number,
    fraction: String,
    amount: Number,
    isAsabah: Boolean,
    totalFraction: String,
    perPersonFraction: String,
    amountPerPerson: Number,
    inheritanceType: String,
    reasoning: String,
    explanation: String // Legacy/Alternative
}, { _id: false });

const CaseSchema = new mongoose.Schema({
    totalWealth: Number,
    debts: Number,
    funeralCost: Number,
    willAmount: Number,
    netEstate: Number,
    madhhab: { type: String, default: "shafii" },
    heirs: [HeirSchema],
    distribution: [DistributionSchema],
    hijbReport: [HijbReportSchema],
    explanationSteps: [ExplanationStepSchema],
    baseDenominator: Number,
    awlApplied: Boolean,
    specialCase: String,
    createdAt: { type: Date, default: Date.now }
});

// Delete model if it exists to prevent schema mismatch during hot reloads in dev
if (process.env.NODE_ENV === "development" && mongoose.models.Case) {
    delete mongoose.models.Case;
}

export default mongoose.models.Case || mongoose.model("Case", CaseSchema);
