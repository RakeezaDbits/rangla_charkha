import { Head } from '@inertiajs/react';
import AppLayout from '../../layouts/AppLayout';
import { usePremiumEffects } from '@/hooks/usePremiumEffects';

export default function OrderTrack({ order }: { order: { order_number: string; status: string; total: string; tracking_number: string | null; created_at: string; items: { product_name: string; quantity: number; price: string; product_image_url: string | null }[] } }) {
    usePremiumEffects([order.items.length]);
    return (
        <AppLayout>
            <Head title={`Order ${order.order_number} - Rangla Charkha`} />
            <section className="relative py-20 md:py-[100px] px-6 md:px-12 bg-[#0a0a0a] overflow-hidden min-h-[70vh]">
                <div className="premium-glow premium-glow-gold absolute top-1/2 -right-20 w-[280px] h-[280px] -translate-y-1/2 opacity-[0.1]" aria-hidden />
                <div className="max-w-2xl mx-auto relative z-10">
                    <div className="premium-section-reveal">
                        <h1 className="section-title font-serif text-4xl font-light text-[#f5f0eb] mb-2">Order #{order.order_number}</h1>
                        <p className="text-white/60 mb-2">Status: <span className="text-[#DC5960] capitalize font-medium">{order.status}</span></p>
                        {order.tracking_number && <p className="text-white/80 mb-8">Tracking: <span className="text-[#DC5960]">{order.tracking_number}</span></p>}
                    </div>
                    <div className="space-y-4 mb-8">
                        {order.items.map((item, i) => (
                            <div key={i} className="premium-order-card flex gap-4 premium-section-reveal" style={{ transitionDelay: `${0.05 + i * 0.05}s` }}>
                                {item.product_image_url && <img src={item.product_image_url} alt="" className="w-16 h-20 object-cover rounded-lg shrink-0" />}
                                <div className="min-w-0">
                                    <p className="font-medium text-[#f5f0eb]">{item.product_name}</p>
                                    <p className="text-sm text-white/60">Qty: {item.quantity} × Rs {item.price}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <p className="text-xl font-serif font-light text-[#DC5960] premium-section-reveal">Total: Rs {order.total}</p>
                </div>
            </section>
        </AppLayout>
    );
}
