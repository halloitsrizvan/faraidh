import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Info } from "lucide-react";

export default function About() {
    return (
        <main className="min-h-screen bg-slate-50 flex flex-col">
            <Navbar />
            <div className="flex-grow container mx-auto px-4 py-20 text-center">
                <div className="flex justify-center mb-6">
                    <div className="p-4 bg-green-100 rounded-full">
                        <Info className="h-10 w-10 text-primary" />
                    </div>
                </div>
                <h1 className="text-4xl font-bold text-primary mb-6">About Faraidh</h1>
                <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                    Our mission is to revive the science of inheritance (Ilm al-Faraidh) and make it accessible to every Muslim.
                </p>
                <div className="mx-auto max-w-3xl text-left bg-white p-8 rounded-2xl shadow-sm border border-gray-100 space-y-4">
                    <h2 className="text-2xl font-bold text-primary">Our Vision</h2>
                    <p className="text-gray-700 leading-relaxed">
                        Inheritance law is described by the Prophet (ﷺ) as "half of knowledge". Yet, it is often neglected or misunderstood.
                        Faraidh aims to bridge this gap by providing a reliable, Shafi’i-based platform for learning and calculation.
                    </p>
                    <h2 className="text-2xl font-bold text-primary mt-6">Why Shafi’i?</h2>
                    <p className="text-gray-700 leading-relaxed">
                        While the core principles of inheritance are shared across the four Sunni madhhabs, there are nuances in complex cases (such as Radd, Dhawil Arham, and specific exclusions).
                        To ensure precision, we have built our engine strictly following the Shafi’i school of jurisprudence.
                    </p>
                </div>
            </div>
            <Footer />
        </main>
    );
}
