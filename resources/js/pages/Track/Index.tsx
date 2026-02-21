import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/AppLayout';
import { usePremiumEffects } from '@/hooks/usePremiumEffects';

export default function TrackIndex() {
    usePremiumEffects([]);
    const { data, setData, post, processing, errors } = useForm({
        order_number: '',
    });

    return (
        <AppLayout>
            <Head title="Track Order - Rangla Charkha" />
            <section className="relative py-20 md:py-[100px] px-6 md:px-12 bg-[#0a0a0a] overflow-hidden min-h-[70vh]">
                <div className="premium-glow premium-glow-gold absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] opacity-[0.08]" aria-hidden />
                <div className="max-w-xl mx-auto relative z-10">
                    <h1 className="section-title font-serif text-4xl font-light text-[#f5f0eb] mb-3 premium-section-reveal">Track your order</h1>
                    <p className="text-white/45 text-sm mb-10 premium-section-reveal">Enter your order number to see status and delivery details.</p>
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            post('/track');
                        }}
                        className="space-y-6 premium-section-reveal"
                    >
                        <div className="premium-track-card p-8">
                            <div className="space-y-6">
                                <div>
                                    <label htmlFor="order_number" className="block text-sm font-medium text-white/80 mb-2">
                                        Order number
                                    </label>
                                    <input
                                        id="order_number"
                                        type="text"
                                        value={data.order_number}
                                        onChange={(e) => setData('order_number', e.target.value)}
                                        placeholder="e.g. RC-123456"
                                        className="premium-track-input"
                                    />
                                    {errors.order_number && (
                                        <p className="mt-2 text-sm text-red-400">{errors.order_number}</p>
                                    )}
                                </div>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="premium-track-btn disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:transform-none"
                                >
                                    {processing ? 'Checking…' : 'Track order'}
                                </button>
                            </div>
                        </div>
                        <p className="text-white/40 text-sm text-center">
                            Find your order number in the confirmation email we sent after checkout.
                        </p>
                    </form>
                </div>
            </section>
        </AppLayout>
    );
}
