
"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

interface AccordionProps {
    title: string;
    children: React.ReactNode;
    defaultOpen?: boolean;
}

export default function Accordion({ title, children, defaultOpen = false }: AccordionProps) {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    return (
        <div className="border border-emerald-100 rounded-xl bg-white overflow-hidden shadow-sm transition-all hover:shadow-md mb-4 last:mb-0">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full px-6 py-4 flex items-center justify-between text-left bg-white hover:bg-emerald-50/30 transition-colors"
                aria-expanded={isOpen}
            >
                <span className="font-semibold text-emerald-900 text-lg">{title}</span>
                {isOpen ? (
                    <ChevronUp className="h-5 w-5 text-emerald-600" />
                ) : (
                    <ChevronDown className="h-5 w-5 text-emerald-400" />
                )}
            </button>

            {isOpen && (
                <div className="px-6 py-4 border-t border-emerald-50 bg-emerald-50/10 text-gray-700 leading-relaxed">
                    {children}
                </div>
            )}
        </div>
    );
}
