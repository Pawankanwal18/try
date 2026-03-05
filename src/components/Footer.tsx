import { Link } from 'react-router-dom';
import { FiInstagram, FiTwitter, FiFacebook, FiYoutube } from 'react-icons/fi';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div>
                        <div className="footer-logo gradient-text">BREW</div>
                        <p className="footer-tagline">Premium specialty coffee, roasted to order and shipped fresh to your door.</p>
                        <div className="footer-socials" style={{ marginTop: '1.5rem' }}>
                            {[
                                { Icon: FiInstagram, id: 'footer-instagram', href: 'https://instagram.com' },
                                { Icon: FiTwitter, id: 'footer-twitter', href: 'https://twitter.com' },
                                { Icon: FiFacebook, id: 'footer-facebook', href: 'https://facebook.com' },
                                { Icon: FiYoutube, id: 'footer-youtube', href: 'https://youtube.com' },
                            ].map(({ Icon, id, href }) => (
                                <a key={id} id={id} href={href} target="_blank" rel="noopener noreferrer" className="social-btn">
                                    <Icon />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="footer-col">
                        <h4>Shop</h4>
                        <ul className="footer-links">
                            <li><Link to="/menu">All Coffee</Link></li>
                            <li><Link to="/menu">Single Origins</Link></li>
                            <li><Link to="/menu">Blends</Link></li>
                            <li><Link to="/menu">Espresso</Link></li>
                            <li><Link to="/menu">Gift Sets</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>Company</h4>
                        <ul className="footer-links">
                            <li><Link to="/about">Our Story</Link></li>
                            <li><Link to="/about">Sourcing</Link></li>
                            <li><Link to="/about">Sustainability</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>Support</h4>
                        <ul className="footer-links">
                            <li><a href="#">Brewing Guides</a></li>
                            <li><a href="#">Subscriptions</a></li>
                            <li><a href="#">Shipping Info</a></li>
                            <li><a href="#">Returns</a></li>
                            <li><Link to="/contact">FAQ</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p className="footer-copy">© {new Date().getFullYear()} BREW Coffee Co. All rights reserved.</p>
                    <div style={{ display: 'flex', gap: '1.5rem' }}>
                        <a href="#" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Privacy Policy</a>
                        <a href="#" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
