import { Head, Link, useForm } from '@inertiajs/react';

interface Props {
    status?: string;
    canResetPassword?: boolean;
}

export default function Login({ status, canResetPassword }: Props) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/login', { onFinish: () => reset('password') });
    };

    return (
        <>
            <Head title="Log in - Rangla Charkha" />
            <div className="min-h-screen bg-[#0d0d0d] text-[#f5f0eb] flex flex-col items-center justify-center px-6 py-12">
                <div className="w-full max-w-md">
                    <Link href="/" className="flex justify-center mb-10">
                        <img src="/images/logo.png" alt="Rangla Charkha" className="h-24 w-auto" />
                    </Link>
                    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-8 shadow-xl backdrop-blur-sm">
                        <h1 className="font-serif text-2xl font-light text-[#f5f0eb] mb-2">Welcome back</h1>
                        <p className="text-white/50 text-sm mb-6">Sign in to your account.</p>
                        {status && (
                            <div className="mb-4 rounded-lg bg-[rgba(200,169,126,0.15)] border border-[rgba(200,169,126,0.3)] px-4 py-3 text-sm text-[#c8a97e]">
                                {status}
                            </div>
                        )}
                        <form onSubmit={submit} className="space-y-5">
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-white/80 mb-2">Email</label>
                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={data.email}
                                    autoComplete="username"
                                    onChange={(e) => setData('email', e.target.value)}
                                    className="w-full rounded-xl border border-white/[0.12] bg-white/[0.05] px-4 py-3 text-[#f5f0eb] placeholder-white/30 focus:border-[#c8a97e] focus:ring-1 focus:ring-[#c8a97e] focus:outline-none transition"
                                />
                                {errors.email && <p className="mt-2 text-sm text-red-400">{errors.email}</p>}
                            </div>
                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-white/80 mb-2">Password</label>
                                <input
                                    id="password"
                                    type="password"
                                    name="password"
                                    value={data.password}
                                    autoComplete="current-password"
                                    onChange={(e) => setData('password', e.target.value)}
                                    className="w-full rounded-xl border border-white/[0.12] bg-white/[0.05] px-4 py-3 text-[#f5f0eb] placeholder-white/30 focus:border-[#c8a97e] focus:ring-1 focus:ring-[#c8a97e] focus:outline-none transition"
                                />
                                {errors.password && <p className="mt-2 text-sm text-red-400">{errors.password}</p>}
                            </div>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    name="remember"
                                    checked={data.remember}
                                    onChange={(e) => setData('remember', e.target.checked)}
                                    className="rounded border-white/30 bg-white/5 text-[#c8a97e] focus:ring-[#c8a97e]"
                                />
                                <span className="text-sm text-white/60">Remember me</span>
                            </label>
                            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                                {canResetPassword && (
                                    <Link href="/forgot-password" className="text-sm text-white/50 hover:text-[#c8a97e] transition">
                                        Forgot your password?
                                    </Link>
                                )}
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full sm:w-auto bg-[#c8a97e] text-[#0a0a0a] font-semibold px-8 py-3 rounded-xl hover:bg-[#e8c99e] disabled:opacity-50 transition"
                                >
                                    {processing ? 'Signing in…' : 'Log in'}
                                </button>
                            </div>
                        </form>
                        <p className="mt-6 text-center text-sm text-white/50">
                            Don&apos;t have an account? <Link href="/register" className="text-[#c8a97e] font-medium hover:text-[#e8c99e] transition">Sign up</Link>
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
