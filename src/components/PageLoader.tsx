import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PageLoader() {
    const [progress, setProgress] = useState(0);
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        // Animate progress bar 0 → 100 over ~1.8s
        let raf: number;
        const start = performance.now();
        const duration = 1800;

        const tick = (now: number) => {
            const elapsed = now - start;
            const p = Math.min((elapsed / duration) * 100, 100);
            setProgress(p);
            if (p < 100) {
                raf = requestAnimationFrame(tick);
            } else {
                // Small pause then fade out
                setTimeout(() => setVisible(false), 300);
            }
        };

        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, []);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    className="page-loader"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 1.04 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                    {/* Steam lines */}
                    <div className="loader-steam">
                        {[0, 1, 2].map(i => (
                            <div key={i} className="steam-line" style={{ animationDelay: `${i * 0.3}s` }} />
                        ))}
                    </div>

                    {/* Coffee cup SVG */}
                    <div className="loader-cup">
                        <svg viewBox="0 0 80 70" fill="none" xmlns="http://www.w3.org/2000/svg">
                            {/* Cup body */}
                            <path d="M10 20 L14 60 Q14 64 18 64 L62 64 Q66 64 66 60 L70 20 Z"
                                fill="none" stroke="#c8853a" strokeWidth="2.5" strokeLinejoin="round" />
                            {/* Handle */}
                            <path d="M66 28 Q82 28 82 40 Q82 52 66 52"
                                fill="none" stroke="#c8853a" strokeWidth="2.5" strokeLinecap="round" />
                            {/* Saucer */}
                            <ellipse cx="40" cy="66" rx="34" ry="4" fill="none" stroke="#c8853a" strokeWidth="2" />
                            {/* Coffee fill — animated */}
                            <clipPath id="cup-clip">
                                <path d="M12 22 L15 60 Q15 62 18 62 L62 62 Q65 62 65 60 L68 22 Z" />
                            </clipPath>
                            <rect
                                x="10" y="20" width="62" height="45"
                                fill="url(#coffeeGrad)"
                                clipPath="url(#cup-clip)"
                                style={{
                                    transform: `translateY(${45 - (progress / 100) * 45}px)`,
                                    transition: 'transform 0.05s linear',
                                    transformBox: 'fill-box',
                                    transformOrigin: 'bottom',
                                }}
                            />
                            <defs>
                                <linearGradient id="coffeeGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#c8853a" stopOpacity="0.9" />
                                    <stop offset="100%" stopColor="#7a3e0a" stopOpacity="1" />
                                </linearGradient>
                            </defs>
                        </svg>
                    </div>

                    {/* Brand name */}
                    <motion.div
                        className="loader-brand"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                    >
                        BREW
                    </motion.div>

                    {/* Tagline */}
                    <motion.p
                        className="loader-tagline"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4, duration: 0.5 }}
                    >
                        Premium Coffee Experience
                    </motion.p>

                    {/* Progress bar */}
                    <div className="loader-bar-track">
                        <motion.div
                            className="loader-bar-fill"
                            style={{ width: `${progress}%` }}
                        />
                    </div>

                    {/* Progress % */}
                    <div className="loader-percent">{Math.round(progress)}%</div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
