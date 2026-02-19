import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-primary text-white py-12">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid gap-8 md:grid-cols-4">
                    <div className="space-y-4">
                        <h4 className="text-2xl font-bold text-white">Faraidh</h4>
                        <p className="text-green-100 text-sm">
                            Empowering the Ummah with accessible and reliable Islamic inheritance knowledge based on the Shafi’i Madhhab.
                        </p>
                    </div>
                    <div>
                        <h5 className="font-bold mb-4 text-white">Platform</h5>
                        <ul className="space-y-2 text-sm text-green-100">
                            <li><Link href="#learning" className="hover:text-white transition-colors">Learning</Link></li>
                            <li><Link href="#calculator" className="hover:text-white transition-colors">Calculator</Link></li>
                            <li><Link href="#about" className="hover:text-white transition-colors">About</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h5 className="font-bold mb-4 text-white">Legal</h5>
                        <ul className="space-y-2 text-sm text-green-100">
                            <li><Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Terms of Service</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Disclaimer</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h5 className="font-bold mb-4 text-white">Contact</h5>
                        <ul className="space-y-2 text-sm text-green-100">
                            <li>Email: contact@faraidh.com</li>
                            <li><Link href="#" className="hover:text-white transition-colors">Support Center</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 pt-8 border-t border-green-700 text-center text-sm text-green-200">
                    © {new Date().getFullYear()} Faraidh Platform. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
