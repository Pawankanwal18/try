import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const fn = () => setScrolled(window.scrollY > 30);
        window.addEventListener('scroll', fn, { passive: true });
        return () => window.removeEventListener('scroll', fn);
    }, []);

    const links = [
        { to: '/', label: 'Home' },
        { to: '/menu', label: 'Menu' },
        { to: '/about', label: 'Our Story' },
        { to: '/contact', label: 'Contact' },
    ];

    return (
        <>
            <motion.header
                className={`navbar${scrolled ? ' scrolled' : ''}`}
                initial={{ y: -70, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
            >
                <div className="container nav-inner">
                    <Link to="/" className="nav-logo gradient-text">BREW</Link>

                    <nav>
                        <ul className="nav-links">
                            {links.map(l => (
                                <li key={l.to}>
                                    <NavLink to={l.to} end={l.to === '/'} className={({ isActive }) => isActive ? 'active' : ''}>
                                        {l.label}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="nav-cta">
                        <Link to="/menu" className="btn btn-outline" style={{ padding: '0.55rem 1.4rem', fontSize: '0.78rem' }}>Shop Now</Link>
                    </div>

                    <button
                        id="nav-hamburger"
                        className="nav-burger"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                    >
                        {[0, 1, 2].map(i => (
                            <span key={i} style={{
                                transform: menuOpen
                                    ? i === 0 ? 'rotate(45deg) translate(5px,5px)'
                                        : i === 1 ? 'scaleX(0)'
                                            : 'rotate(-45deg) translate(5px,-5px)'
                                    : 'none',
                                opacity: menuOpen && i === 1 ? 0 : 1,
                            }} />
                        ))}
                    </button>
                </div>
            </motion.header>

            <AnimatePresence>
                {menuOpen && (
                    <motion.div className="mobile-nav"
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        transition={{ duration: 0.22 }}
                    >
                        {links.map((l, i) => (
                            <motion.div key={l.to}
                                initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.07 }}
                            >
                                <NavLink to={l.to} onClick={() => setMenuOpen(false)}>{l.label}</NavLink>
                            </motion.div>
                        ))}
                        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: links.length * 0.07 }}>
                            <Link to="/menu" className="btn btn-gold" onClick={() => setMenuOpen(false)}>Shop Coffee</Link>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
