
import { ArrowRight, BookOpen, Calculator, CheckCircle, ChevronRight, HelpCircle, GraduationCap, Scale, Divide } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Accordion from "@/components/learn/Accordion";
// Since I haven't exported ShareCard as default or named properly, let me check. 
// Ah, I used 'export default function ShareCard'. So import ShareCard from...
import ShareCard from "@/components/learn/ShareCard";
import ExampleCase from "@/components/learn/ExampleCase";
import HajbTable from "@/components/learn/HajbTable";

export default function LearnPage() {
    return (
        <main className="min-h-screen bg-emerald-50/30 font-sans selection:bg-emerald-100 selection:text-emerald-900">
            <Navbar />

            {/* 1. Hero Section */}
            <section className="relative bg-emerald-900 text-white py-20 overflow-hidden">
                <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-10 mix-blend-overlay"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900 opacity-95"></div>

                <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
                    <span className="inline-block bg-emerald-800/50 backdrop-blur-sm px-4 py-1.5 rounded-full text-emerald-100 text-sm font-medium border border-emerald-700/50 mb-6 tracking-wide uppercase">
                        Master Islamic Inheritance
                    </span>
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight tracking-tight font-serif">
                        Learn Faraidh <span className="text-emerald-400 font-amiri block mt-2 text-5xl md:text-7xl">علم الفرائض</span>
                    </h1>
                    <p className="text-xl text-emerald-100/90 mb-10 max-w-2xl mx-auto leading-relaxed font-light">
                        Understand the divine rules of inheritance in Islam. Explore fixed shares, blocking rules (Hajb), and real-world calculation examples step-by-step.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/calculator" className="bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-4 px-8 rounded-xl transition-all shadow-lg hover:shadow-emerald-500/30 flex items-center justify-center gap-2 group">
                            <Calculator className="w-5 h-5" />
                            Go to Calculator
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <a href="#basics" className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-semibold py-4 px-8 rounded-xl border border-white/20 transition-all flex items-center justify-center gap-2">
                            <BookOpen className="w-5 h-5" />
                            Start Learning
                        </a>
                    </div>
                </div>
            </section>

            {/* 2. What is Faraidh? */}
            <section id="basics" className="py-20 container mx-auto px-4 max-w-5xl">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                            <span className="bg-emerald-100 p-2 rounded-lg text-emerald-700"><GraduationCap className="w-6 h-6" /></span>
                            What is Faraidh?
                        </h2>
                        <p className="text-gray-600 text-lg leading-relaxed">
                            <span className="font-bold text-emerald-800">Faraidh (الفرائض)</span> refers to the fixed shares of inheritance determined by the Quran. It is considered half of knowledge in Islam due to its importance and complexity.
                        </p>
                        <div className="bg-white border-l-4 border-emerald-500 p-6 shadow-sm rounded-r-xl italic text-gray-700 leading-loose relative">
                            <span className="text-6xl text-emerald-100 absolute -top-4 -left-2 font-serif">“</span>
                            God instructs you regarding your children: The male shall have the equivalent of the portion of two females...
                            <span className="block mt-4 text-sm font-bold text-emerald-700 not-italic">— Quran 4:11</span>
                        </div>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-emerald-100 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                        <h3 className="text-xl font-bold text-gray-800 mb-6 relative z-10">Key Principles</h3>
                        <ul className="space-y-4 relative z-10">
                            {[
                                "Ownership transfers immediately upon death.",
                                "Debts & funeral costs are paid first.",
                                "A valid will (Wasiyyah) cannot exceed 1/3.",
                                "No inheritance for non-Muslims from Muslims."
                            ].map((item, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5 shrink-0" />
                                    <span className="text-gray-700">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* 3. Types of Heirs */}
            <section className="py-20 bg-white border-y border-emerald-50">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="text-center mb-16">
                        <span className="text-emerald-600 font-bold uppercase tracking-wider text-sm">The Beneficiaries</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-emerald-950 mt-2">Types of Heirs</h2>
                        <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
                            Heirs are categorized into two main groups based on how their share is calculated.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* A. Fixed Share Heirs */}
                        <div>
                            <div className="flex items-center gap-3 mb-8">
                                <div className="bg-emerald-100 p-3 rounded-xl text-emerald-700">
                                    <Divide className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-900">Ashab al-Furudh (Fixed Shares)</h3>
                                    <p className="text-emerald-600 text-sm">The primary heirs with specific Quranic fractions.</p>
                                </div>
                            </div>

                            <div className="grid gap-6">
                                <Accordion title="Spouses (Husband & Wife)" defaultOpen>
                                    <div className="space-y-4">
                                        <div className="p-4 bg-white border border-emerald-100 rounded-lg">
                                            <h4 className="font-bold text-emerald-800 flex justify-between">
                                                Husband <span className="font-amiri text-emerald-600">الزوج</span>
                                            </h4>
                                            <ul className="mt-2 space-y-2 text-sm text-gray-600">
                                                <li className="flex justify-between border-b border-emerald-50 pb-2">
                                                    <span>If no children / descendants</span>
                                                    <span className="font-bold text-emerald-700 bg-emerald-50 px-2 rounded">1/2</span>
                                                </li>
                                                <li className="flex justify-between pt-1">
                                                    <span>If children exist</span>
                                                    <span className="font-bold text-emerald-700 bg-emerald-50 px-2 rounded">1/4</span>
                                                </li>
                                            </ul>
                                        </div>
                                        <div className="p-4 bg-white border border-emerald-100 rounded-lg">
                                            <h4 className="font-bold text-emerald-800 flex justify-between">
                                                Wife <span className="font-amiri text-emerald-600">الزوجة</span>
                                            </h4>
                                            <ul className="mt-2 space-y-2 text-sm text-gray-600">
                                                <li className="flex justify-between border-b border-emerald-50 pb-2">
                                                    <span>If no children</span>
                                                    <span className="font-bold text-emerald-700 bg-emerald-50 px-2 rounded">1/4</span>
                                                </li>
                                                <li className="flex justify-between pt-1">
                                                    <span>If children exist</span>
                                                    <span className="font-bold text-emerald-700 bg-emerald-50 px-2 rounded">1/8</span>
                                                </li>
                                            </ul>
                                            <p className="text-xs text-emerald-500 mt-2 italic">* Shared equally if multiple wives.</p>
                                        </div>
                                    </div>
                                </Accordion>

                                <Accordion title="Parents (Father & Mother)">
                                    <div className="space-y-4">
                                        <div className="bg-emerald-50/50 p-4 rounded-lg text-sm text-gray-700 space-y-2">
                                            <p><strong className="text-emerald-800">Mother:</strong> Gets 1/6 if deceased has children or multiple siblings. Otherwise 1/3.</p>
                                            <p><strong className="text-emerald-800">Father:</strong> Gets 1/6 fixed if there is a son. If daughters only, gets 1/6 + Residue. If no children, solely Residue (Asabah).</p>
                                        </div>
                                    </div>
                                </Accordion>

                                <Accordion title="Daughters">
                                    <div className="p-4 bg-white rounded-lg border border-emerald-100">
                                        <ul className="space-y-3 text-sm">
                                            <li className="flex items-center gap-2">
                                                <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">1</span>
                                                <span>Single daughter gets <strong className="text-emerald-700">1/2</strong>.</span>
                                            </li>
                                            <li className="flex items-center gap-2">
                                                <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">2+</span>
                                                <span>Two or more share <strong className="text-emerald-700">2/3</strong>.</span>
                                            </li>
                                            <li className="text-xs text-gray-500 italic mt-2 border-t pt-2 w-full">
                                                * If a Son exists, she becomes Asabah (Residue) instead.
                                            </li>
                                        </ul>
                                    </div>
                                </Accordion>
                            </div>
                        </div>

                        {/* B. Asabah (Residue) */}
                        <div>
                            <div className="flex items-center gap-3 mb-8">
                                <div className="bg-blue-100 p-3 rounded-xl text-blue-700">
                                    <Scale className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-900">Asabah (Residue)</h3>
                                    <p className="text-blue-600 text-sm">Heirs who take the remainder.</p>
                                </div>
                            </div>

                            <div className="bg-white rounded-2xl border border-blue-50 p-8 shadow-sm h-full">
                                <h4 className="font-bold text-gray-800 mb-4">The Universal Rule</h4>
                                <div className="bg-blue-50/50 p-4 rounded-xl text-center mb-6 border border-blue-100">
                                    <p className="font-amiri text-2xl mb-2 text-blue-900">لِلذَّكَرِ مِثْلُ حَظِّ الْأُنثَيَيْنِ</p>
                                    <p className="text-sm font-medium text-blue-800">"For the male, what is equal to the share of two females"</p>
                                </div>

                                <div className="space-y-6">
                                    <div>
                                        <h5 className="font-bold text-gray-800 text-sm uppercase tracking-wide mb-3">Priority Order</h5>
                                        <ol className="space-y-3 relative border-l-2 border-blue-100 ml-3 pl-6">
                                            {[
                                                { title: "Son", desc: "First priority. Blocks almost everyone else." },
                                                { title: "Father", desc: "Takes residue if no Son/Grandson." },
                                                { title: "Brother", desc: "Takes if no Son or Father." },
                                                { title: "Uncle", desc: "Takes if no Son, Father, or Brother." }
                                            ].map((item, i) => (
                                                <li key={i} className="relative">
                                                    <span className="absolute -left-[31px] w-4 h-4 rounded-full bg-blue-200 border-4 border-white"></span>
                                                    <strong className="block text-gray-900">{item.title}</strong>
                                                    <span className="text-xs text-gray-500">{item.desc}</span>
                                                </li>
                                            ))}
                                        </ol>
                                    </div>

                                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                                        <h5 className="font-bold text-gray-800 text-xs uppercase mb-2">Example: 2:1 Ratio</h5>
                                        <div className="flex items-center justify-between text-sm">
                                            <div className="text-center">
                                                <div className="text-2xl mb-1">👦</div>
                                                <p className="font-bold">Son</p>
                                                <p className="text-blue-600 font-mono">2 Shares</p>
                                            </div>
                                            <div className="text-gray-300 font-light text-2xl">vs</div>
                                            <div className="text-center">
                                                <div className="text-2xl mb-1">👧</div>
                                                <p className="font-bold">Daughter</p>
                                                <p className="text-blue-600 font-mono">1 Share</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. Hajb (Blocking Rules) */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4 max-w-4xl">
                    <div className="text-center mb-10">
                        <span className="text-red-500 font-bold uppercase tracking-wider text-sm">Exclusion Rules</span>
                        <h2 className="text-3xl font-bold text-gray-900 mt-2">Hajb (Blocking)</h2>
                        <p className="text-gray-500 mt-3">Some heirs block others entirely. This is crucial to prevent errors.</p>
                    </div>

                    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                        <HajbTable rules={[
                            { heir: "Grandson", blockedBy: ["Son"] },
                            { heir: "Grandfather", blockedBy: ["Father"] },
                            { heir: "Brother/Sister", blockedBy: ["Son", "Father", "Grandson"] },
                            { heir: "Nephew", blockedBy: ["Son", "Father", "Grandfather", "Brother"] },
                            { heir: "Uncle", blockedBy: ["Son", "Father", "Brother", "Nephew"] },
                        ]} />
                    </div>

                    <div className="mt-8 bg-yellow-50 border border-yellow-100 p-6 rounded-xl flex gap-4 items-start">
                        <HelpCircle className="w-6 h-6 text-yellow-600 shrink-0 mt-1" />
                        <div>
                            <h4 className="font-bold text-yellow-800">Important Note</h4>
                            <p className="text-sm text-yellow-700 mt-1">
                                Spouses (Husband/Wife) and Parents (Father/Mother) and Children (Son/Daughter) are <strong>never</strong> completely blocked. Their share might reduce (Partial Hajb), but they always inherit something.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. Special Concepts: Awl & Radd */}
            <section className="py-20 bg-emerald-900 text-white">
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="grid md:grid-cols-2 gap-12">
                        <div>
                            <h3 className="text-2xl font-bold mb-4 text-emerald-100">⚖️ Awl (Deficiency)</h3>
                            <p className="text-emerald-200/80 mb-6 leading-relaxed">
                                When the total of fixed shares exceeds 1 (the whole estate). In this case, the denominator is increased to match the numerator, reducing everyone's share proportionally.
                            </p>
                            <div className="bg-white/10 p-4 rounded-xl border border-white/10">
                                <p className="text-sm font-mono text-emerald-300 mb-2">Example: Husband (1/2) + 2 Sisters (2/3)</p>
                                <div className="flex items-center gap-4 text-xl font-bold font-mono">
                                    <span>3/6 + 4/6 = 7/6</span>
                                    <ArrowRight className="w-5 h-5 text-emerald-500" />
                                    <span className="text-white bg-emerald-600 px-2 py-1 rounded">Base becomes 7</span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-2xl font-bold mb-4 text-emerald-100">↩️ Radd (Return)</h3>
                            <p className="text-emerald-200/80 mb-6 leading-relaxed">
                                When shares list is less than 1 and there is no Asabah to take the rest. The remainder is returned to the fixed-share heirs (except spouses) in proportion to their shares.
                            </p>
                            <div className="bg-white/10 p-4 rounded-xl border border-white/10">
                                <p className="text-sm font-mono text-emerald-300 mb-2">Example: Mother (1/6) + Daughter (1/2)</p>
                                <div className="flex items-center gap-4 text-xl font-bold font-mono">
                                    <span>1/6 + 3/6 = 4/6</span>
                                    <ArrowRight className="w-5 h-5 text-emerald-500" />
                                    <span className="text-white bg-emerald-600 px-2 py-1 rounded">Residue (2/6) returned</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 6. Interactive Examples */}
            <section className="py-24 bg-emerald-50/50">
                <div className="container mx-auto px-4 max-w-4xl">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900">Real-World Examples</h2>
                        <p className="text-gray-500 mt-2">See how the rules come together in actual calculations.</p>
                    </div>

                    <ExampleCase
                        title="Case 1: The Basic Family"
                        estateValue="$120.000"
                        steps={[
                            {
                                step: 1,
                                title: "Identify Heirs",
                                details: "Wife, 1 Son, 1 Daughter."
                            },
                            {
                                step: 2,
                                title: "Assign Fixed Shares (Furud)",
                                details: "Wife gets 1/8 because children exist.",
                                heirs: [{ name: "Wife", share: "1/8", amount: "$15,000" }]
                            },
                            {
                                step: 3,
                                title: "Calculate Residue",
                                details: "Remaining Estate = $120,000 - $15,000 = $105,000. This goes to Asabah (Children)."
                            },
                            {
                                step: 4,
                                title: "Apply 2:1 Ratio",
                                details: "Son moves as 2 heads, Daughter as 1 head. Total parts = 3. Each part = $105,000 / 3 = $35,000.",
                                heirs: [
                                    { name: "Son (2 parts)", share: "Residue", amount: "$70,000" },
                                    { name: "Daughter (1 part)", share: "Residue", amount: "$35,000" }
                                ]
                            }
                        ]}
                    />

                    <ExampleCase
                        title="Case 2: The Umariyyah (Special Case)"
                        estateValue="$60,000"
                        steps={[
                            {
                                step: 1,
                                title: "Identify Heirs",
                                details: "Huband, Mother, Father."
                            },
                            {
                                step: 2,
                                title: "Assign Husband's Share",
                                details: "Husband gets 1/2 (no children).",
                                heirs: [{ name: "Husband", share: "1/2", amount: "$30,000" }]
                            },
                            {
                                step: 3,
                                title: "Mother's Special Share",
                                details: "Normally Mother gets 1/3. But here, she gets 1/3 of the REMAINDER to preserve the 2:1 ratio with Father.",
                                heirs: [{ name: "Mother", share: "1/3 Remainder", amount: "$10,000" }]
                            },
                            {
                                step: 4,
                                title: "Father takes Residue",
                                details: "Father takes whatever remains.",
                                heirs: [{ name: "Father", share: "Residue", amount: "$20,000" }]
                            }
                        ]}
                    />

                </div>
            </section>

            {/* 7. CTA Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 text-center">
                    <div className="bg-emerald-900 rounded-3xl p-10 md:p-16 relative overflow-hidden shadow-2xl max-w-5xl mx-auto">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500 rounded-full mix-blend-overlay filter blur-3xl opacity-20 -mr-16 -mt-16"></div>
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-500 rounded-full mix-blend-overlay filter blur-3xl opacity-20 -ml-16 -mb-16"></div>

                        <div className="relative z-10">
                            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to solve a real case?</h2>
                            <p className="text-emerald-100 text-lg mb-10 max-w-2xl mx-auto">
                                Our advanced calculator handles all these complex rules for you instantly. Just enter the heirs and get the result.
                            </p>
                            <Link href="/calculator" className="inline-flex items-center gap-3 bg-emerald-400 hover:bg-emerald-300 text-emerald-950 font-bold py-4 px-10 rounded-xl transition-all shadow-[0_0_20px_rgba(52,211,153,0.4)] hover:shadow-[0_0_30px_rgba(52,211,153,0.6)] transform hover:-translate-y-1">
                                <Calculator className="w-6 h-6" />
                                Launch Calculator
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
