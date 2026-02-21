import { useEffect, useRef } from 'react';

const GCOLS = ['rgba(200,169,126,', 'rgba(232,201,158,', 'rgba(180,140,100,'];
const RAY_COUNT = 8;

class Particle {
    w: number;
    h: number;
    x: number;
    y: number;
    vx: number;
    vy: number;
    s: number;
    a: number;
    ad: number;
    c: string;

    constructor(w: number, h: number) {
        this.w = w;
        this.h = h;
        this.reset();
    }

    reset() {
        this.x = Math.random() * this.w;
        this.y = Math.random() * this.h;
        this.vx = (Math.random() - 0.5) * 0.45;
        this.vy = (Math.random() - 0.5) * 0.45 - 0.08;
        this.s = Math.random() * 1.6 + 0.3;
        this.a = Math.random() * 0.5 + 0.1;
        this.ad = (Math.random() > 0.5 ? 1 : -1) * 0.004;
        this.c = GCOLS[~~(Math.random() * GCOLS.length)];
    }

    update(pmx: number, pmy: number) {
        this.x += this.vx;
        this.y += this.vy;
        this.a += this.ad;
        if (this.a > 0.65 || this.a < 0.05) this.ad *= -1;
        if (this.y < -10 || this.x < -10 || this.x > this.w + 10) this.reset();
        const dx = this.x - pmx;
        const dy = this.y - pmy;
        const d = Math.hypot(dx, dy);
        if (d < 130) {
            this.x += (dx / d) * 0.7;
            this.y += (dy / d) * 0.7;
        }
    }

    draw(ctx: CanvasRenderingContext2D) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.s, 0, Math.PI * 2);
        ctx.fillStyle = this.c + this.a + ')';
        ctx.shadowBlur = this.s * 5;
        ctx.shadowColor = this.c + '0.6)';
        ctx.fill();
        ctx.shadowBlur = 0;
    }
}

export default function ParticleRaysBg() {
    const pCanvasRef = useRef<HTMLCanvasElement>(null);
    const rCanvasRef = useRef<HTMLCanvasElement>(null);
    const pmx = useRef(0);
    const pmy = useRef(0);
    const rayRot = useRef(0);

    useEffect(() => {
        const pC = pCanvasRef.current;
        const rC = rCanvasRef.current;
        if (!pC || !rC) return;

        const pX = pC.getContext('2d');
        const rX = rC.getContext('2d');
        if (!pX || !rX) return;

        let W = window.innerWidth;
        let H = window.innerHeight;

        const resize = () => {
            W = pC.width = rC.width = window.innerWidth;
            H = pC.height = rC.height = window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize);

        const parts = Array.from({ length: 150 }, () => new Particle(W, H));

        const onMouseMove = (e: MouseEvent) => {
            pmx.current = e.clientX;
            pmy.current = e.clientY;
        };
        window.addEventListener('mousemove', onMouseMove);

        const drawRays = () => {
            rX.clearRect(0, 0, W, H);
            const cx = W * 0.62;
            const cy = H * 0.38;
            rayRot.current += 0.0007;
            for (let i = 0; i < RAY_COUNT; i++) {
                const ang = i * (Math.PI * 2 / RAY_COUNT) + rayRot.current + Math.sin(Date.now() * 0.0005 + i) * 0.12;
                const len = Math.max(W, H) * 1.6;
                const w = 50 + Math.sin(Date.now() * 0.0008 + i * 1.4) * 25;
                const a = 0.018 + Math.sin(Date.now() * 0.0005 + i * 0.9) * 0.01;
                rX.save();
                rX.translate(cx, cy);
                rX.rotate(ang);
                const g = rX.createLinearGradient(0, 0, len, 0);
                g.addColorStop(0, `rgba(200,169,126,${a * 3})`);
                g.addColorStop(0.35, `rgba(200,169,126,${a})`);
                g.addColorStop(1, 'rgba(200,169,126,0)');
                rX.fillStyle = g;
                rX.beginPath();
                rX.moveTo(0, -w / 2);
                rX.lineTo(len, -w * 1.8);
                rX.lineTo(len, w * 1.8);
                rX.lineTo(0, w / 2);
                rX.closePath();
                rX.fill();
                rX.restore();
            }
        };

        let raf: number;
        const anim = () => {
            pX.clearRect(0, 0, W, H);
            for (let i = 0; i < parts.length; i++) {
                for (let j = i + 1; j < parts.length; j++) {
                    const dx = parts[i].x - parts[j].x;
                    const dy = parts[i].y - parts[j].y;
                    const d = Math.hypot(dx, dy);
                    if (d < 85) {
                        pX.beginPath();
                        pX.moveTo(parts[i].x, parts[i].y);
                        pX.lineTo(parts[j].x, parts[j].y);
                        pX.strokeStyle = `rgba(200,169,126,${(1 - d / 85) * 0.07})`;
                        pX.lineWidth = 0.5;
                        pX.stroke();
                    }
                }
                parts[i].update(pmx.current, pmy.current);
                parts[i].draw(pX);
            }
            drawRays();
            raf = requestAnimationFrame(anim);
        };
        raf = requestAnimationFrame(anim);

        return () => {
            window.removeEventListener('resize', resize);
            window.removeEventListener('mousemove', onMouseMove);
            cancelAnimationFrame(raf);
        };
    }, []);

    return (
        <>
            <canvas ref={pCanvasRef} className="fixed inset-0 z-0 pointer-events-none" aria-hidden />
            <canvas ref={rCanvasRef} className="fixed inset-0 z-[1] pointer-events-none opacity-35" aria-hidden />
        </>
    );
}
