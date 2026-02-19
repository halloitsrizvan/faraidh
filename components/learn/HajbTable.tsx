
interface BlockingRule {
    heir: string;
    blockedBy: string[];
}

export default function HajbTable({ rules }: { rules: BlockingRule[] }) {
    return (
        <div className="overflow-x-auto rounded-xl border border-red-100 shadow-sm">
            <table className="w-full text-left text-sm">
                <thead>
                    <tr className="border-b border-red-200/50 bg-red-50/50 text-red-900 font-bold uppercase tracking-wider text-xs">
                        <th className="px-6 py-4">Heir (The Blocked)</th>
                        <th className="px-6 py-4">Blocked By (The Blocker)</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-red-100/50 bg-white">
                    {rules.map((rule, idx) => (
                        <tr key={idx} className="hover:bg-red-50/30 transition-colors">
                            <td className="px-6 py-4 font-medium text-gray-800 capitalize">{rule.heir}</td>
                            <td className="px-6 py-4 text-red-600 font-medium">
                                {rule.blockedBy.map((blocker, bIdx) => (
                                    <span key={bIdx} className="inline-block bg-red-100 px-2 py-1 rounded mr-2 mb-1 text-xs uppercase tracking-wide border border-red-200/50 shadow-sm">
                                        {blocker}
                                    </span>
                                ))}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
