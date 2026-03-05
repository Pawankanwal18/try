import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiMail, FiMapPin, FiClock, FiSend, FiCheck } from 'react-icons/fi';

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

type SendState = 'idle' | 'sending' | 'sent';

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [sendState, setSendState] = useState<SendState>('idle');

    const update = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
        setForm({ ...form, [field]: e.target.value });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSendState('sending');
        setTimeout(() => { setSendState('sent'); setForm({ name: '', email: '', subject: '', message: '' }); }, 1600);
    };

    return (
        <>
            {/* CONTACT HERO */}
            <section className="contact-hero" style={{ background: 'var(--espresso)', borderBottom: '1px solid var(--border)' }}>
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        <div className="label" style={{ justifyContent: 'center' }}>Say Hello</div>
                        <h1 className="text-center" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)', marginBottom: '1rem' }}>
                            We'd love to <span className="gradient-text">hear from you</span>
                        </h1>
                        <p className="text-center" style={{ color: 'var(--latte)', maxWidth: 500, margin: '0 auto' }}>
                            Questions about our coffee, subscriptions, wholesale, or just want to chat? Reach out — we're real people who love talking coffee.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* MAIN CONTENT */}
            <section className="section">
                <div className="container">
                    <div className="contact-grid">
                        {/* Contact Info */}
                        <ScrollReveal>
                            <div>
                                <div className="contact-info-box">
                                    <h3>Get in touch</h3>
                                    <p>Our team is here to help with anything coffee-related. We aim to respond within one business day.</p>
                                </div>

                                <div className="contact-detail">
                                    <span className="contact-detail-icon"><FiMail color="var(--caramel)" /></span>
                                    <div>
                                        <div className="contact-detail-label">Email</div>
                                        <div className="contact-detail-val">hello@brewcoffee.com</div>
                                        <div className="contact-detail-val">wholesale@brewcoffee.com</div>
                                    </div>
                                </div>

                                <div className="contact-detail">
                                    <span className="contact-detail-icon"><FiMapPin color="var(--caramel)" /></span>
                                    <div>
                                        <div className="contact-detail-label">Café &amp; Roastery</div>
                                        <div className="contact-detail-val">42 Roast Lane, Shoreditch</div>
                                        <div className="contact-detail-val">London, E1 6RF, UK</div>
                                    </div>
                                </div>

                                <div className="contact-detail">
                                    <span className="contact-detail-icon"><FiClock color="var(--caramel)" /></span>
                                    <div>
                                        <div className="contact-detail-label">Opening Hours</div>
                                        <div className="contact-detail-val">Mon – Fri: 7:30am – 5:00pm</div>
                                        <div className="contact-detail-val">Sat – Sun: 8:00am – 4:00pm</div>
                                    </div>
                                </div>

                                {/* Map placeholder */}
                                <div style={{
                                    marginTop: '2rem', borderRadius: 'var(--r-lg)', overflow: 'hidden',
                                    border: '1px solid var(--border)', aspectRatio: '16/9',
                                    background: 'var(--medium-roast)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    flexDirection: 'column', gap: '0.5rem',
                                }}>
                                    <div style={{ fontSize: '2.5rem' }}>📍</div>
                                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>42 Roast Lane, Shoreditch, London</div>
                                    <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer"
                                        className="btn btn-outline" style={{ padding: '0.45rem 1rem', fontSize: '0.75rem', marginTop: '0.5rem' }}>
                                        Open in Maps
                                    </a>
                                </div>
                            </div>
                        </ScrollReveal>

                        {/* Contact Form */}
                        <ScrollReveal delay={0.15}>
                            <div className="contact-form-card">
                                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', marginBottom: '0.35rem' }}>
                                    Send us a message
                                </h3>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                                    Fill in the form and we'll get back to you within 24 hours.
                                </p>

                                <form onSubmit={handleSubmit}>
                                    <div className="form-row">
                                        <div className="form-group" style={{ marginBottom: 0 }}>
                                            <label className="form-label" htmlFor="cf-name">Name</label>
                                            <input id="cf-name" type="text" className="form-control" placeholder="Your name" required value={form.name} onChange={update('name')} />
                                        </div>
                                        <div className="form-group" style={{ marginBottom: 0 }}>
                                            <label className="form-label" htmlFor="cf-email">Email</label>
                                            <input id="cf-email" type="email" className="form-control" placeholder="your@email.com" required value={form.email} onChange={update('email')} />
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label" htmlFor="cf-subject">Subject</label>
                                        <select id="cf-subject" className="form-control" value={form.subject} onChange={update('subject')}>
                                            <option value="">Select a topic …</option>
                                            <option value="order">Order / Subscription</option>
                                            <option value="wholesale">Wholesale Inquiry</option>
                                            <option value="sourcing">Sourcing &amp; Farming</option>
                                            <option value="press">Press &amp; Media</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label" htmlFor="cf-message">Message</label>
                                        <textarea id="cf-message" className="form-control" placeholder="Tell us how we can help..." required value={form.message} onChange={update('message')} />
                                    </div>

                                    <motion.button
                                        id="cf-submit"
                                        type="submit"
                                        className="btn btn-gold"
                                        style={{ width: '100%', justifyContent: 'center', letterSpacing: '0.06em' }}
                                        disabled={sendState !== 'idle'}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        {sendState === 'idle' && <><FiSend /> Send Message</>}
                                        {sendState === 'sending' && <motion.span animate={{ opacity: [1, 0.5, 1] }} transition={{ duration: 0.9, repeat: Infinity }}>Sending…</motion.span>}
                                        {sendState === 'sent' && <><FiCheck /> Message Sent!</>}
                                    </motion.button>

                                    {sendState === 'sent' && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                                            style={{ marginTop: '1rem', padding: '0.85rem 1rem', borderRadius: 'var(--r-md)', background: 'rgba(200,133,58,0.1)', border: '1px solid rgba(200,133,58,0.3)', fontSize: '0.88rem', color: 'var(--gold-light)', display: 'flex', gap: '0.5rem', alignItems: 'center' }}
                                        >
                                            <FiCheck /> Thanks! We'll get back to you within 24 hours.
                                        </motion.div>
                                    )}
                                </form>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* FAQ preview */}
            <section className="section-sm" style={{ background: 'var(--espresso)', borderTop: '1px solid var(--border)' }}>
                <div className="container">
                    <ScrollReveal>
                        <div className="text-center" style={{ marginBottom: '2.5rem' }}>
                            <div className="label" style={{ justifyContent: 'center' }}>FAQ</div>
                            <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.2rem)' }}>
                                Common <span className="gradient-text">questions</span>
                            </h2>
                        </div>
                    </ScrollReveal>
                    <div style={{ maxWidth: 720, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {[
                            { q: 'How fresh is the coffee when it arrives?', a: 'We roast to order and ship within 24 hours. Your coffee will typically arrive 3–7 days after roasting — the sweet spot for peak flavor.' },
                            { q: 'Can I pause or cancel my subscription?', a: 'Absolutely. You can pause, skip, or cancel anytime from your account dashboard. No fees, no questions asked.' },
                            { q: 'Do you ship internationally?', a: 'Yes! We ship to 28 countries. Free shipping over £40 in the UK; international rates calculated at checkout.' },
                            { q: 'What grind size should I order?', a: 'We recommend whole beans for maximum freshness. If you need pre-ground, we offer 5 grind sizes from espresso to French press.' },
                        ].map((faq, i) => (
                            <ScrollReveal key={i} delay={i * 0.08}>
                                <details style={{ padding: '1.25rem 1.5rem', borderRadius: 'var(--r-md)', border: '1px solid var(--border)', background: 'rgba(30,18,10,0.5)', cursor: 'pointer' }}>
                                    <summary style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--text-primary)', listStyle: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        {faq.q}
                                        <span style={{ color: 'var(--caramel)', fontSize: '1.2rem' }}>+</span>
                                    </summary>
                                    <p style={{ marginTop: '0.75rem', fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.75 }}>{faq.a}</p>
                                </details>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
