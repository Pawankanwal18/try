import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { products, CATEGORIES } from '../data/coffee';

function ScrollReveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: '-60px' });
    return (
        <motion.div ref={ref}
            initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
        >
            {children}
        </motion.div>
    );
}

export default function Menu() {
    const [activeFilter, setActiveFilter] = useState('All');

    const filtered = products.filter(p => {
        if (activeFilter === 'All') return true;
        return p.category === activeFilter.toLowerCase().replace('-', '-');
    });

    const normalizeCategory = (cat: string) => cat.toLowerCase().replace(' ', '-');

    const displayFiltered = activeFilter === 'All'
        ? products
        : products.filter(p => p.category === normalizeCategory(activeFilter));

    return (
        <>
            {/* MENU HERO */}
            <section className="menu-hero">
                <div className="menu-hero-bg">
                    <img
                        src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1600&q=85"
                        alt="Coffee variety"
                    />
                </div>
                <div className="container menu-hero-content">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        <div className="label" style={{ justifyContent: 'center' }}>Our Selection</div>
                        <h1 className="section-title text-center" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)', marginBottom: '1rem' }}>
                            The Complete <span className="gradient-text">Collection</span>
                        </h1>
                        <p className="text-center" style={{ color: 'var(--latte)', maxWidth: 520, margin: '0 auto' }}>
                            Every bean hand-selected. Every roast thoughtfully crafted. Find your perfect cup.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* FILTER + GRID */}
            <section className="section">
                <div className="container">
                    <ScrollReveal>
                        <div className="filter-bar">
                            {CATEGORIES.map(cat => (
                                <button
                                    key={cat}
                                    id={`filter-${cat.toLowerCase().replace(' ', '-')}`}
                                    className={`filter-btn${activeFilter === cat ? ' active' : ''}`}
                                    onClick={() => setActiveFilter(cat)}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </ScrollReveal>

                    <motion.div
                        className="product-grid"
                        layout
                        transition={{ duration: 0.35 }}
                    >
                        {displayFiltered.map((p, i) => (
                            <ScrollReveal key={p.id} delay={i * 0.07}>
                                <motion.div
                                    id={`menu-product-${p.id}`}
                                    className="product-card"
                                    layout
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                >
                                    <div className="product-img-wrap">
                                        <img src={p.image} alt={p.name} className="product-img" loading="lazy" />
                                        <div className="product-img-overlay" />
                                        {p.badge && <div className="product-badge">{p.badge}</div>}
                                    </div>
                                    <div className="product-body">
                                        <div className="product-name">{p.name}</div>
                                        <div className="product-origin">📍 {p.origin}</div>
                                        <div className="product-desc">{p.description}</div>
                                        <div className="product-tags mb-4">
                                            {p.flavor.map(f => <span key={f} className="tag">{f}</span>)}
                                        </div>
                                        <div className="product-footer">
                                            <div>
                                                <div className="product-price">{p.price}</div>
                                                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>per 250g bag</div>
                                            </div>
                                            <button className="add-btn">Add to Cart</button>
                                        </div>
                                    </div>
                                </motion.div>
                            </ScrollReveal>
                        ))}
                    </motion.div>

                    {displayFiltered.length === 0 && (
                        <div className="text-center" style={{ padding: '4rem 0', color: 'var(--text-muted)' }}>
                            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>☕</div>
                            <p>No coffees in this category yet. Check back soon!</p>
                        </div>
                    )}
                </div>
            </section>

            {/* SUBSCRIPTION CTA */}
            <section className="section-sm">
                <div className="container">
                    <ScrollReveal>
                        <div className="menu-sub-cta-grid">
                            <div style={{ position: 'absolute', right: '-60px', top: '-60px', width: '300px', height: '300px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(200,133,58,0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />
                            <div>
                                <div className="label">Subscribe &amp; Save</div>
                                <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.2rem)', marginBottom: '0.75rem' }}>
                                    Never run out of <span className="gradient-text">great coffee</span>
                                </h2>
                                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75 }}>
                                    Subscribe and save 15% on every order. Choose your frequency, pause anytime, and discover a new origin every month with our Explorer plan.
                                </p>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {[
                                    { plan: 'Weekly', save: '20% off', desc: 'Daily drinkers' },
                                    { plan: 'Fortnightly', save: '15% off', desc: 'Most popular' },
                                    { plan: 'Monthly', save: '10% off', desc: 'Curious explorers' },
                                ].map(s => (
                                    <div key={s.plan} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 1.25rem', borderRadius: 'var(--r-md)', border: '1px solid var(--border)', cursor: 'pointer', transition: 'all 0.2s' }}
                                        onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--caramel)')}
                                        onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
                                    >
                                        <div>
                                            <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{s.plan}</div>
                                            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{s.desc}</div>
                                        </div>
                                        <div className="tag" style={{ background: 'rgba(200,133,58,0.18)' }}>{s.save}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>
        </>
    );
}
