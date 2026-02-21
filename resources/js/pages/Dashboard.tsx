import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/AppLayout';

export default function Dashboard() {
    return (
        <AppLayout>
            <Head title="Account - Rangla Charkha" />
            <div className="container mx-auto px-6 py-16">
                <h1 className="font-serif text-4xl font-light text-[#f5f0eb] mb-10 animate-fade-in-up">My Account</h1>
                <p className="text-white/70 animate-fade-in-up animate-stagger-1">Welcome! You're logged in.</p>
                <div className="mt-8 flex flex-wrap gap-4">
                    <Link href="/track" className="inline-flex items-center gap-2 bg-[#c8a97e] text-black px-6 py-3 rounded-full font-semibold hover:bg-[#e8c99e] transition animate-fade-in-up animate-stagger-2">
                        Track Orders
                    </Link>
                    <Link href="/wishlist" className="inline-flex items-center gap-2 border border-[#c8a97e] text-[#c8a97e] px-6 py-3 rounded-full font-semibold hover:bg-[#c8a97e]/10 transition animate-fade-in-up animate-stagger-3">
                        Wishlist
                    </Link>
                </div>
            </div>
        </AppLayout>
    );
}
