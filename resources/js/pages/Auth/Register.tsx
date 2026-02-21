import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/register', { onFinish: () => reset('password', 'password_confirmation') });
    };

    return (
        <>
            <Head title="Register - Rangla Charkha" />
            <div className="min-h-screen bg-[#0d0d0d] text-[#f5f0eb] flex flex-col items-center justify-center px-6 py-12">
                <div className="w-full max-w-md">
                    <Link href="/" className="flex justify-center mb-10">
                        <img src="/images/logo.png" alt="Rangla Charkha" className="h-24 w-auto" />
                    </Link>
                    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-8 shadow-xl backdrop-blur-sm">
                        <h1 className="font-serif text-2xl font-light text-[#f5f0eb] mb-2">Create account</h1>
                        <p className="text-white/50 text-sm mb-6">Join Rangla Charkha to shop and track orders.</p>
                        <form onSubmit={submit} className="space-y-5">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-white/80 mb-2">
                                    Name
                                </label>
                                <input
                                    id="name"
                                    type="text"
                                    name="name"
                                    value={data.name}
                                    autoComplete="name"
                                    required
                                    onChange={(e) => setData('name', e.target.value)}
                                    className="w-full rounded-xl border border-white/[0.12] bg-white/[0.05] px-4 py-3 text-[#f5f0eb] placeholder-white/30 focus:border-[#DC5960] focus:ring-1 focus:ring-[#DC5960] focus:outline-none transition"
                                />
                                {errors.name && <p className="mt-2 text-sm text-red-400">{errors.name}</p>}
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-white/80 mb-2">
                                    Email
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={data.email}
                                    autoComplete="username"
                                    required
                                    onChange={(e) => setData('email', e.target.value)}
                                    className="w-full rounded-xl border border-white/[0.12] bg-white/[0.05] px-4 py-3 text-[#f5f0eb] placeholder-white/30 focus:border-[#DC5960] focus:ring-1 focus:ring-[#DC5960] focus:outline-none transition"
                                />
                                {errors.email && <p className="mt-2 text-sm text-red-400">{errors.email}</p>}
                            </div>
                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-white/80 mb-2">
                                    Password
                                </label>
                                <input
                                    id="password"
                                    type="password"
                                    name="password"
                                    value={data.password}
                                    autoComplete="new-password"
                                    required
                                    onChange={(e) => setData('password', e.target.value)}
                                    className="w-full rounded-xl border border-white/[0.12] bg-white/[0.05] px-4 py-3 text-[#f5f0eb] placeholder-white/30 focus:border-[#DC5960] focus:ring-1 focus:ring-[#DC5960] focus:outline-none transition"
                                />
                                {errors.password && <p className="mt-2 text-sm text-red-400">{errors.password}</p>}
                            </div>
                            <div>
                                <label htmlFor="password_confirmation" className="block text-sm font-medium text-white/80 mb-2">
                                    Confirm password
                                </label>
                                <input
                                    id="password_confirmation"
                                    type="password"
                                    name="password_confirmation"
                                    value={data.password_confirmation}
                                    autoComplete="new-password"
                                    required
                                    onChange={(e) => setData('password_confirmation', e.target.value)}
                                    className="w-full rounded-xl border border-white/[0.12] bg-white/[0.05] px-4 py-3 text-[#f5f0eb] placeholder-white/30 focus:border-[#DC5960] focus:ring-1 focus:ring-[#DC5960] focus:outline-none transition"
                                />
                                {errors.password_confirmation && (
                                    <p className="mt-2 text-sm text-red-400">{errors.password_confirmation}</p>
                                )}
                            </div>
                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full bg-[#DC5960] text-[#0a0a0a] font-semibold py-3 rounded-xl hover:bg-[#e87a80] disabled:opacity-50 transition"
                            >
                                {processing ? 'Creating account…' : 'Register'}
                            </button>
                        </form>
                        <p className="mt-6 text-center text-sm text-white/50">
                            Already have an account?{' '}
                            <Link href="/login" className="text-[#DC5960] font-medium hover:text-[#e87a80] transition">
                                Log in
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
