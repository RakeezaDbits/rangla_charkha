import { Head, router, useForm } from '@inertiajs/react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useState, useEffect } from 'react';
import AppLayout from '../../layouts/AppLayout';

const stripePromise = (key: string | null) => (key ? loadStripe(key) : null);

function PaymentSection({ stripeKey, clientSecret, isSimple }: { stripeKey: string | null; clientSecret: string | null; isSimple?: boolean }) {
    return (
        <div className="mt-4">
            <p className="text-white/80 text-sm mb-3">Pay with Card</p>
            {stripeKey && (
                <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                    {clientSecret && !isSimple ? <PaymentElement options={{ layout: 'tabs' }} /> : <p className="text-white/50 text-sm">Loading payment form...</p>}
                </div>
            )}
        </div>
    );
}

function CheckoutFormSimple({
    items,
    grandTotal,
    formData,
    setFormData,
    errors,
    stripeKey,
    clientSecret,
}: {
    items: { id: string; product: { name: string; effective_price: number }; quantity: number; subtotal: number }[];
    grandTotal: number;
    formData: { name: string; email: string; phone: string; address: string; city: string; payment_method: string };
    setFormData: (fn: (d: typeof formData) => typeof formData) => void;
    errors: Record<string, string>;
    stripeKey: string | null;
    clientSecret: string | null;
}) {
    const canSubmit = stripeKey && clientSecret;
    return (
        <form onSubmit={(e) => e.preventDefault()} className="grid md:grid-cols-2 gap-12">
            <div>
                <h2 className="text-lg font-medium mb-4">Shipping Details</h2>
                <div className="space-y-4">
                    <input type="text" placeholder="Name" value={formData.name} onChange={(e) => setFormData((d) => ({ ...d, name: e.target.value }))} className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:border-[#DC5960] focus:ring-1 focus:ring-[#DC5960] focus:outline-none" required />
                    {errors.name && <p className="text-red-400 text-sm">{errors.name}</p>}
                    <input type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData((d) => ({ ...d, email: e.target.value }))} className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:border-[#DC5960] focus:ring-1 focus:ring-[#DC5960] focus:outline-none" required />
                    {errors.email && <p className="text-red-400 text-sm">{errors.email}</p>}
                    <input type="tel" placeholder="Phone" value={formData.phone} onChange={(e) => setFormData((d) => ({ ...d, phone: e.target.value }))} className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:border-[#DC5960] focus:ring-1 focus:ring-[#DC5960] focus:outline-none" required />
                    {errors.phone && <p className="text-red-400 text-sm">{errors.phone}</p>}
                    <textarea placeholder="Address" value={formData.address} onChange={(e) => setFormData((d) => ({ ...d, address: e.target.value }))} rows={3} className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:border-[#DC5960] focus:ring-1 focus:ring-[#DC5960] focus:outline-none" required />
                    {errors.address && <p className="text-red-400 text-sm">{errors.address}</p>}
                    <input type="text" placeholder="City" value={formData.city} onChange={(e) => setFormData((d) => ({ ...d, city: e.target.value }))} className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:border-[#DC5960] focus:ring-1 focus:ring-[#DC5960] focus:outline-none" />
                </div>
                <h2 className="text-lg font-medium mt-8 mb-4">Payment</h2>
                <PaymentSection stripeKey={stripeKey} clientSecret={clientSecret} isSimple />
            </div>
            <div>
                <div className="bg-white/5 rounded-lg p-6 border border-white/10">
                    <h2 className="text-lg font-medium mb-4">Order Summary</h2>
                    {items.map((item) => (
                        <div key={item.id} className="flex justify-between py-2 text-sm">
                            <span>{item.product.name} x {item.quantity}</span>
                            <span>Rs {item.subtotal.toLocaleString()}</span>
                        </div>
                    ))}
                    <div className="flex justify-between py-2 text-sm border-t border-white/10 mt-2"><span>Shipping</span><span>Rs 200</span></div>
                    <div className="flex justify-between py-2 font-semibold text-lg mt-2"><span>Total</span><span>Rs {grandTotal.toLocaleString()}</span></div>
                    <button type="button" disabled className="w-full mt-6 bg-[#DC5960] text-black py-3 rounded-full font-semibold opacity-50 cursor-not-allowed">{canSubmit ? 'Place Order' : 'Loading...'}</button>
                </div>
            </div>
        </form>
    );
}

function CheckoutFormInner({
    items,
    grandTotal,
    stripeKey,
    formData,
    setFormData,
    errors,
    clientSecret,
}: {
    items: { id: string; product: { name: string; effective_price: number }; quantity: number; subtotal: number }[];
    grandTotal: number;
    stripeKey: string | null;
    formData: { name: string; email: string; phone: string; address: string; city: string; payment_method: string };
    setFormData: (fn: (d: typeof formData) => typeof formData) => void;
    errors: Record<string, string>;
    clientSecret: string | null;
}) {
    const stripe = useStripe();
    const elements = useElements();
    const [processing, setProcessing] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!stripe || !elements || !clientSecret) return;
        setProcessing(true);
        const { error } = await stripe.confirmPayment({
            elements,
            confirmParams: {
                return_url: window.location.origin + '/checkout',
                payment_method_data: {
                    billing_details: {
                        name: formData.name,
                        email: formData.email,
                        phone: formData.phone,
                        address: { line1: formData.address, city: formData.city },
                    },
                },
            },
        });
        if (error) {
            setProcessing(false);
            return;
        }
        const intent = await stripe.retrievePaymentIntent(clientSecret);
        const piId = (intent.paymentIntent as { id?: string })?.id;
        if (piId) {
            router.post('/checkout', { ...formData, payment_method: 'stripe', payment_intent_id: piId });
        }
        setProcessing(false);
    };

    return (
        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-12">
            <div>
                <h2 className="text-lg font-medium mb-4">Shipping Details</h2>
                <div className="space-y-4">
                    <input type="text" placeholder="Name" value={formData.name} onChange={(e) => setFormData((d) => ({ ...d, name: e.target.value }))} className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:border-[#DC5960] focus:ring-1 focus:ring-[#DC5960] focus:outline-none" required />
                    {errors.name && <p className="text-red-400 text-sm">{errors.name}</p>}
                    <input type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData((d) => ({ ...d, email: e.target.value }))} className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:border-[#DC5960] focus:ring-1 focus:ring-[#DC5960] focus:outline-none" required />
                    {errors.email && <p className="text-red-400 text-sm">{errors.email}</p>}
                    <input type="tel" placeholder="Phone" value={formData.phone} onChange={(e) => setFormData((d) => ({ ...d, phone: e.target.value }))} className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:border-[#DC5960] focus:ring-1 focus:ring-[#DC5960] focus:outline-none" required />
                    {errors.phone && <p className="text-red-400 text-sm">{errors.phone}</p>}
                    <textarea placeholder="Address" value={formData.address} onChange={(e) => setFormData((d) => ({ ...d, address: e.target.value }))} rows={3} className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:border-[#DC5960] focus:ring-1 focus:ring-[#DC5960] focus:outline-none" required />
                    {errors.address && <p className="text-red-400 text-sm">{errors.address}</p>}
                    <input type="text" placeholder="City" value={formData.city} onChange={(e) => setFormData((d) => ({ ...d, city: e.target.value }))} className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:border-[#DC5960] focus:ring-1 focus:ring-[#DC5960] focus:outline-none" />
                </div>
                <h2 className="text-lg font-medium mt-8 mb-4">Payment</h2>
                <PaymentSection stripeKey={stripeKey} clientSecret={clientSecret} isSimple={false} />
            </div>
            <div>
                <div className="bg-white/5 rounded-lg p-6 border border-white/10">
                    <h2 className="text-lg font-medium mb-4">Order Summary</h2>
                    {items.map((item) => (
                        <div key={item.id} className="flex justify-between py-2 text-sm">
                            <span>{item.product.name} x {item.quantity}</span>
                            <span>Rs {item.subtotal.toLocaleString()}</span>
                        </div>
                    ))}
                    <div className="flex justify-between py-2 text-sm border-t border-white/10 mt-2">
                        <span>Shipping</span>
                        <span>Rs 200</span>
                    </div>
                    <div className="flex justify-between py-2 font-semibold text-lg mt-2">
                        <span>Total</span>
                        <span>Rs {grandTotal.toLocaleString()}</span>
                    </div>
                    <button type="submit" disabled={processing} className="w-full mt-6 bg-[#DC5960] text-black py-3 rounded-full font-semibold hover:bg-[#e87a80] transition disabled:opacity-50">
                        {processing ? 'Processing...' : 'Place Order'}
                    </button>
                </div>
            </div>
        </form>
    );
}

export default function CheckoutIndex({
    items,
    total,
    stripeKey,
}: {
    items: { id: string; product: { name: string; effective_price: number }; quantity: number; subtotal: number }[];
    total: number;
    stripeKey: string | null;
}) {
    const shipping = 200;
    const grandTotal = total + shipping;
    const { data, setData, errors } = useForm({
        name: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        payment_method: 'stripe',
    });
    const [clientSecret, setClientSecret] = useState<string | null>(null);

    useEffect(() => {
        const token = (document.querySelector('meta[name="csrf-token"]') as HTMLMetaElement)?.content;
        fetch('/checkout/create-payment-intent', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json', 'X-Requested-With': 'XMLHttpRequest', 'X-CSRF-TOKEN': token || '' },
            body: JSON.stringify({ amount: grandTotal }),
        })
            .then((r) => r.json())
            .then((d) => setClientSecret(d.clientSecret ?? null))
            .catch(() => setClientSecret(null));
    }, [grandTotal]);

    const stripeOpts = clientSecret ? { clientSecret, appearance: { theme: 'night' as const } } : undefined;
    const showStripeForm = stripeKey && clientSecret;

    return (
        <AppLayout>
            <Head title="Checkout - Rangla Charkha" />
            <div className="max-w-4xl mx-auto px-6 py-16">
                <h1 className="font-['Cormorant_Garamond'] text-4xl font-light mb-10 animate-fade-in-up">Checkout</h1>
                {showStripeForm ? (
                    <Elements stripe={stripePromise(stripeKey)} options={stripeOpts}>
                        <CheckoutFormInner items={items} grandTotal={grandTotal} stripeKey={stripeKey} formData={data} setFormData={setData} errors={errors} clientSecret={clientSecret} />
                    </Elements>
                ) : (
                    <CheckoutFormSimple items={items} grandTotal={grandTotal} formData={data} setFormData={setData} errors={errors} stripeKey={stripeKey} clientSecret={clientSecret} />
                )}
            </div>
        </AppLayout>
    );
}
