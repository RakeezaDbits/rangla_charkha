import { createContext, useCallback, useContext, useState } from 'react';

interface ToastMsg {
    id: number;
    message: string;
}

interface ToastContextType {
    show: (message: string) => void;
}

const ToastContext = createContext<ToastContextType | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
    const [toasts, setToasts] = useState<ToastMsg[]>([]);

    const show = useCallback((message: string) => {
        const id = Date.now();
        setToasts((prev) => [...prev, { id, message }]);
        setTimeout(() => {
            setToasts((prev) => prev.filter((t) => t.id !== id));
        }, 3000);
    }, []);

    return (
        <ToastContext.Provider value={{ show }}>
            {children}
            <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[9999] flex flex-col gap-2 pointer-events-none">
                {toasts.map((t) => (
                    <div
                        key={t.id}
                        className="px-5 py-3 rounded-xl bg-[#1a1a1a] border border-[#DC5960]/30 text-[#f5f0eb] text-sm font-medium shadow-2xl shadow-black/50 animate-toast-in flex items-center gap-2"
                    >
                        <svg className="w-5 h-5 text-[#DC5960] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {t.message}
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
}

export function useToast() {
    const ctx = useContext(ToastContext);
    return ctx ?? { show: () => {} };
}
