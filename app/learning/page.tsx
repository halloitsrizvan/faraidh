import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BookOpen } from "lucide-react";

export default function Learning() {
    return (
        <main className="min-h-screen bg-slate-50 flex flex-col">
            <Navbar />
            <div className="flex-grow container mx-auto px-4 py-20 text-center">
                <div className="flex justify-center mb-6">
                    <div className="p-4 bg-green-100 rounded-full">
                        <BookOpen className="h-10 w-10 text-primary" />
                    </div>
                </div>
                <h1 className="text-4xl font-bold text-primary mb-6">Learning Center</h1>
                <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                    Comprehensive resources on Ilm al-Faraidh, including tutorials, diagrams, and historical context from the Shafi’i tradition.
                </p>
                <div className="mx-auto max-w-md p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                    <h2 className="text-xl font-bold mb-2">Coming Soon</h2>
                    <p className="text-gray-500">We are currently curating the curriculum. Check back shortly.</p>
                </div>
            </div>
            <Footer />
        </main>
    );
}
