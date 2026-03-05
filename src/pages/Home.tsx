import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { FiArrowRight, FiChevronRight } from 'react-icons/fi';
import { products, testimonials, stripFeatures } from '../data/coffee';
import HeroSequence from '../components/HeroSequence';

const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 32 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

function ScrollReveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: '-80px' });
    return (
        <motion.div ref={ref}
            initial={{ opacity: 0, y: 35 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
        >
            {children}
        </motion.div>
    );
}

export default function Home() {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);
    const featuredProducts = products.slice(0, 3);

    return (
        <>
            {/* ===== HERO SEQUENCE ===== */}
            <HeroSequence />

            {/* ===== STRIP ===== */}
            <section className="featured-strip section-sm">
                <div className="container">
                    <div className="strip-inner">
                        {stripFeatures.map((item, i) => (
                            <div key={item.text} style={{ display: 'contents' }}>
                                {i > 0 && <div className="strip-divider" />}
                                <div className="strip-item">
                                    <span className="strip-icon">{item.icon}</span>
                                    <span>{item.text}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== STORY SECTION ===== */}
            <section className="section">
                <div className="container">
                    <div className="story-grid">
                        <ScrollReveal>
                            <div className="story-images">
                                <img
                                    src="https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=800&q=80"
                                    alt="Roasting coffee"
                                    className="story-img-main"
                                />
                                <img
                                    src="https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80"
                                    alt="Coffee being poured"
                                    className="story-img-accent"
                                />
                            </div>
                        </ScrollReveal>

                        <ScrollReveal delay={0.15}>
                            <div className="label">Our Story</div>
                            <h2 style={{ fontSize: 'clamp(2rem, 4.5vw, 3rem)', marginBottom: '1.25rem' }}>
                                Where passion meets<br /><span className="gradient-text">the perfect roast</span>
                            </h2>
                            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                                Founded in 2015, BREW began as one roaster's obsession with finding the world's most extraordinary coffees. Today we're a team of 14 passionate coffee people who visit farms, meet farmers, and bring you exceptional cups.
                            </p>
                            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '2rem' }}>
                                We believe great coffee changes lives — both the farmer's and the drinker's. Every bag you buy directly supports fair wages and sustainable farming practices.
                            </p>
                            <Link to="/about" className="btn btn-outline">
                                Read Our Full Story <FiChevronRight />
                            </Link>

                            <div className="story-stats">
                                {[
                                    { num: '12+', label: 'Origins Sourced' },
                                    { num: '40K+', label: 'Happy Subscribers' },
                                    { num: '98%', label: 'Direct Trade' },
                                    { num: '8', label: 'Industry Awards' },
                                ].map(s => (
                                    <div key={s.label} className="stat-box">
                                        <div className="stat-num">{s.num}</div>
                                        <div className="stat-label">{s.label}</div>
                                    </div>
                                ))}
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* ===== FEATURED PRODUCTS ===== */}
            <section className="section">
                <div className="container">
                    <ScrollReveal>
                        <div className="text-center mb-12">
                            <div className="label" style={{ justifyContent: 'center' }}>Featured</div>
                            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', marginBottom: '0.75rem' }}>
                                This Month's <span className="gradient-text">Highlights</span>
                            </h2>
                            <p style={{ color: 'var(--text-secondary)', maxWidth: 480, margin: '0 auto' }}>
                                Freshly roasted, expertly curated. These are the coffees our team can't stop brewing.
                            </p>
                        </div>
                    </ScrollReveal>

                    <div className="product-grid">
                        {featuredProducts.map((p, i) => (
                            <ScrollReveal key={p.id} delay={i * 0.12}>
                                <div id={`product-card-${p.id}`} className="product-card">
                                    <div className="product-img-wrap">
                                        <img src={p.image} alt={p.name} className="product-img" loading="lazy" />
                                        <div className="product-img-overlay" />
                                        {p.badge && <div className="product-badge">{p.badge}</div>}
                                    </div>
                                    <div className="product-body">
                                        <div className="product-name">{p.name}</div>
                                        <div className="product-origin">{p.origin}</div>
                                        <div className="product-desc">{p.description}</div>
                                        <div className="product-tags mb-4">
                                            {p.flavor.map(f => <span key={f} className="tag">{f}</span>)}
                                        </div>
                                        <div className="product-footer">
                                            <div className="product-price">{p.price}</div>
                                            <button className="add-btn">Add to Cart</button>
                                        </div>
                                    </div>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>

                    <div className="text-center" style={{ marginTop: '3rem' }}>
                        <Link to="/menu" id="view-all-btn" className="btn btn-gold">
                            View Full Menu <FiArrowRight />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ===== PROCESS SECTION ===== */}
            <section className="section" style={{ background: 'var(--espresso)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
                <div className="container">
                    <ScrollReveal>
                        <div className="text-center mb-12">
                            <div className="label" style={{ justifyContent: 'center' }}>The Process</div>
                            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)' }}>
                                From farm to <span className="gradient-text">your cup</span>
                            </h2>
                        </div>
                    </ScrollReveal>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem' }}>
                        {[
                            { num: '01', emoji: '🌍', title: 'Source', desc: 'We visit farms across Ethiopia, Colombia, Kenya, and Indonesia to handpick exceptional lots.' },
                            { num: '02', emoji: '🔥', title: 'Roast', desc: 'Small-batch fluid-air roasting to unlock each coffee\'s full character and sweetness.' },
                            { num: '03', emoji: '📦', title: 'Pack', desc: 'Sealed in compostable bags with one-way valves within hours of roasting to lock in freshness.' },
                            { num: '04', emoji: '✈️', title: 'Ship', desc: 'Roasted to order and dispatched within 24 hours. Always fresh when it reaches your door.' },
                        ].map((step, i) => (
                            <ScrollReveal key={step.num} delay={i * 0.12}>
                                <div style={{ textAlign: 'center', padding: '2rem 1.5rem' }}>
                                    <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.16em', color: 'var(--caramel)', marginBottom: '1rem' }}>{step.num}</div>
                                    <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{step.emoji}</div>
                                    <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', marginBottom: '0.65rem' }}>{step.title}</h3>
                                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.75 }}>{step.desc}</p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== TESTIMONIALS ===== */}
            <section className="section">
                <div className="container">
                    <ScrollReveal>
                        <div className="text-center mb-12">
                            <div className="label" style={{ justifyContent: 'center' }}>Reviews</div>
                            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)' }}>
                                What our <span className="gradient-text">community</span> says
                            </h2>
                        </div>
                    </ScrollReveal>
                    <div className="testimonial-grid">
                        {testimonials.map((t, i) => (
                            <ScrollReveal key={t.name} delay={i * 0.12}>
                                <div className="testimonial-card">
                                    <div className="stars">
                                        {Array.from({ length: t.rating }).map((_, si) => (
                                            <span key={si} className="star">★</span>
                                        ))}
                                    </div>
                                    <p className="testimonial-text">{t.text}</p>
                                    <div className="testimonial-author">
                                        <img src={t.avatar} alt={t.name} className="author-avatar" loading="lazy" />
                                        <div>
                                            <div className="author-name">{t.name}</div>
                                            <div className="author-loc">{t.location}</div>
                                        </div>
                                    </div>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== NEWSLETTER ===== */}
            <section className="section-sm">
                <div className="container">
                    <ScrollReveal>
                        <div className="newsletter">
                            <div className="label" style={{ justifyContent: 'center' }}>Newsletter</div>
                            <h2>Get 15% off your <span className="gradient-text">first order</span></h2>
                            <p>Join 40,000+ coffee lovers. Get brewing guides, origin stories, and exclusive member drops.</p>
                            {subscribed ? (
                                <p style={{ color: 'var(--caramel)', fontWeight: 600 }}>🎉 You're in! Check your inbox for your discount code.</p>
                            ) : (
                                <form className="newsletter-form" onSubmit={(e) => { e.preventDefault(); setSubscribed(true); }}>
                                    <input
                                        id="newsletter-email"
                                        type="email" required
                                        className="newsletter-input"
                                        placeholder="Enter your email"
                                        value={email}
                                        onChange={e => setEmail(e.target.value)}
                                    />
                                    <button id="newsletter-submit" type="submit" className="btn btn-gold">Subscribe</button>
                                </form>
                            )}
                        </div>
                    </ScrollReveal>
                </div>
            </section>
        </>
    );
}
