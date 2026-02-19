import { Users, FileText, PieChart } from 'lucide-react';

const steps = [
    {
        icon: Users,
        title: "1. Select Heirs",
        description: "Choose surviving relatives from our comprehensive list."
    },
    {
        icon: FileText,
        title: "2. Apply Fiqh Rules",
        description: "Our engine filters eligibility based on Islamic law."
    },
    {
        icon: PieChart,
        title: "3. View Distribution",
        description: "See exact shares in fractions and percentage visualisations."
    }
];

export default function HowItWorks() {
    return (
        <section className="py-20 bg-gray-50" id="how-it-works">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-primary sm:text-4xl">How It Works</h2>
                    <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
                        A simple process designed to provide clarity and accuracy in inheritance division.
                    </p>
                </div>
                <div className="grid gap-12 md:grid-cols-3 relative">
                    <div className="absolute top-1/2 left-0 w-full h-0.5 bg-green-100 -z-10 hidden md:block transform -translate-y-1/2" />
                    {steps.map((step, index) => (
                        <div key={index} className="flex flex-col items-center text-center space-y-4">
                            <div className="relative z-10 p-4 bg-white border-2 border-primary rounded-full shadow-sm">
                                <step.icon className="h-8 w-8 text-primary" />
                            </div>
                            <h3 className="text-xl font-bold text-primary">{step.title}</h3>
                            <p className="text-gray-600 max-w-xs">{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
