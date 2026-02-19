import Link from 'next/link';

export default function Hero() {
    return (
        <section className="relative flex flex-col items-center justify-center px-4 py-20 text-center md:py-32 bg-gradient-to-b from-green-50/50 to-white">
            <div className="container mx-auto max-w-4xl space-y-8">
                <h1 className="text-4xl font-extrabold tracking-tight text-primary sm:text-5xl md:text-6xl lg:text-7xl">
                    Master Islamic Inheritance with Clarity
                </h1>
                <p className="mx-auto max-w-2xl text-lg text-gray-600 md:text-xl">
                    A Shafi’i-based learning and calculation platform inspired by classical fiqh.
                </p>
                <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                    <Link href="/learning" className="btn-primary">
                        Start Learning
                    </Link>
                    <Link href="/calculator" className="btn-secondary">
                        Open Calculator
                    </Link>
                </div>
            </div>
        </section>
    );
}
