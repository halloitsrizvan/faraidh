import { BookOpen, Scale, Calculator } from 'lucide-react';

const features = [
    {
        icon: BookOpen,
        title: "Classical Fiqh Basis",
        description: "Rules derived directly from authentic Shafi’i texts and scholarship."
    },
    {
        icon: Scale,
        title: "Shafi’i Logic Engine",
        description: "Precise algorithms handling complex cases like Awul and Radd."
    },
    {
        icon: Calculator,
        title: "Step-by-Step Breakdown",
        description: "Understand the 'why' behind every share with detailed explanations."
    }
];

export default function Features() {
    return (
        <section className="py-20 bg-white" id="features">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid gap-8 md:grid-cols-3">
                    {features.map((feature, index) => (
                        <div key={index} className="card flex flex-col items-center text-center p-8 space-y-4">
                            <div className="p-3 bg-green-50 rounded-full">
                                <feature.icon className="h-8 w-8 text-primary" />
                            </div>
                            <h3 className="text-xl font-bold text-primary">{feature.title}</h3>
                            <p className="text-gray-600">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
