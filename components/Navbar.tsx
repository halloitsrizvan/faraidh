import Link from 'next/link';
import { Menu } from 'lucide-react';

export default function Navbar() {
    return (
        <nav className="sticky top-0 z-50 w-full border-b border-green-50 bg-white/80 backdrop-blur-md">
            <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
                <Link href="/" className="flex items-center gap-2 text-xl font-bold text-primary">
                    Faraidh
                </Link>
                <div className="hidden items-center gap-6 md:flex">
                    <Link href="/learn" className="text-sm font-medium text-gray-600 transition-colors hover:text-primary">
                        Learn
                    </Link>
                    <Link href="/calculator" className="text-sm font-medium text-gray-600 transition-colors hover:text-primary">
                        Calculator
                    </Link>
                    <Link href="/about" className="text-sm font-medium text-gray-600 transition-colors hover:text-primary">
                        About
                    </Link>
                </div>
                <button className="flex items-center justify-center p-2 text-gray-600 md:hidden">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Toggle menu</span>
                </button>
            </div>
        </nav>
    );
}
