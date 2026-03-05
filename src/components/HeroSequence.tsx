import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';

const TOTAL_FRAMES = 192;

// Build padded URLs: ezgif-frame-001.jpg … ezgif-frame-192.jpg
function frameUrl(i: number) {
    return `/seq/ezgif-frame-${String(i + 1).padStart(3, '0')}.jpg`;
}

export default function HeroSequence() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imagesRef = useRef<HTMLImageElement[]>([]);
    const [loaded, setLoaded] = useState(false);

    // ── Preload all frames ──────────────────────────────────────
    useEffect(() => {
        let done = 0;
        const imgs: HTMLImageElement[] = new Array(TOTAL_FRAMES);

        for (let i = 0; i < TOTAL_FRAMES; i++) {
            const img = new Image();
            img.src = frameUrl(i);
            img.onload = () => {
                done++;
                if (done === TOTAL_FRAMES) {
                    imagesRef.current = imgs;
                    setLoaded(true);
                }
            };
            img.onerror = () => {          // count errors too so we don't hang
                done++;
                if (done === TOTAL_FRAMES) {
                    imagesRef.current = imgs;
                    setLoaded(true);
                }
            };
            imgs[i] = img;
        }
    }, []);

    // ── Scroll tracking ─────────────────────────────────────────
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end'],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 80,
        damping: 18,
        restDelta: 0.001,
    });

    // ── Canvas sizing ────────────────────────────────────────────
    useEffect(() => {
        const resize = () => {
            const c = canvasRef.current;
            if (!c) return;
            c.width = window.innerWidth;
            c.height = window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize);
        return () => window.removeEventListener('resize', resize);
    }, []);

    // ── Draw frame on scroll ─────────────────────────────────────
    useEffect(() => {
        if (!loaded) return;

        const drawFrame = (progress: number) => {
            const canvas = canvasRef.current;
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            if (!ctx) return;

            const w = canvas.width;
            const h = canvas.height;

            // Map progress → frame index with cross-fade to next
            const raw = Math.max(0, Math.min(1, progress)) * (TOTAL_FRAMES - 1);
            const frameIdx = Math.floor(raw);
            const nextIdx = Math.min(frameIdx + 1, TOTAL_FRAMES - 1);
            const blend = raw - frameIdx;

            const imgs = imagesRef.current;
            if (!imgs[frameIdx]) return;

            // Helper: draw image cover-fit
            const drawCover = (img: HTMLImageElement, alpha: number) => {
                if (!img || !img.naturalWidth) return;
                ctx.globalAlpha = alpha;
                const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
                const sw = img.naturalWidth * scale;
                const sh = img.naturalHeight * scale;
                ctx.drawImage(img, (w - sw) / 2, (h - sh) / 2, sw, sh);
            };

            ctx.clearRect(0, 0, w, h);
            drawCover(imgs[frameIdx], 1);
            if (blend > 0.01 && nextIdx !== frameIdx) drawCover(imgs[nextIdx], blend);

            // Overlays
            ctx.globalAlpha = 1;
            // Top dark gradient
            const top = ctx.createLinearGradient(0, 0, 0, h * 0.5);
            top.addColorStop(0, 'rgba(10,6,3,0.60)');
            top.addColorStop(1, 'rgba(10,6,3,0)');
            ctx.fillStyle = top; ctx.fillRect(0, 0, w, h);
            // Bottom gradient
            const bot = ctx.createLinearGradient(0, h * 0.55, 0, h);
            bot.addColorStop(0, 'rgba(10,6,3,0)');
            bot.addColorStop(1, 'rgba(10,6,3,0.85)');
            ctx.fillStyle = bot; ctx.fillRect(0, 0, w, h);
            // Left vignette
            const lft = ctx.createLinearGradient(0, 0, w * 0.55, 0);
            lft.addColorStop(0, 'rgba(10,6,3,0.60)');
            lft.addColorStop(1, 'rgba(10,6,3,0)');
            ctx.fillStyle = lft; ctx.fillRect(0, 0, w, h);
        };

        // Draw frame 0 immediately once loaded
        drawFrame(0);

        // Subscribe to scroll changes
        return smoothProgress.on('change', drawFrame);
    }, [loaded, smoothProgress]);

    // ── Text motion values ────────────────────────────────────────
    const textOpacity = useTransform(scrollYProgress, [0, 0.06, 0.72, 0.86], [0, 1, 1, 0]);
    const textY = useTransform(scrollYProgress, [0, 0.06, 0.72, 0.86], [36, 0, 0, -36]);
    const tagOpacity = useTransform(scrollYProgress, [0, 0.05, 0.65, 0.82], [0, 1, 1, 0]);
    const btnOpacity = useTransform(scrollYProgress, [0.04, 0.14, 0.65, 0.82], [0, 1, 1, 0]);
    const hintOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

    return (
        <div ref={containerRef} className="hero-sequence-container">
            <div className="hero-sequence-sticky">

                {/* Canvas — renders each frame cover-fit */}
                <canvas ref={canvasRef} className="hero-sequence-canvas" />

                {/* Loading shimmer */}
                {!loaded && <div className="hero-seq-loading"><div className="hero-seq-spinner" /></div>}

                {/* Text overlay */}
                <div className="hero-sequence-content">
                    <motion.div className="hero-tag" style={{ opacity: tagOpacity, y: textY }}>
                        <span className="hero-tag-dot" />
                        Single-Origin · Small Batch · Farm Direct
                    </motion.div>

                    <motion.h1 className="hero-title" style={{ opacity: textOpacity, y: textY }}>
                        Coffee that<br />
                        <em style={{ fontStyle: 'italic' }}>tells a story</em><br />
                        <span className="gradient-text">in every cup.</span>
                    </motion.h1>

                    <motion.p className="hero-sub" style={{ opacity: textOpacity, y: textY }}>
                        We source the world's finest specialty coffee beans, roast them
                        to perfection, and deliver them fresh to your door.&nbsp;No compromises.&nbsp;Ever.
                    </motion.p>

                    <motion.div className="hero-actions" style={{ opacity: btnOpacity, y: textY }}>
                        <Link to="/menu" id="hero-shop-btn" className="btn btn-gold">
                            Shop Our Collection <FiArrowRight />
                        </Link>
                        <Link to="/about" className="btn btn-outline">Our Story</Link>
                    </motion.div>
                </div>

                {/* Gold scroll-progress bar */}
                <motion.div className="hero-sequence-progress" style={{ scaleX: scrollYProgress }} />

                {/* Scroll hint */}
                <motion.div className="hero-scroll" style={{ opacity: hintOpacity }}>
                    <div className="scroll-line" />
                    <span>Scroll</span>
                </motion.div>

            </div>
        </div>
    );
}
