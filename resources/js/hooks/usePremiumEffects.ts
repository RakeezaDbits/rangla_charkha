import { useEffect } from 'react';

export function usePremiumEffects(deps: unknown[] = []) {
    useEffect(() => {
        const sro = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) e.target.classList.add('visible');
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
        );
        document.querySelectorAll('.premium-section-reveal').forEach((el) => sro.observe(el));
        return () => sro.disconnect();
    }, []);

    useEffect(() => {
        const co = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (!e.isIntersecting) return;
                    const el = e.target as HTMLElement;
                    const end = Number(el.dataset.count);
                    if (!end) return;
                    let v = 0;
                    const inc = end / 55;
                    const t = setInterval(() => {
                        v = Math.min(v + inc, end);
                        el.textContent = Math.round(v).toLocaleString() + '+';
                        if (v >= end) clearInterval(t);
                    }, 25);
                    co.unobserve(el);
                });
            },
            { threshold: 0.5 }
        );
        document.querySelectorAll('[data-count]').forEach((el) => co.observe(el));
        return () => co.disconnect();
    }, []);

    useEffect(() => {
        const handleTilt = (e: MouseEvent, card: Element) => {
            const r = card.getBoundingClientRect();
            const nx = (e.clientX - r.left - r.width / 2) / (r.width / 2);
            const ny = (e.clientY - r.top - r.height / 2) / (r.height / 2);
            const inner = card.querySelector('.premium-product-card-inner, .premium-cat-card-inner');
            if (inner instanceof HTMLElement) {
                inner.style.transform = `perspective(900px) rotateY(${nx * -12}deg) rotateX(${ny * 8}deg) translateZ(35px) translateY(-10px)`;
                inner.style.boxShadow = `${nx * -22}px ${ny * -22}px 70px rgba(0,0,0,.7),0 0 40px rgba(200,169,126,.14)`;
            }
        };
        const handleLeave = (card: Element) => {
            const inner = card.querySelector('.premium-product-card-inner, .premium-cat-card-inner');
            if (inner instanceof HTMLElement) {
                inner.style.transform = '';
                inner.style.boxShadow = '';
            }
        };

        const setupCards = () => {
            const cards = document.querySelectorAll('.premium-product-card, .premium-cat-card');
            const cleanups: (() => void)[] = [];
            cards.forEach((card) => {
                const onMove = (e: MouseEvent) => handleTilt(e, card);
                const onLeave = () => handleLeave(card);
                card.addEventListener('mousemove', onMove);
                card.addEventListener('mouseleave', onLeave);
                cleanups.push(() => {
                    card.removeEventListener('mousemove', onMove);
                    card.removeEventListener('mouseleave', onLeave);
                });
            });
            return cleanups;
        };

        const cleanups = setupCards();

        return () => {
            cleanups.forEach((fn) => fn());
        };
    }, deps);
}
