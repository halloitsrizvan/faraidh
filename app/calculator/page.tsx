"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, Calculator } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heirsData from "@/data/heirs.json";

const availableHeirs = Object.entries(heirsData).map(([key, data]) => ({
    value: key,
    label: (data as any).label
}));

export default function CalculatorPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [estate, setEstate] = useState({
        totalWealth: "",
        debts: "0",
        funeralCost: "0",
        willAmount: "0"
    });

    const [heirs, setHeirs] = useState<{ type: string; quantity: number }[]>([]);

    const handleEstateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setEstate({ ...estate, [e.target.name]: e.target.value });
    };

    const addHeir = (type: string) => {
        // Prevent duplicates for parents/spouse if logic requires (e.g. max 1 mother)
        // For simplicity, allowed multiple for now but UI can restrict.
        // Spec: "Prevent: Husband + Wife together, More than one mother/father"

        if (type === "husband" && heirs.some(h => h.type === "wife")) {
            setError("Cannot have both Husband and Wife.");
            return;
        }
        if (type === "wife" && heirs.some(h => h.type === "husband")) {
            setError("Cannot have both Husband and Wife.");
            return;
        }
        if ((type === "mother" || type === "father" || type === "husband" || type === "wife") && heirs.some(h => h.type === type)) {
            setError(`Cannot add more than one ${type}.`);
            return;
        }

        setError("");
        const existing = heirs.find(h => h.type === type);
        if (existing) {
            // Should theoretically not happen for restricted types due to check above.
            // For siblings/children, increment quantity? 
            // dropdown logic usually implies adding a new row or selecting type.
            // Let's assume list of rows. If row exists, maybe just update quantity?
            // But UI requests "Dynamic list... When selected: Show quantity input".
            // So I adding a ROW of that type.
            setHeirs([...heirs, { type, quantity: 1 }]);
        } else {
            setHeirs([...heirs, { type, quantity: 1 }]);
        }
    };

    const updateHeirQuantity = (index: number, quantity: number) => {
        const newHeirs = [...heirs];
        newHeirs[index].quantity = quantity;
        setHeirs(newHeirs);
    };

    const removeHeir = (index: number) => {
        const newHeirs = [...heirs];
        newHeirs.splice(index, 1);
        setHeirs(newHeirs);
    };

    const calculate = async () => {
        setLoading(true);
        setError("");

        try {
            const payload = {
                totalWealth: Number(estate.totalWealth),
                debts: Number(estate.debts),
                funeralCost: Number(estate.funeralCost),
                willAmount: Number(estate.willAmount),
                heirs
            };

            const res = await fetch("/api/cases", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            const data = await res.json();

            if (!res.ok) throw new Error(data.error || "Calculation failed");

            router.push(`/calculator/result/${data.caseId}`);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-slate-50 flex flex-col">
            <Navbar />

            <div className="flex-grow container mx-auto px-4 py-12 max-w-3xl">
                <div className="text-center mb-10">
                    <h1 className="text-3xl font-bold text-primary mb-2">Inheritance Calculator</h1>
                    <p className="text-gray-600">Enter simple details to get a precise Shafi’i distribution.</p>
                </div>

                {error && (
                    <div className="bg-red-50 text-red-700 p-4 rounded-xl mb-6 border border-red-200">
                        {error}
                    </div>
                )}

                <div className="space-y-8">
                    {/* Section 1: Estate Info */}
                    <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
                        <h2 className="text-xl font-bold text-primary mb-6 flex items-center gap-2">
                            <span className="bg-green-100 p-2 rounded-lg"><Calculator className="h-5 w-5" /></span>
                            Estate Information
                        </h2>
                        <div className="grid gap-6 md:grid-cols-2">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Total Wealth</label>
                                <input
                                    type="number"
                                    name="totalWealth"
                                    value={estate.totalWealth}
                                    onChange={handleEstateChange}
                                    placeholder="e.g. 50000"
                                    className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-lg"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Debts</label>
                                <input
                                    type="number"
                                    name="debts"
                                    value={estate.debts}
                                    onChange={handleEstateChange}
                                    className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-lg"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Funeral Costs</label>
                                <input
                                    type="number"
                                    name="funeralCost"
                                    value={estate.funeralCost}
                                    onChange={handleEstateChange}
                                    className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-lg"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Valid Will (Wasiyyah)</label>
                                <input
                                    type="number"
                                    name="willAmount"
                                    value={estate.willAmount}
                                    onChange={handleEstateChange}
                                    className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-lg"
                                />
                            </div>
                        </div>
                    </section>

                    {/* Section 2: Heirs */}
                    <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-primary">Surviving Heirs</h2>
                            <select
                                className="p-2 border border-gray-200 rounded-lg text-sm bg-gray-50 hover:bg-white transition-colors cursor-pointer"
                                onChange={(e) => {
                                    if (e.target.value) {
                                        addHeir(e.target.value);
                                        e.target.value = "";
                                    }
                                }}
                            >
                                <option value="">+ Add Heir</option>
                                {availableHeirs.map(h => (
                                    <option key={h.value} value={h.value}>{h.label}</option>
                                ))}
                            </select>
                        </div>

                        <div className="space-y-4">
                            {heirs.length === 0 && (
                                <div className="text-center py-8 text-gray-400 bg-gray-50 rounded-xl border-dashed border-2 border-gray-200">
                                    No heirs selected yet. Add using the dropdown above.
                                </div>
                            )}
                            {heirs.map((heir, idx) => {
                                const heirInfo = (heirsData as any)[heir.type];
                                return (
                                    <div key={idx} className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="font-bold text-gray-800 capitalize">{heirInfo?.label || heir.type.replace(/_/g, " ")}</span>
                                            <div className="flex items-center gap-4">
                                                {/* Logic for Quantity Input */}
                                                {/* Show quantity for everyone EXCEPT singular types (Father, Mother, Husband, Grandparents...) */}
                                                {/* Assuming singular types are consistent, others plural */}
                                                {!["father", "mother", "husband", "father_father", "father_mother", "mother_mother"].includes(heir.type) && (
                                                    <div className="flex items-center gap-2">
                                                        <label className="text-xs font-medium text-gray-500">Qty:</label>
                                                        <input
                                                            type="number"
                                                            min="1"
                                                            max={heir.type === "wife" ? 4 : undefined}
                                                            value={heir.quantity}
                                                            onChange={(e) => {
                                                                const val = parseInt(e.target.value);
                                                                updateHeirQuantity(idx, isNaN(val) ? 0 : val);
                                                            }}
                                                            className="w-16 p-2 rounded-lg border border-gray-300 text-center text-sm"
                                                        />
                                                    </div>
                                                )}
                                                <button
                                                    onClick={() => removeHeir(idx)}
                                                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </div>
                                        {heirInfo?.qualification && (
                                            <div className="bg-blue-50/50 p-2 rounded-lg border border-blue-100 flex gap-2">
                                                <div className="mt-0.5 min-w-[4px] w-1 h-1 rounded-full bg-blue-400"></div>
                                                <p className="text-xs text-gray-600 leading-snug">
                                                    <span className="font-semibold text-blue-800 mr-1">Qualification:</span>
                                                    {heirInfo.qualification}
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </section>

                    <button
                        onClick={calculate}
                        disabled={loading}
                        className="w-full py-4 text-lg font-bold text-white bg-primary rounded-xl hover:bg-accent transition-colors shadow-lg active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {loading ? "Calculating..." : "Calculate Distribution"}
                    </button>
                </div>
            </div>

            <Footer />
        </main>
    );
}
