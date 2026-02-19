import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />

      {/* Call to Action Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-primary mb-6">Start Your Journey in Ilm al-Faraidh</h2>
          <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto">
            Learning inheritance law is a communal obligation (Fard Kifayah). Equip yourself with this essential knowledge today.
          </p>
          <Link href="#learning" className="px-10 py-4 rounded-full bg-primary text-white font-medium hover:bg-accent transition-colors shadow-lg active:scale-95 inline-block text-lg">
            Begin Learning
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
