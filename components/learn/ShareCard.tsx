
import React from 'react';

interface HeirProps {
    heirName: string;
    arabicName: string;
    icon?: React.ReactNode;
    rules: {
        condition: string;
        share: string;
        example?: { total: number; share: number };
    }[];
}

export default function ShareCard({ heirName, arabicName, rules }: HeirProps) {
    return (
        <div className="bg-white rounded-xl border border-emerald-100 shadow-sm p-6 relative overflow-hidden group hover:border-emerald-300 transition-colors">
            <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:opacity-10 transition-opacity">
                {/* Optional: Add Islamic geometric pattern or icon here */}
                {/* <div className="text-4xl">🕌</div> */}
            </div>

            <h3 className="text-lg font-bold text-emerald-900 mb-1 flex items-center justify-between">
                <span>{heirName}</span>
                <span className="font-amiri text-2xl text-emerald-700/20">{arabicName}</span>
            </h3>

            <div className="space-y-4 mt-4">
                {rules.map((rule, idx) => (
                    <div key={idx} className="bg-emerald-50/50 p-3 rounded-lg border border-emerald-100/50">
                        <div className="flex justify-between items-center mb-1">
                            <span className="font-bold text-emerald-700 font-mono text-lg bg-white px-2 py-0.5 rounded shadow-sm border border-emerald-100">
                                {rule.share}
                            </span>
                            <span className="text-xs text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-full uppercase tracking-wider font-bold">Rule</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-2 leading-snug">
                            {rule.condition}
                        </p>

                        {rule.example && (
                            <div className="mt-3 text-xs bg-white p-2 rounded border border-gray-100 flex justify-between text-gray-500">
                                <span>Example: Total {rule.example.total}</span>
                                <span>→ Gets {rule.example.share}</span>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
