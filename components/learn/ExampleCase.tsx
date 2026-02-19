
// Removed unused import


interface Heirs {
    name: string;
    share: string;
    amount: string;
}

interface ExampleCaseProps {
    title: string;
    estateValue: string;
    steps: {
        step: number;
        title: string;
        details: string;
        heirs?: Heirs[];
    }[];
}

export default function ExampleCase({ title, estateValue, steps }: ExampleCaseProps) {
    return (
        <div className="bg-emerald-50/50 rounded-2xl border border-emerald-100 p-6 md:p-8 mb-8 relative overflow-hidden">
            <h3 className="text-xl font-bold text-emerald-900 mb-2 flex items-center gap-2">
                <span className="bg-emerald-600 text-white rounded-lg p-1 w-8 h-8 flex items-center justify-center font-black shadow-sm">#</span>
                {title}
            </h3>
            <p className="text-emerald-800 text-sm mb-6 bg-white/50 backdrop-blur-sm shadow-sm inline-block px-3 py-1 rounded-full border border-emerald-200/50 font-medium">
                Initial Estate: <span className="font-mono text-emerald-700">{estateValue}</span>
            </p>

            <div className="space-y-6 relative pl-6 border-l-2 border-emerald-200/50 ml-2">
                {steps.map((step, idx) => (
                    <div key={idx} className="relative group">
                        <span className="absolute -left-[33px] bg-white border-2 border-emerald-200 text-emerald-300 w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs group-hover:bg-emerald-500 group-hover:text-white group-hover:border-emerald-500 transition-all">
                            {step.step}
                        </span>

                        <div className="bg-white p-4 rounded-xl border border-emerald-100 shadow-sm hover:shadow-md transition-shadow">
                            <h4 className="font-bold text-emerald-800 text-lg mb-1">{step.title}</h4>
                            <p className="text-gray-600 text-sm mb-3 leading-relaxed">{step.details}</p>

                            {step.heirs && (
                                <div className="space-y-2 pt-3 border-t border-emerald-50">
                                    {step.heirs.map((heir, hIdx) => (
                                        <div key={hIdx} className="flex justify-between items-center text-sm bg-emerald-50/30 p-2 rounded hover:bg-emerald-50 transition-colors">
                                            <span className="font-medium text-gray-700">{heir.name}</span>
                                            <div className="flex items-center gap-3">
                                                <span className="bg-white/80 px-2 py-0.5 rounded text-xs text-gray-400 font-mono shadow-sm">{heir.share}</span>
                                                <span className="font-bold text-emerald-700 font-mono">{heir.amount}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

// Simple utility function since I cannot import from lib/utils if it doesn't exist
// Actually I won't use cn() here to avoid potential missing file issues.
