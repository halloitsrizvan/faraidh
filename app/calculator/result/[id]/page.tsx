import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Share2, Printer, CheckCircle, Info, Lock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import dbConnect from "@/lib/mongodb";
import Case from "@/models/Case";

async function getCase(id: string) {
    await dbConnect();
    try {
        const caseData = await Case.findById(id).lean();
        if (!caseData) return null;
        return JSON.parse(JSON.stringify(caseData));
    } catch (error) {
        return null;
    }
}

export default async function ResultPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const caseData = await getCase(id);

    if (!caseData) {
        notFound();
    }

    const formatMoney = (amount: number) => {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
    };

    return (
        <main className="min-h-screen bg-slate-50 flex flex-col">
            <Navbar />

            <div className="flex-grow container mx-auto px-4 py-12 max-w-5xl">
                {/* Header */}
                <div className="mb-8 flex items-center justify-between">
                    <Link href="/calculator" className="flex items-center text-gray-600 hover:text-primary transition-colors">
                        <ArrowLeft className="h-5 w-5 mr-2" />
                        New Calculation
                    </Link>
                    <div className="flex gap-2">
                        <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                            <Printer className="h-5 w-5" />
                        </button>
                    </div>
                </div>

                <div className="text-center mb-10">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-green-800 text-sm font-bold mb-4">
                        <CheckCircle className="h-4 w-4" />
                        Calculation Complete
                    </span>
                    <h1 className="text-3xl font-bold text-primary">Distribution Result</h1>
                    {/* <p className="text-gray-600 mt-2">Case ID: {id}</p> */}
                </div>

                {/* 1. Final Distribution (Mobile-First Cards) */}
                <div className="mb-10">
                    <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                        Final Distribution
                    </h3>
                    <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                        {caseData.distribution.map((dist: any, idx: number) => {
                            const isMultiple = dist.quantity > 1;
                            return (
                                <div key={idx} className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 hover:shadow-md transition-shadow flex flex-col justify-between group">
                                    <div>
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <h4 className="text-lg font-bold text-gray-800 capitalize flex items-center gap-2">
                                                    {dist.type.replace(/_/g, " ")}
                                                </h4>
                                                <div className="flex gap-2 mt-1">
                                                    {dist.isAsabah ? (
                                                        <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full">Asabah</span>
                                                    ) : (
                                                        <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded-full">Fard</span>
                                                    )}
                                                    {isMultiple && (
                                                        <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">
                                                            Qty: {dist.quantity}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="bg-primary/5 p-2 rounded-lg text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                                <span className="font-mono font-bold text-lg">{dist.totalFraction || dist.fraction}</span>
                                            </div>
                                        </div>

                                        <div className="space-y-3">
                                            <div className="flex justify-between items-baseline pb-3 border-b border-gray-50">
                                                <span className="text-sm text-gray-500">Total Share</span>
                                                <span className="text-xl font-bold text-gray-900">{formatMoney(dist.amount)}</span>
                                            </div>

                                            {isMultiple && (
                                                <div className="bg-slate-50 rounded-lg p-3 space-y-2">
                                                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Per Person Breakdown</p>
                                                    <div className="flex justify-between text-sm">
                                                        <span className="text-gray-600">Fraction</span>
                                                        <span className="font-mono font-medium text-gray-800">{dist.perPersonFraction}</span>
                                                    </div>
                                                    <div className="flex justify-between text-sm">
                                                        <span className="text-gray-600">Amount</span>
                                                        <span className="font-medium text-primary">{formatMoney(dist.amountPerPerson)}</span>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Detailed Layout Table (Secondary View) */}
                    <div className="mt-8 bg-gray-50 rounded-xl border border-gray-200 overflow-hidden">
                        <div className="px-5 py-3 border-b border-gray-200 flex items-center justify-between">
                            <h4 className="text-sm font-bold text-gray-700 uppercase tracking-wide">Detailed Breakdown</h4>
                            <span className="text-xs text-gray-500">Scroll for more</span>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left min-w-[600px]">
                                <thead>
                                    <tr className="border-b border-gray-200 text-xs font-semibold text-gray-500 bg-gray-100/50">
                                        <th className="px-5 py-3">Heir</th>
                                        <th className="px-5 py-3 text-center">Share Type</th>
                                        <th className="px-5 py-3 text-center">Quantity</th>
                                        <th className="px-5 py-3 text-center">Fraction</th>
                                        <th className="px-5 py-3 text-right">Amount</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 text-sm">
                                    {caseData.distribution.map((dist: any, idx: number) => (
                                        <tr key={idx} className="hover:bg-white transition-colors">
                                            <td className="px-5 py-3 font-medium text-gray-800 capitalize">
                                                {dist.type.replace(/_/g, " ")}
                                            </td>
                                            <td className="px-5 py-3 text-center">
                                                {dist.isAsabah ? "Asabah" : "Fard"}
                                            </td>
                                            <td className="px-5 py-3 text-center font-mono text-gray-600">
                                                {dist.quantity}
                                            </td>
                                            <td className="px-5 py-3 text-center">
                                                <span className="bg-gray-200 px-2 py-0.5 rounded text-xs font-mono">{dist.totalFraction || dist.fraction}</span>
                                            </td>
                                            <td className="px-5 py-3 text-right font-bold text-gray-900">
                                                {formatMoney(dist.amount)}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* 2. Estate & Stats Summary */}
                <div className="grid gap-6 md:grid-cols-2 mb-10">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b border-gray-100">Estate Overview</h3>
                        <div className="space-y-3">
                            <div className="flex justify-between text-sm text-gray-600">
                                <span>Total Assets</span>
                                <span className="font-medium">{formatMoney(caseData.totalWealth)}</span>
                            </div>
                            <div className="flex justify-between text-sm text-red-500">
                                <span>Liabilities & Expenses</span>
                                <span>-{formatMoney((caseData.debts || 0) + (caseData.funeralCost || 0))}</span>
                            </div>
                            <div className="flex justify-between text-sm text-orange-500">
                                <span>Valid Bequests (Wasiyyah)</span>
                                <span>-{formatMoney(caseData.willAmount || 0)}</span>
                            </div>
                            <div className="pt-3 border-t border-gray-100 flex justify-between text-lg font-bold text-primary">
                                <span>Net Distributable Estate</span>
                                <span>{formatMoney(caseData.netEstate)}</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-green-50 p-6 rounded-2xl border border-green-100">
                        <h3 className="text-lg font-bold text-green-900 mb-4">Case Metadata</h3>
                        <ul className="space-y-3 text-sm text-green-800">
                            <li className="flex justify-between">
                                <span>Methodology:</span>
                                <span className="font-bold capitalize">{caseData.madhhab || "Shafi'i"}</span>
                            </li>
                            <li className="flex justify-between">
                                <span>Base Denominator (Mas'ala):</span>
                                <span className="font-bold">{caseData.baseDenominator}</span>
                            </li>
                            <li className="flex justify-between">
                                <span>Awl (Proportional Reduction):</span>
                                <span className={`font-bold ${caseData.awlApplied ? 'text-red-600' : 'text-green-700'}`}>
                                    {caseData.awlApplied ? "Applied" : "None"}
                                </span>
                            </li>
                            {caseData.specialCase && (
                                <li className="flex justify-between">
                                    <span>Special Case:</span>
                                    <span className="text-orange-600 font-bold capitalize">{caseData.specialCase}</span>
                                </li>
                            )}
                        </ul>
                    </div>
                </div>

                {/* 3. Hijb (Blocking) Report */}
                {caseData.hijbReport && caseData.hijbReport.length > 0 && (
                    <div className="mb-10">
                        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                            <Lock className="h-5 w-5 text-gray-500" />
                            Heir Eligibility & Blocking
                        </h3>
                        {/* ... */}
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {caseData.hijbReport.map((r: any, i: number) => (
                                <div key={i} className={`p-4 rounded-xl border ${r.status === 'blocked' ? 'bg-red-50 border-red-100' : 'bg-gray-50 border-gray-200'}`}>
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="font-bold capitalize text-gray-800">{r.heirType.replace(/_/g, " ")}</span>
                                        <span className={`text-[10px] px-2 py-1 rounded-full uppercase font-bold tracking-wide ${r.status === 'blocked' ? 'bg-red-200 text-red-800' : 'bg-green-200 text-green-800'}`}>
                                            {r.status}
                                        </span>
                                    </div>
                                    <p className="text-xs text-gray-600 leading-relaxed">{r.reason}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* 4. Step-by-Step Logic Timeline */}
                {caseData.explanationSteps && caseData.explanationSteps.length > 0 && (
                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-3xl border border-blue-100">
                        <h3 className="text-xl font-bold text-blue-900 mb-8 flex items-center justify-center gap-2">
                            <Info className="h-5 w-5" />
                            Internal Computation Logic
                        </h3>
                        <div className="relative space-y-8 pl-6 md:pl-10 before:absolute before:left-2 md:before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-blue-200">
                            {caseData.explanationSteps.map((step: any, i: number) => (
                                <div key={i} className="relative">
                                    <span className="absolute -left-[24px] md:-left-[41px] top-0 flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white font-bold text-sm ring-4 ring-blue-50 shadow-sm z-10">
                                        {step.step}
                                    </span>
                                    <div className="bg-white/80 backdrop-blur-sm p-5 rounded-xl shadow-sm border border-blue-100 hover:shadow-md transition-shadow">
                                        <h4 className="font-bold text-blue-900 text-md mb-2">{step.title}</h4>
                                        <p className="text-gray-700 text-sm leading-relaxed">{step.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
            <Footer />
        </main>
    );
}
