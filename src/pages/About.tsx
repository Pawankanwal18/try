import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { values, team } from '../data/coffee';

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

export default function About() {
    return (
        <>
            {/* ABOUT HERO */}
            <section className="about-hero">
                <div className="about-hero-bg">
                    <img src="https://images.unsplash.com/photo-1559496417-e7f25cb247f3?w=1600&q=85" alt="Coffee farm" />
                    <div className="about-hero-overlay" />
                </div>
                <div className="container about-hero-content">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        style={{ maxWidth: 680 }}
                    >
                        <div className="label">Our Story</div>
                        <h1 style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)', lineHeight: 1.05, marginBottom: '1.25rem' }}>
                            We brew with <em>intention</em>
                            <br /><span className="gradient-text">and without compromise.</span>
                        </h1>
                        <p style={{ fontSize: '1.1rem', color: 'var(--latte)', lineHeight: 1.8 }}>
                            BREW started as a single roaster's obsession. Today it's a global community of people united by a love for extraordinary coffee.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* MISSION */}
            <section className="section">
                <div className="container">
                    <div className="about-mission-grid">
                        <ScrollReveal>
                            <div className="label">Mission</div>
                            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', marginBottom: '1.25rem' }}>
                                Connecting farmers to<br /><span className="gradient-text">coffee lovers</span>
                            </h2>
                            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.82, marginBottom: '1.25rem' }}>
                                We believe the best coffee comes from transparency — knowing who grew it, how it was handled, and why it matters. That's why we maintain direct relationships with every farm we work with.
                            </p>
                            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.82, marginBottom: '2rem' }}>
                                98% of our coffees are purchased directly from farmers at prices significantly above Fair Trade minimums. We visit every origin at least once a year — not just to taste coffee, but to build lasting partnerships.
                            </p>
                            <Link to="/contact" className="btn btn-outline">
                                Get In Touch <FiArrowRight />
                            </Link>
                        </ScrollReveal>
                        <ScrollReveal delay={0.15}>
                            <div style={{ position: 'relative' }}>
                                <img
                                    src="https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=800&q=80"
                                    alt="Coffee farmer"
                                    style={{ width: '100%', borderRadius: 'var(--r-lg)', border: '1px solid var(--border)', aspectRatio: '4/5', objectFit: 'cover' }}
                                />
                                <div className="about-stat-badge" style={{
                                    position: 'absolute', bottom: '-20px', left: '-20px',
                                    background: 'var(--espresso)', border: '1px solid var(--border)',
                                    borderRadius: 'var(--r-md)', padding: '1.25rem 1.75rem',
                                }}>
                                    <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', fontWeight: 800, color: 'var(--caramel)' }}>1,200+</div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', letterSpacing: '0.06em' }}>Farmers in our network</div>
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* VALUES */}
            <section className="section" style={{ background: 'var(--espresso)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
                <div className="container">
                    <ScrollReveal>
                        <div className="text-center mb-12">
                            <div className="label" style={{ justifyContent: 'center' }}>What We Stand For</div>
                            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)' }}>
                                Our <span className="gradient-text">values</span>
                            </h2>
                        </div>
                    </ScrollReveal>
                    <div className="values-grid">
                        {values.map((v, i) => (
                            <ScrollReveal key={v.title} delay={i * 0.1}>
                                <div className="value-card">
                                    <div className="value-icon">{v.icon}</div>
                                    <h3 className="value-title">{v.title}</h3>
                                    <p className="value-desc">{v.desc}</p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* TIMELINE */}
            <section className="section">
                <div className="container">
                    <ScrollReveal>
                        <div className="text-center mb-12">
                            <div className="label" style={{ justifyContent: 'center' }}>History</div>
                            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)' }}>
                                The <span className="gradient-text">BREW</span> journey
                            </h2>
                        </div>
                    </ScrollReveal>
                    <div style={{ maxWidth: 700, margin: '0 auto', position: 'relative' }}>
                        <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 2, background: 'linear-gradient(to bottom, var(--caramel), transparent)', transform: 'translateX(-50%)' }} />
                        {[
                            { year: '2015', event: 'Founded in a small East London warehouse with a single drum roaster and a dream.' },
                            { year: '2017', event: 'First direct-trade trip to Ethiopia. Made our first farm-to-cup promise.' },
                            { year: '2019', event: 'Won Specialty Coffee Association Roaster of the Year. Started our subscription.' },
                            { year: '2021', event: 'Reached 10,000 subscribers. Opened our first café in Shoreditch.' },
                            { year: '2024', event: 'Now serving 40,000+ subscribers across 28 countries. Still roasting every day.' },
                        ].map((item, i) => (
                            <ScrollReveal key={item.year} delay={i * 0.1}>
                                <div className="timeline-item" style={{ display: 'flex', gap: '2.5rem', alignItems: 'center', marginBottom: '2.5rem', flexDirection: i % 2 === 0 ? 'row' : 'row-reverse' }}>
                                    <div className="timeline-text" style={{ flex: 1, textAlign: i % 2 === 0 ? 'right' : 'left' }}>
                                        <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', fontWeight: 800, color: 'var(--caramel)', marginBottom: '0.35rem' }}>{item.year}</div>
                                        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>{item.event}</p>
                                    </div>
                                    <div className="timeline-dot" style={{ width: 14, height: 14, borderRadius: '50%', background: 'var(--caramel)', flexShrink: 0, boxShadow: '0 0 12px rgba(200,133,58,0.5)', zIndex: 1 }} />
                                    <div className="timeline-spacer" style={{ flex: 1 }} />
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* TEAM */}
            <section className="section" style={{ background: 'var(--espresso)', borderTop: '1px solid var(--border)' }}>
                <div className="container">
                    <ScrollReveal>
                        <div className="text-center mb-12">
                            <div className="label" style={{ justifyContent: 'center' }}>The People</div>
                            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)' }}>
                                Meet the <span className="gradient-text">team</span>
                            </h2>
                        </div>
                    </ScrollReveal>
                    <div className="team-grid">
                        {team.map((member, i) => (
                            <ScrollReveal key={member.name} delay={i * 0.12}>
                                <div className="team-card">
                                    <img src={member.image} alt={member.name} className="team-img" loading="lazy" />
                                    <div className="team-name">{member.name}</div>
                                    <div className="team-role">{member.role}</div>
                                    <p className="team-bio">{member.bio}</p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
