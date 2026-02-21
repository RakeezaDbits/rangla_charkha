import { useEffect, useRef } from 'react';

export default function PremiumCursor() {
    const ringRef = useRef<HTMLDivElement>(null);
    const mx = useRef(0);
    const my = useRef(0);
    const rx = useRef(0);
    const ry = useRef(0);

    useEffect(() => {
        if (typeof window === 'undefined' || window.matchMedia('(max-width: 768px)').matches) return;

        const onMove = (e: MouseEvent) => {
            mx.current = e.clientX;
            my.current = e.clientY;
        };

        let raf: number;
        const tick = () => {
            rx.current += (mx.current - rx.current) * 0.4;
            ry.current += (my.current - ry.current) * 0.4;
            if (ringRef.current) {
                ringRef.current.style.left = `${rx.current}px`;
                ringRef.current.style.top = `${ry.current}px`;
            }
            raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);

        const hoverSelectors = 'a, button, .premium-cat-card, .premium-product-card, .hero-thumb';
        const onEnter = () => {
            if (ringRef.current) {
                ringRef.current.style.width = '60px';
                ringRef.current.style.height = '60px';
            }
        };
        const onLeave = () => {
            if (ringRef.current) {
                ringRef.current.style.width = '40px';
                ringRef.current.style.height = '40px';
            }
        };

        document.addEventListener('mousemove', onMove);
        document.querySelectorAll(hoverSelectors).forEach((el) => {
            el.addEventListener('mouseenter', onEnter);
            el.addEventListener('mouseleave', onLeave);
        });

        return () => {
            cancelAnimationFrame(raf);
            document.removeEventListener('mousemove', onMove);
            document.querySelectorAll(hoverSelectors).forEach((el) => {
                el.removeEventListener('mouseenter', onEnter);
                el.removeEventListener('mouseleave', onLeave);
            });
        };
    }, []);

    return (
        <div
            ref={ringRef}
            id="premium-cursor-ring"
            className="fixed top-0 left-0 w-10 h-10 rounded-full pointer-events-none z-[9998] border border-[rgba(200,169,126,0.5)] hidden md:block"
            style={{ transform: 'translate(-50%, -50%)' }}
            aria-hidden
        />
    );
}
